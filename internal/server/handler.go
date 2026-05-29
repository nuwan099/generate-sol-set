package server

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/solutionset-gen/generate-sol-set/internal/api"
)

// Handler holds the dependencies for the HTTP layer.
type Handler struct {
	service *api.Service
}

// New returns a Handler wired to the given Service.
func New(svc *api.Service) *Handler {
	return &Handler{service: svc}
}

// RegisterRoutes wires all routes onto mux. Pass http.DefaultServeMux or any
// custom *http.ServeMux.
func (h *Handler) RegisterRoutes(mux *http.ServeMux) {
	mux.HandleFunc("/solutionset", h.generateSolutionSet)
}

// generateSolutionSet handles GET /solutionset?customer_id=...&version=...
//
// On success the response body is the YAML solution-set file streamed as bytes,
// with Content-Type: application/yaml and a Content-Disposition attachment
// header so the caller can persist it directly.
//
// Error responses use plain text bodies and the closest HTTP status:
//
//	400 — missing or empty required query parameter
//	404 — customer or release not found in tables.md
//	422 — orphan component detected (data integrity error)
//	500 — any other unexpected failure
func (h *Handler) generateSolutionSet(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	customerID := strings.TrimSpace(r.URL.Query().Get("customer_id"))
	version := strings.TrimSpace(r.URL.Query().Get("version"))

	if customerID == "" || version == "" {
		http.Error(w, "customer_id and version query parameters are required", http.StatusBadRequest)
		return
	}

	ss, err := h.service.GenerateSolutionSet(customerID, version)
	if err != nil {
		writeGenerationError(w, err)
		return
	}

	yaml := api.FormatSolutionSet(ss)

	filename := fmt.Sprintf("solutionset-%s.yaml", sanitizeForFilename(version))
	w.Header().Set("Content-Type", "application/yaml")
	w.Header().Set("Content-Disposition", fmt.Sprintf(`attachment; filename="%s"`, filename))
	w.WriteHeader(http.StatusOK)
	fmt.Fprint(w, yaml)
}

// writeGenerationError maps domain errors returned by GenerateSolutionSet to
// the appropriate HTTP status code and writes a plain-text error body.
func writeGenerationError(w http.ResponseWriter, err error) {
	msg := err.Error()
	var status int
	switch {
	case strings.Contains(msg, "is required"):
		status = http.StatusBadRequest
	case strings.Contains(msg, "not found"),
		strings.Contains(msg, "has no entitlements"):
		status = http.StatusNotFound
	case strings.Contains(msg, "unknown component code"):
		status = http.StatusUnprocessableEntity
	default:
		status = http.StatusInternalServerError
	}
	http.Error(w, msg, status)
}

// sanitizeForFilename replaces characters that are illegal in filenames on
// common operating systems with underscores, matching the same rules used by
// internal/storage for path construction.
func sanitizeForFilename(s string) string {
	illegal := `\/:*?"<>|`
	result := make([]byte, 0, len(s))
	for i := 0; i < len(s); i++ {
		if strings.ContainsRune(illegal, rune(s[i])) {
			result = append(result, '_')
		} else {
			result = append(result, s[i])
		}
	}
	return string(result)
}
