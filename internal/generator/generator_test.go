package generator

import (
	"strings"
	"testing"

	"github.com/solutionset-gen/generate-sol-set/internal/data"
	"github.com/solutionset-gen/generate-sol-set/internal/models"
)

// fakeRepo is an in-memory Repository for deterministic unit tests.
type fakeRepo struct {
	customerExists bool
	entitlements   []models.CustomerEntitlement
	versionComps   map[string][]models.ComponentVersion
	skuComps       map[string][]models.ComponentPerSKU // keyed "skuID|version"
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

var _ data.Repository = (*fakeRepo)(nil)

// --- helpers ---

func newBaseRepo() *fakeRepo {
	return &fakeRepo{
		customerExists: true,
		versionComps: map[string][]models.ComponentVersion{
			"v1": {
				{Version: "v1", Code: "ALPHA"},
				{Version: "v1", Code: "BETA"},
				{Version: "v1", Code: "GAMMA"},
			},
		},
		skuComps: map[string][]models.ComponentPerSKU{},
	}
}

// --- tests ---

func TestHappyPath(t *testing.T) {
	repo := newBaseRepo()
	repo.entitlements = []models.CustomerEntitlement{
		{CustomerID: "C1", SkuVersion: "v1", SkuID: "SKU-A", SolutionSetID: "SS-1", SolutionSetName: "Suite One"},
		{CustomerID: "C1", SkuVersion: "v1", SkuID: "SKU-B", SolutionSetID: "SS-1", SolutionSetName: "Suite One"},
	}
	repo.skuComps = map[string][]models.ComponentPerSKU{
		"SKU-A|v1": {{Code: "ALPHA"}, {Code: "BETA"}},
		"SKU-B|v1": {{Code: "BETA"}}, // duplicate — should not double-count
	}

	ss, err := New(repo).GenerateSolutionSet("C1", "v1")
	if err != nil {
		t.Fatalf("GenerateSolutionSet() error = %v", err)
	}
	if ss.SolutionSetID != "SS-1" {
		t.Errorf("SolutionSetID = %q, want SS-1", ss.SolutionSetID)
	}
	if ss.SolutionSetName != "Suite One" {
		t.Errorf("SolutionSetName = %q, want Suite One", ss.SolutionSetName)
	}
	if !ss.CoreComponents["ALPHA"] {
		t.Error("ALPHA should be true")
	}
	if !ss.CoreComponents["BETA"] {
		t.Error("BETA should be true")
	}
	if ss.CoreComponents["GAMMA"] {
		t.Error("GAMMA should be false (not in any entitled SKU)")
	}
}

func TestEmptyCustomerID(t *testing.T) {
	_, err := New(newBaseRepo()).GenerateSolutionSet("", "v1")
	if err == nil || !strings.Contains(err.Error(), "customer_id") {
		t.Fatalf("expected customer_id validation error, got %v", err)
	}
}

func TestEmptyVersion(t *testing.T) {
	_, err := New(newBaseRepo()).GenerateSolutionSet("C1", "")
	if err == nil || !strings.Contains(err.Error(), "version") {
		t.Fatalf("expected version validation error, got %v", err)
	}
}

func TestUnknownCustomer(t *testing.T) {
	repo := newBaseRepo()
	repo.customerExists = false

	_, err := New(repo).GenerateSolutionSet("CUST-999", "v1")
	if err == nil {
		t.Fatal("expected error for unknown customer")
	}
	if !strings.Contains(err.Error(), "CUST-999") {
		t.Errorf("error should name the missing customer_id, got: %v", err)
	}
}

func TestUnknownRelease(t *testing.T) {
	repo := newBaseRepo()

	_, err := New(repo).GenerateSolutionSet("C1", "v99")
	if err == nil {
		t.Fatal("expected error for unknown release")
	}
	if !strings.Contains(err.Error(), "v99") {
		t.Errorf("error should name the missing version, got: %v", err)
	}
}

func TestNoEntitlementsAtVersion(t *testing.T) {
	// Customer exists but has no entitlements at the requested version — error expected.
	repo := newBaseRepo()
	repo.entitlements = []models.CustomerEntitlement{
		{CustomerID: "C1", SkuVersion: "v2", SkuID: "SKU-A"}, // different version
	}

	_, err := New(repo).GenerateSolutionSet("C1", "v1")
	if err == nil {
		t.Fatal("GenerateSolutionSet() expected error when customer has no entitlements for version")
	}
	if !strings.Contains(err.Error(), "C1") {
		t.Errorf("error should name the customer_id, got: %v", err)
	}
	if !strings.Contains(err.Error(), "v1") {
		t.Errorf("error should name the version, got: %v", err)
	}
}

func TestOrphanComponent(t *testing.T) {
	repo := newBaseRepo()
	repo.entitlements = []models.CustomerEntitlement{
		{CustomerID: "C1", SkuVersion: "v1", SkuID: "SKU-X"},
	}
	// ORPHAN is in the SKU but NOT in component_per_version for v1
	repo.skuComps = map[string][]models.ComponentPerSKU{
		"SKU-X|v1": {{Code: "ALPHA"}, {Code: "ORPHAN"}},
	}

	_, err := New(repo).GenerateSolutionSet("C1", "v1")
	if err == nil {
		t.Fatal("expected orphan error")
	}
	if !strings.Contains(err.Error(), "ORPHAN") {
		t.Errorf("error should name orphan code, got: %v", err)
	}
	if !strings.Contains(err.Error(), "SKU-X") {
		t.Errorf("error should name the source SKU, got: %v", err)
	}
}

func TestOrphanNamesAllOffenders(t *testing.T) {
	repo := newBaseRepo()
	repo.entitlements = []models.CustomerEntitlement{
		{CustomerID: "C1", SkuVersion: "v1", SkuID: "SKU-X"},
	}
	repo.skuComps = map[string][]models.ComponentPerSKU{
		"SKU-X|v1": {{Code: "ORPHAN-1"}, {Code: "ORPHAN-2"}},
	}

	_, err := New(repo).GenerateSolutionSet("C1", "v1")
	if err == nil {
		t.Fatal("expected orphan error")
	}
	if !strings.Contains(err.Error(), "ORPHAN-1") || !strings.Contains(err.Error(), "ORPHAN-2") {
		t.Errorf("error must name every orphan, got: %v", err)
	}
}

func TestVersionFilterExcludesOtherVersionEntitlements(t *testing.T) {
	// Customer has an entitlement at v2 but not v1.
	// The v2 entitlement must not bleed into a v1 request — the correct result
	// is an error (no entitlements at v1), not a silent all-false set (D-7).
	repo := newBaseRepo()
	repo.entitlements = []models.CustomerEntitlement{
		{CustomerID: "C1", SkuVersion: "v2", SkuID: "SKU-A"},
	}

	_, err := New(repo).GenerateSolutionSet("C1", "v1")
	if err == nil {
		t.Fatal("GenerateSolutionSet() expected error — v2 entitlement must not satisfy v1 request")
	}
	if !strings.Contains(err.Error(), "v1") {
		t.Errorf("error should name the requested version, got: %v", err)
	}
}

func TestInconsistentSolutionSetIdentityFirstRowWins(t *testing.T) {
	repo := newBaseRepo()
	repo.entitlements = []models.CustomerEntitlement{
		{CustomerID: "C1", SkuVersion: "v1", SkuID: "SKU-A", SolutionSetID: "ID-FIRST", SolutionSetName: "First"},
		{CustomerID: "C1", SkuVersion: "v1", SkuID: "SKU-B", SolutionSetID: "ID-SECOND", SolutionSetName: "Second"},
	}

	ss, err := New(repo).GenerateSolutionSet("C1", "v1")
	if err != nil {
		t.Fatalf("GenerateSolutionSet() error = %v", err)
	}
	if ss.SolutionSetID != "ID-FIRST" {
		t.Errorf("SolutionSetID = %q, want ID-FIRST (first row wins, FR-9 / Open Q4)", ss.SolutionSetID)
	}
}
