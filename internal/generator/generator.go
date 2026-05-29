package generator

import (
	"fmt"
	"strings"

	"github.com/solutionset-gen/generate-sol-set/internal/data"
	"github.com/solutionset-gen/generate-sol-set/internal/models"
)

// componentEntry tracks a component code together with the SKU that contributed
// it, so orphan errors can name both (FR-8).
type componentEntry struct {
	code  string
	skuID string
}

// Generator executes the Solution Set generation algorithm from the FigJam
// diagram. The data.Repository abstraction keeps v1 (markdown) and v2 (SQL)
// implementations interchangeable without touching this package.
type Generator struct {
	repo data.Repository
}

func New(repo data.Repository) *Generator {
	return &Generator{repo: repo}
}

// GenerateSolutionSet implements FR-2 through FR-9 in diagram order:
//
//  1. Validate inputs (FR-2)
//  2. Customer lookup via customer_entitlement (FR-3)
//  3. Release lookup via component_per_version (FR-4)
//  4. Build all_components_list — map code→false (FR-5)
//  5. Build customer_sku_list — sku_version == version filter (FR-6 / D-7)
//  6. Build customer_component_list — versions == version filter (FR-7 / D-10)
//  7. Flip matching codes to true; collect orphans (FR-8)
//  8. Read solution_set_id / solution_set_name from first entitlement row (FR-9)
func (g *Generator) GenerateSolutionSet(customerID, version string) (models.SolutionSet, error) {
	customerID = strings.TrimSpace(customerID)
	version = strings.TrimSpace(version)

	// FR-2: validate
	if customerID == "" {
		return models.SolutionSet{}, fmt.Errorf("customer_id is required")
	}
	if version == "" {
		return models.SolutionSet{}, fmt.Errorf("version is required")
	}

	// FR-3: customer lookup
	exists, err := g.repo.CustomerExists(customerID)
	if err != nil {
		return models.SolutionSet{}, fmt.Errorf("customer lookup failed: %w", err)
	}
	if !exists {
		return models.SolutionSet{}, fmt.Errorf("customer %q not found", customerID)
	}

	// FR-4: release lookup
	versionComponents, err := g.repo.GetComponentsForVersion(version)
	if err != nil {
		return models.SolutionSet{}, fmt.Errorf("release lookup failed: %w", err)
	}
	if len(versionComponents) == 0 {
		return models.SolutionSet{}, fmt.Errorf("release %q not found", version)
	}

	// FR-5: build all_components_list
	allComponents := make(map[string]bool, len(versionComponents))
	for _, c := range versionComponents {
		allComponents[c.Code] = false
	}

	// FR-6: build customer_sku_list (sku_version == version, D-7)
	entitlements, err := g.repo.GetCustomerEntitlements(customerID, version)
	if err != nil {
		return models.SolutionSet{}, fmt.Errorf("entitlement lookup failed: %w", err)
	}

	if len(entitlements) == 0 {
		return models.SolutionSet{}, fmt.Errorf("customer %q has no entitlements for version %q", customerID, version)
	}

	skuList := make([]string, 0, len(entitlements))
	for _, e := range entitlements {
		skuList = append(skuList, e.SkuID)
	}

	// FR-7: build customer_component_list (versions == version, D-10)
	// Deduplicate (sku_id, code) pairs to prevent duplicate orphan reports.
	var customerComponentList []componentEntry
	seenSKUCode := make(map[string]bool)
	for _, skuID := range skuList {
		skuComps, err := g.repo.GetComponentsForSKU(skuID, version)
		if err != nil {
			return models.SolutionSet{}, fmt.Errorf("component lookup failed for sku %q: %w", skuID, err)
		}
		for _, sc := range skuComps {
			key := skuID + "|" + sc.Code
			if !seenSKUCode[key] {
				seenSKUCode[key] = true
				customerComponentList = append(customerComponentList, componentEntry{sc.Code, skuID})
			}
		}
	}

	// FR-8: flip + orphan check — collect all orphans before returning so the
	// error names every offender at once. No file is written when orphans exist.
	var orphans []string
	for _, item := range customerComponentList {
		if _, ok := allComponents[item.code]; ok {
			allComponents[item.code] = true
		} else {
			orphans = append(orphans, fmt.Sprintf("%s (sku %s)", item.code, item.skuID))
		}
	}
	if len(orphans) > 0 {
		return models.SolutionSet{}, fmt.Errorf(
			"unknown component code(s) for release %s: %s",
			version, strings.Join(orphans, ", "),
		)
	}

	// FR-9: solution-set identity — first entitlement row in scan order.
	// If customer_sku_list is empty (no entitlements at this version), identity
	// fields are empty; generation still proceeds with all-false coreComponents.
	var solutionSetID, solutionSetName string
	if len(entitlements) > 0 {
		solutionSetID = entitlements[0].SolutionSetID
		solutionSetName = entitlements[0].SolutionSetName
	}

	return models.SolutionSet{
		SolutionSetID:   solutionSetID,
		SolutionSetName: solutionSetName,
		CoreComponents:  allComponents,
	}, nil
}
