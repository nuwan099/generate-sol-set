package main

import (
	"bufio"
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"github.com/solutionset-gen/generate-sol-set/internal/api"
	"github.com/solutionset-gen/generate-sol-set/internal/data"
	"github.com/solutionset-gen/generate-sol-set/internal/generator"
	"github.com/solutionset-gen/generate-sol-set/internal/storage"
)

func main() {
	reader := bufio.NewReader(os.Stdin)

	projectRoot, err := os.Getwd()
	if err != nil {
		exitWithError("determine working directory", err)
	}

	repo, err := data.NewMarkdownRepository(filepath.Join(projectRoot, "tables.md"))
	if err != nil {
		exitWithError("load tables.md", err)
	}

	service := api.NewService(generator.New(repo))
	writer := storage.NewWriter(filepath.Join(projectRoot, "solutionsets"))

	customerID, err := prompt(reader, "Enter customer_id: ")
	if err != nil {
		exitWithError("read customer_id", err)
	}

	version, err := prompt(reader, "Enter version: ")
	if err != nil {
		exitWithError("read version", err)
	}

	solutionSet, err := service.GenerateSolutionSet(customerID, version)
	if err != nil {
		exitWithError("generate solution set", err)
	}

	fmt.Println()
	fmt.Print(api.FormatCustomerComponentList(solutionSet))

	output := api.FormatSolutionSet(solutionSet)

	fmt.Println("\nGenerated solution set:")
	fmt.Print(output)

	savedPath, err := writer.SaveSolutionSet(customerID, version, output, func(existingPath string) (bool, error) {
		return storage.PromptOverwrite(existingPath, reader)
	})
	if err != nil {
		exitWithError("save solution set", err)
	}

	fmt.Printf("\nSaved to %s\n", savedPath)
}

func prompt(reader *bufio.Reader, label string) (string, error) {
	fmt.Print(label)
	value, err := reader.ReadString('\n')
	if err != nil {
		return "", err
	}
	return strings.TrimSpace(value), nil
}

func exitWithError(action string, err error) {
	fmt.Fprintf(os.Stderr, "Error: %s: %v\n", action, err)
	os.Exit(1)
}
