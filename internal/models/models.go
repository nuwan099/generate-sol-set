package models

// CustomerEntitlement is one row from the customer_entitlement table.
// All fields are strings; version typing is resolved in v2 (Open Q1).
type CustomerEntitlement struct {
	CustomerID      string
	SkuID           string
	SkuVersion      string
	Status          string
	SolutionSetID   string
	SolutionSetName string
}

// ComponentVersion is one row from the component_per_version table.
type ComponentVersion struct {
	Version string
	Code    string
}

// ComponentPerSKU is one row from the component_per_sku table.
type ComponentPerSKU struct {
	SkuNumber string
	Code      string
	Versions  string
}

// SolutionSet is the generated document for one (customer_id, version) pair.
// CoreComponents maps every component code for the release to enabled (true) or
// not enabled (false). Keys are sorted alphabetically in serialized output (FR-10).
type SolutionSet struct {
	SolutionSetID   string
	SolutionSetName string
	CoreComponents  map[string]bool
}
