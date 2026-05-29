package api

import (
	"fmt"
	"sort"
	"strings"

	"github.com/solutionset-gen/generate-sol-set/internal/generator"
	"github.com/solutionset-gen/generate-sol-set/internal/models"
)

type Service struct {
	generator *generator.Generator
}

func NewService(g *generator.Generator) *Service {
	return &Service{generator: g}
}

// GenerateSolutionSet is the application API entry point (FR-1).
func (s *Service) GenerateSolutionSet(customerID, version string) (models.SolutionSet, error) {
	return s.generator.GenerateSolutionSet(customerID, version)
}

// FormatCustomerComponentList returns the sorted list of component codes the
// customer is entitled to (i.e. coreComponents entries with value true).
// Intended for console verification only — not persisted to disk.
func FormatCustomerComponentList(ss models.SolutionSet) string {
	enabled := make([]string, 0, len(ss.CoreComponents))
	for code, on := range ss.CoreComponents {
		if on {
			enabled = append(enabled, code)
		}
	}
	sort.Strings(enabled)

	var b strings.Builder
	fmt.Fprintf(&b, "Customer component list (%d component(s) enabled):\n", len(enabled))
	for _, code := range enabled {
		fmt.Fprintf(&b, "  %s\n", code)
	}
	return b.String()
}

// FormatSolutionSet renders a SolutionSet as YAML matching the FR-10 shape:
//
//	solutionSetId: <id>
//	solutionSetName: <name>
//
//	coreComponents:
//	  <CODE>: <true|false>   (alphabetical order, FR-10)
//	  ...
//
//	customComponents:
//
// Blank lines between top-level keys are part of the contract.
// Hand-rolled because a YAML library would emit "customComponents: null" and
// cannot preserve the required blank-line layout.
func FormatSolutionSet(ss models.SolutionSet) string {
	var b strings.Builder
	fmt.Fprintf(&b, "solutionSetId: %s\n", ss.SolutionSetID)
	fmt.Fprintf(&b, "solutionSetName: %s\n", ss.SolutionSetName)

	fmt.Fprint(&b, "\ncoreComponents:\n")
	codes := make([]string, 0, len(ss.CoreComponents))
	for code := range ss.CoreComponents {
		codes = append(codes, code)
	}
	sort.Strings(codes)
	for _, code := range codes {
		fmt.Fprintf(&b, "  %s: %v\n", code, ss.CoreComponents[code])
	}

	fmt.Fprint(&b, "\ncustomComponents:\n")
	return b.String()
}
