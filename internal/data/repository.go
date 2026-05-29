package data

import "github.com/solutionset-gen/generate-sol-set/internal/models"

// Repository is the v1/v2 seam. Swap MarkdownRepository for a SQL repository
// in v2 without touching the generator or CLI (NFR data-source pluggability).
type Repository interface {
	// CustomerExists returns true when any row in customer_entitlement references
	// customerID. This is the v1 proof of customer existence (FR-3).
	CustomerExists(customerID string) (bool, error)

	// GetCustomerEntitlements returns all customer_entitlement rows matching
	// customerID AND sku_version == version (FR-6 / D-7).
	GetCustomerEntitlements(customerID, version string) ([]models.CustomerEntitlement, error)

	// GetComponentsForVersion returns all component_per_version rows for version (FR-4, FR-5).
	// An empty result means the release does not exist.
	GetComponentsForVersion(version string) ([]models.ComponentVersion, error)

	// GetComponentsForSKU returns component_per_sku rows where
	// sku_number == skuID AND versions == version (FR-7 / D-10).
	GetComponentsForSKU(skuID, version string) ([]models.ComponentPerSKU, error)
}
