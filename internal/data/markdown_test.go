package data

import (
	"os"
	"path/filepath"
	"testing"
)

func TestParseMarkdownTables(t *testing.T) {
	path := filepath.Join("..", "..", "tables.md")
	tables, err := parseMarkdownTables(path)
	if err != nil {
		t.Fatalf("parseMarkdownTables() error = %v", err)
	}

	// PRD source-provenance note: 5 customers / 17 entitlements
	if len(tables["customer_entitlement"]) != 17 {
		t.Fatalf("customer_entitlement rows = %d, want 17", len(tables["customer_entitlement"]))
	}
	if tables["customer_entitlement"][0]["customer_id"] != "CUST-001" {
		t.Fatalf("first customer_id = %q, want CUST-001", tables["customer_entitlement"][0]["customer_id"])
	}
}

func TestCustomerExists(t *testing.T) {
	repo, err := NewMarkdownRepository(filepath.Join("..", "..", "tables.md"))
	if err != nil {
		t.Fatalf("NewMarkdownRepository() error = %v", err)
	}

	exists, err := repo.CustomerExists("CUST-001")
	if err != nil {
		t.Fatalf("CustomerExists() error = %v", err)
	}
	if !exists {
		t.Error("CustomerExists(CUST-001) = false, want true")
	}

	exists, err = repo.CustomerExists("CUST-999")
	if err != nil {
		t.Fatalf("CustomerExists() error = %v", err)
	}
	if exists {
		t.Error("CustomerExists(CUST-999) = true, want false")
	}
}

func TestGetCustomerEntitlements(t *testing.T) {
	repo, err := NewMarkdownRepository(filepath.Join("..", "..", "tables.md"))
	if err != nil {
		t.Fatalf("NewMarkdownRepository() error = %v", err)
	}

	ents, err := repo.GetCustomerEntitlements("CUST-001", "25.2.0")
	if err != nil {
		t.Fatalf("GetCustomerEntitlements() error = %v", err)
	}
	if len(ents) != 3 {
		t.Fatalf("entitlement count = %d, want 3", len(ents))
	}
	if ents[0].SolutionSetID != "IFS-MANUFACTURING" {
		t.Errorf("SolutionSetID = %q, want IFS-MANUFACTURING", ents[0].SolutionSetID)
	}
	if ents[0].SolutionSetName != "Manufacturing" {
		t.Errorf("SolutionSetName = %q, want Manufacturing", ents[0].SolutionSetName)
	}
}

func TestGetCustomerEntitlementsVersionFilter(t *testing.T) {
	repo, err := NewMarkdownRepository(filepath.Join("..", "..", "tables.md"))
	if err != nil {
		t.Fatalf("NewMarkdownRepository() error = %v", err)
	}
	// CUST-001 has no entitlements at 25.1.0 — version filter must exclude other versions
	ents, err := repo.GetCustomerEntitlements("CUST-001", "25.1.0")
	if err != nil {
		t.Fatalf("GetCustomerEntitlements() error = %v", err)
	}
	if len(ents) != 0 {
		t.Errorf("entitlement count = %d, want 0 (CUST-001 has no 25.1.0 entitlements)", len(ents))
	}
}

func TestGetComponentsForVersion(t *testing.T) {
	repo, err := NewMarkdownRepository(filepath.Join("..", "..", "tables.md"))
	if err != nil {
		t.Fatalf("NewMarkdownRepository() error = %v", err)
	}

	comps, err := repo.GetComponentsForVersion("25.2.0")
	if err != nil {
		t.Fatalf("GetComponentsForVersion() error = %v", err)
	}
	if len(comps) == 0 {
		t.Fatal("GetComponentsForVersion(25.2.0) returned no components")
	}

	var found bool
	for _, c := range comps {
		if c.Code == "ACCRUL" {
			found = true
			break
		}
	}
	if !found {
		t.Error("GetComponentsForVersion(25.2.0) missing ACCRUL")
	}
}

func TestGetComponentsForSKU(t *testing.T) {
	repo, err := NewMarkdownRepository(filepath.Join("..", "..", "tables.md"))
	if err != nil {
		t.Fatalf("NewMarkdownRepository() error = %v", err)
	}

	comps, err := repo.GetComponentsForSKU("IC10000", "25.2.0")
	if err != nil {
		t.Fatalf("GetComponentsForSKU() error = %v", err)
	}
	if len(comps) == 0 {
		t.Fatal("GetComponentsForSKU(IC10000, 25.2.0) returned no components")
	}

	var found bool
	for _, c := range comps {
		if c.Code == "ACCRUL" {
			found = true
			break
		}
	}
	if !found {
		t.Error("GetComponentsForSKU(IC10000, 25.2.0) missing ACCRUL")
	}
}

func TestParseMarkdownTablesInvalidRow(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "tables.md")
	content := "## customer_entitlement\n\n| customer_id | sku_id |\n| --- | --- |\n| only-one-column |\n"
	if err := os.WriteFile(path, []byte(content), 0o644); err != nil {
		t.Fatalf("WriteFile() error = %v", err)
	}

	if _, err := parseMarkdownTables(path); err == nil {
		t.Fatal("parseMarkdownTables() expected error for mismatched columns")
	}
}
