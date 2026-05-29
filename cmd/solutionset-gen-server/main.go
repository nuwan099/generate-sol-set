package main

import (
	"flag"
	"fmt"
	"net/http"
	"os"
	"path/filepath"

	"github.com/solutionset-gen/generate-sol-set/internal/api"
	"github.com/solutionset-gen/generate-sol-set/internal/data"
	"github.com/solutionset-gen/generate-sol-set/internal/generator"
	"github.com/solutionset-gen/generate-sol-set/internal/server"
)

func main() {
	port := flag.Int("port", 8080, "TCP port the HTTP server listens on")
	tablesPath := flag.String("tables", "", "path to tables.md (defaults to <working-dir>/tables.md)")
	flag.Parse()

	projectRoot, err := os.Getwd()
	if err != nil {
		exitWithError("determine working directory", err)
	}

	if *tablesPath == "" {
		*tablesPath = filepath.Join(projectRoot, "tables.md")
	}

	repo, err := data.NewMarkdownRepository(*tablesPath)
	if err != nil {
		exitWithError("load tables.md", err)
	}

	svc := api.NewService(generator.New(repo))

	mux := http.NewServeMux()
	server.New(svc).RegisterRoutes(mux)

	addr := fmt.Sprintf(":%d", *port)
	fmt.Fprintf(os.Stdout, "solutionset-gen server listening on %s\n", addr)
	if err := http.ListenAndServe(addr, mux); err != nil {
		exitWithError("start HTTP server", err)
	}
}

func exitWithError(action string, err error) {
	fmt.Fprintf(os.Stderr, "Error: %s: %v\n", action, err)
	os.Exit(1)
}
