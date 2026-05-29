package storage

import (
	"bufio"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

type Writer struct {
	baseDir string
}

func NewWriter(baseDir string) *Writer {
	return &Writer{baseDir: baseDir}
}

// SolutionSetPath returns the canonical path for a solution set file.
// Windows-illegal characters in customerID and version are replaced with _ (FR-12).
func (w *Writer) SolutionSetPath(customerID, version string) string {
	fileName := fmt.Sprintf("solutionset-%s.yaml", sanitizeFilePart(version))
	return filepath.Join(w.baseDir, sanitizeFilePart(customerID), fileName)
}

// SaveSolutionSet writes content to the solution set path for (customerID, version).
// If a file already exists at the target path, confirmOverwrite is called with
// the existing path. Returning false cancels the save with a non-nil error (FR-12).
func (w *Writer) SaveSolutionSet(customerID, version, content string, confirmOverwrite func(existingPath string) (bool, error)) (string, error) {
	targetPath := w.SolutionSetPath(customerID, version)

	if _, err := os.Stat(targetPath); err == nil {
		allowed, err := confirmOverwrite(targetPath)
		if err != nil {
			return "", err
		}
		if !allowed {
			return "", fmt.Errorf("save cancelled: file already exists at %s", targetPath)
		}
	} else if !os.IsNotExist(err) {
		return "", fmt.Errorf("check existing file: %w", err)
	}

	dir := filepath.Dir(targetPath)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return "", fmt.Errorf("create customer directory: %w", err)
	}

	if err := os.WriteFile(targetPath, []byte(content), 0o644); err != nil {
		return "", fmt.Errorf("write solution set: %w", err)
	}

	return targetPath, nil
}

// PromptOverwrite prints the overwrite prompt to stdout and reads the user's
// answer from input. Returns true only for "y" or "yes" (case-insensitive).
func PromptOverwrite(existingPath string, input *bufio.Reader) (bool, error) {
	fmt.Printf("A solution set already exists at %s.\nReplace it? [y/N]: ", existingPath)
	response, err := input.ReadString('\n')
	if err != nil {
		return false, fmt.Errorf("read overwrite confirmation: %w", err)
	}
	response = strings.TrimSpace(strings.ToLower(response))
	return response == "y" || response == "yes", nil
}

// sanitizeFilePart replaces characters that are illegal on the Windows file
// system with underscores (FR-12).
func sanitizeFilePart(value string) string {
	replacer := strings.NewReplacer(
		"\\", "_",
		"/", "_",
		":", "_",
		"*", "_",
		"?", "_",
		"\"", "_",
		"<", "_",
		">", "_",
		"|", "_",
	)
	return replacer.Replace(strings.TrimSpace(value))
}
