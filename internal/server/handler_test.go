package server_test

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/solutionset-gen/generate-sol-set/internal/api"
	"github.com/solutionset-gen/generate-sol-set/internal/generator"
	"github.com/solutionset-gen/generate-sol-set/internal/models"
	"github.com/solutionset-gen/generate-sol-set/internal/server"
)

// fakeRepo satisfies data.Repository for handler tests without disk I/O.
type fakeRepo struct {
	customerExists bool
	entitlements   []models.CustomerEntitlement
	versionComps   map[string][]models.ComponentVersion
	skuComps       map[string][]models.ComponentPerSKU
}

func (f *fakeRepo) CustomerExists(customerID string) (bool, error) {
	return f.customerExists, nil
}

func (f *fakeRepo) GetCustomerEntitlements(customerID, version string) ([]models.CustomerEntitlement, error) {
	var out []models.CustomerEntitlement
	for _, e := range f.entitlements {
		if e.CustomerID == customerID && e.SkuVersion == version {
			out = append(out, e)
		}
	}
	return out, nil
}

func (f *fakeRepo) GetComponentsForVersion(version string) ([]models.ComponentVersion, error) {
	return f.versionComps[version], nil
}

func (f *fakeRepo) GetComponentsForSKU(skuID, version string) ([]models.ComponentPerSKU, error) {
	return f.skuComps[skuID+"|"+version], nil
}

// buildHandler wires a fakeRepo through the full stack and returns a test
// server whose mux is registered by the handler.
func buildHandler(repo *fakeRepo) *httptest.Server {
	svc := api.NewService(generator.New(repo))
	mux := http.NewServeMux()
	server.New(svc).RegisterRoutes(mux)
	return httptest.NewServer(mux)
}

// happyRepo returns a minimal repository with one customer, one release
// component, one entitlement, and one component assigned to that SKU.
func happyRepo() *fakeRepo {
	return &fakeRepo{
		customerExists: true,
		entitlements: []models.CustomerEntitlement{
			{CustomerID: "CUST-1", SkuID: "SKU-A", SkuVersion: "1.0", SolutionSetID: "SS-1", SolutionSetName: "Set One"},
		},
		versionComps: map[string][]models.ComponentVersion{
			"1.0": {{Code: "COMP-A", Version: "1.0"}},
		},
		skuComps: map[string][]models.ComponentPerSKU{
			"SKU-A|1.0": {{SkuNumber: "SKU-A", Code: "COMP-A", Versions: "1.0"}},
		},
	}
}

func TestGenerateSolutionSet_HappyPath(t *testing.T) {
	ts := buildHandler(happyRepo())
	defer ts.Close()

	resp, err := http.Get(ts.URL + "/solutionset?customer_id=CUST-1&version=1.0")
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		t.Fatalf("expected 200, got %d", resp.StatusCode)
	}
	if ct := resp.Header.Get("Content-Type"); ct != "application/yaml" {
		t.Errorf("expected Content-Type application/yaml, got %q", ct)
	}
	cd := resp.Header.Get("Content-Disposition")
	if !strings.Contains(cd, "solutionset-1.0.yaml") {
		t.Errorf("unexpected Content-Disposition: %q", cd)
	}
}

func TestGenerateSolutionSet_MissingParams(t *testing.T) {
	ts := buildHandler(happyRepo())
	defer ts.Close()

	cases := []struct{ url string }{
		{ts.URL + "/solutionset"},
		{ts.URL + "/solutionset?customer_id=CUST-1"},
		{ts.URL + "/solutionset?version=1.0"},
	}
	for _, tc := range cases {
		resp, err := http.Get(tc.url)
		if err != nil {
			t.Fatalf("request failed: %v", err)
		}
		resp.Body.Close()
		if resp.StatusCode != http.StatusBadRequest {
			t.Errorf("url %q: expected 400, got %d", tc.url, resp.StatusCode)
		}
	}
}

func TestGenerateSolutionSet_UnknownCustomer(t *testing.T) {
	repo := happyRepo()
	repo.customerExists = false

	ts := buildHandler(repo)
	defer ts.Close()

	resp, err := http.Get(ts.URL + "/solutionset?customer_id=CUST-999&version=1.0")
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	resp.Body.Close()

	if resp.StatusCode != http.StatusNotFound {
		t.Errorf("expected 404, got %d", resp.StatusCode)
	}
}

func TestGenerateSolutionSet_UnknownRelease(t *testing.T) {
	ts := buildHandler(happyRepo())
	defer ts.Close()

	resp, err := http.Get(ts.URL + "/solutionset?customer_id=CUST-1&version=99.0")
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	resp.Body.Close()

	if resp.StatusCode != http.StatusNotFound {
		t.Errorf("expected 404, got %d", resp.StatusCode)
	}
}

func TestGenerateSolutionSet_NoEntitlements(t *testing.T) {
	// Customer exists and release exists, but customer has no entitlements at
	// that version. Expect 404 (not 500).
	repo := happyRepo()
	repo.entitlements = []models.CustomerEntitlement{
		{CustomerID: "CUST-1", SkuID: "SKU-A", SkuVersion: "2.0"}, // different version
	}

	ts := buildHandler(repo)
	defer ts.Close()

	resp, err := http.Get(ts.URL + "/solutionset?customer_id=CUST-1&version=1.0")
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	resp.Body.Close()

	if resp.StatusCode != http.StatusNotFound {
		t.Errorf("expected 404, got %d", resp.StatusCode)
	}
}

func TestGenerateSolutionSet_MethodNotAllowed(t *testing.T) {
	ts := buildHandler(happyRepo())
	defer ts.Close()

	resp, err := http.Post(ts.URL+"/solutionset?customer_id=CUST-1&version=1.0", "application/json", nil)
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	resp.Body.Close()

	if resp.StatusCode != http.StatusMethodNotAllowed {
		t.Errorf("expected 405, got %d", resp.StatusCode)
	}
}
