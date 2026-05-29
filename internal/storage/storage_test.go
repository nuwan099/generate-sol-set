package storage

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestSolutionSetPath(t *testing.T) {
	writer := NewWriter("solutionsets")
	path := writer.SolutionSetPath("CUST-001", "25.2.0")
	if !strings.HasSuffix(path, "solutionsets\\CUST-001\\solutionset-25.2.0.yaml") &&
		!strings.HasSuffix(path, "solutionsets/CUST-001/solutionset-25.2.0.yaml") {
		t.Fatalf("unexpected path: %s", path)
	}
}

func TestSanitizeFilePart(t *testing.T) {
	if got := sanitizeFilePart("bad/name"); got != "bad_name" {
		t.Fatalf("sanitizeFilePart() = %q, want bad_name", got)
	}
}

func TestSanitizeFilePartWindowsChars(t *testing.T) {
	cases := []struct{ in, want string }{
		{`bad\name`, "bad_name"},
		{"bad:name", "bad_name"},
		{"bad*name", "bad_name"},
		{"bad?name", "bad_name"},
		{`bad"name`, "bad_name"},
		{"bad<name", "bad_name"},
		{"bad>name", "bad_name"},
		{"bad|name", "bad_name"},
	}
	for _, c := range cases {
		if got := sanitizeFilePart(c.in); got != c.want {
			t.Errorf("sanitizeFilePart(%q) = %q, want %q", c.in, got, c.want)
		}
	}
}

func TestSaveDeclineOverwrite(t *testing.T) {
	dir := t.TempDir()
	writer := NewWriter(dir)

	target := writer.SolutionSetPath("CUST-001", "25.2.0")
	if err := os.MkdirAll(filepath.Dir(target), 0o755); err != nil {
		t.Fatalf("MkdirAll error = %v", err)
	}
	if err := os.WriteFile(target, []byte("existing content"), 0o644); err != nil {
		t.Fatalf("WriteFile error = %v", err)
	}

	_, err := writer.SaveSolutionSet("CUST-001", "25.2.0", "new content", func(string) (bool, error) {
		return false, nil
	})
	if err == nil {
		t.Fatal("SaveSolutionSet() expected error when overwrite declined")
	}

	content, err := os.ReadFile(target)
	if err != nil {
		t.Fatalf("ReadFile() error = %v", err)
	}
	if string(content) != "existing content" {
		t.Errorf("file content = %q, want original content unchanged", string(content))
	}
}

func TestSaveCreatesDirectories(t *testing.T) {
	dir := t.TempDir()
	writer := NewWriter(filepath.Join(dir, "solutionsets"))

	savedPath, err := writer.SaveSolutionSet("NEW-CUST", "25.2.0", "content", nil)
	if err != nil {
		t.Fatalf("SaveSolutionSet() error = %v", err)
	}

	data, err := os.ReadFile(savedPath)
	if err != nil {
		t.Fatalf("ReadFile() error = %v", err)
	}
	if string(data) != "content" {
		t.Errorf("file content = %q, want content", string(data))
	}
}
