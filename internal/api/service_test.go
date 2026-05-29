package api

import (
	"testing"

	"github.com/solutionset-gen/generate-sol-set/internal/models"
)

func TestFormatSolutionSet(t *testing.T) {
	ss := models.SolutionSet{
		SolutionSetID:   "IFS-MFG",
		SolutionSetName: "Manufacturing",
		CoreComponents: map[string]bool{
			"APPSRV": true,
			"ACCRUL": false,
			"FNDBAS": true,
		},
	}

	// Keys must be alphabetical; blank lines between top-level keys (FR-10).
	want := "solutionSetId: IFS-MFG\n" +
		"solutionSetName: Manufacturing\n" +
		"\n" +
		"coreComponents:\n" +
		"  ACCRUL: false\n" +
		"  APPSRV: true\n" +
		"  FNDBAS: true\n" +
		"\n" +
		"customComponents:\n"

	got := FormatSolutionSet(ss)
	if got != want {
		t.Errorf("FormatSolutionSet() mismatch\ngot:\n%s\nwant:\n%s", got, want)
	}
}

func TestFormatSolutionSetEmptyCoreComponents(t *testing.T) {
	ss := models.SolutionSet{
		SolutionSetID:   "",
		SolutionSetName: "",
		CoreComponents:  map[string]bool{},
	}

	want := "solutionSetId: \n" +
		"solutionSetName: \n" +
		"\n" +
		"coreComponents:\n" +
		"\n" +
		"customComponents:\n"

	got := FormatSolutionSet(ss)
	if got != want {
		t.Errorf("FormatSolutionSet() empty components mismatch\ngot:\n%s\nwant:\n%s", got, want)
	}
}
