# solutionset-gen

A Go tool that generates customer **Solution Set** YAML files from a Markdown-backed data source. It ships as two binaries — an interactive CLI and an HTTP server — and is designed so the data layer can be swapped from Markdown to SQL in v2 without touching the core algorithm.

---

## Table of Contents

- [Overview](#overview)
- [How It Works](#how-it-works)
- [Data Source — `tables.md`](#data-source--tablesmd)
- [Output Format](#output-format)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Build](#build)
  - [Run the CLI](#run-the-cli)
  - [Run the HTTP Server](#run-the-http-server)
- [HTTP API Reference](#http-api-reference)
- [Error Handling](#error-handling)
- [Testing](#testing)
- [Sample Data — Known Customers & Versions](#sample-data--known-customers--versions)
- [Design Decisions](#design-decisions)
- [Roadmap](#roadmap)

---

## Overview

Given a **customer ID** and a **release version**, `solutionset-gen` produces a deterministic YAML document that lists every component in the release and marks each one `true` (the customer is entitled) or `false` (not entitled).

The tool answers the question: *"For this customer and this software version, which components are they licensed to use?"*

---

## How It Works

The generation algorithm follows a strict sequence:

```
1. Validate inputs — customer_id and version must be non-empty.
2. Customer lookup — verify customer_id exists in customer_entitlement.
3. Release lookup — fetch all component codes for the requested version
                    from component_per_version.
4. Build all_components_list — map every release component code → false.
5. Build customer_sku_list — filter customer_entitlement rows where
                             sku_version == version.
6. Build customer_component_list — for each SKU in customer_sku_list,
                                   fetch component_per_sku rows where
                                   versions == version.
7. Flip + orphan check — set matching codes to true; if any customer
                         component code is absent from all_components_list,
                         halt and report every orphan with its SKU.
8. Resolve identity — read solution_set_id / solution_set_name from the
                      first entitlement row (scan order).
9. Return SolutionSet — emit deterministic YAML; same inputs always
                        produce byte-identical output.
```

The data layer is abstracted behind the `data.Repository` interface, so the algorithm in `internal/generator` never touches file I/O directly.

---

## Data Source — `tables.md`

`tables.md` in the project root is the v1 substitute for a live database. It is a single Markdown file containing three tables read by `MarkdownRepository`.

### Table: `customer_entitlement`

Each row represents one SKU a customer is entitled to for a given version.

| Column             | Description                                      |
|--------------------|--------------------------------------------------|
| `customer_id`      | Unique customer identifier (e.g. `CUST-001`)     |
| `sku_id`           | SKU identifier (e.g. `IC10000`)                  |
| `sku_version`      | Release version the entitlement applies to       |
| `status`           | `Active` or `Pending` (not filtered in v1)       |
| `activated_date`   | ISO date (not used in generation)                |
| `expiry_date`      | ISO date (not used in generation)                |
| `solution_set_id`  | Machine-readable solution set ID                 |
| `solution_set_name`| Human-readable solution set name                 |

### Table: `component_per_version`

Defines the complete set of component codes that exist in a release.

| Column    | Description                               |
|-----------|-------------------------------------------|
| `version` | Release version (e.g. `25.2.0`)           |
| `code`    | Component code (e.g. `ACCRUL`, `FNDBAS`)  |

### Table: `component_per_sku`

Maps SKUs to the component codes they include for a specific version.

| Column       | Description                                     |
|--------------|-------------------------------------------------|
| `sku_number` | SKU identifier (matches `customer_entitlement.sku_id`) |
| `code`       | Component code                                  |
| `versions`   | Release version this mapping applies to         |

### Adding or Updating Data

The file uses standard Markdown table syntax. Each table begins with a `## <table-name>` heading. The first pipe row is the header, the second is the separator, and subsequent rows are records. Column count must be consistent within each table.

---

## Output Format

Every generated Solution Set is a YAML file with this exact shape:

```yaml
solutionSetId: IFS-MANUFACTURING
solutionSetName: Manufacturing

coreComponents:
  ACCRUL: true
  ADCOM: false
  ADCON: false
  # ... all component codes for the release, alphabetical order ...
  XDIV: false

customComponents:
```

Key formatting rules:
- `coreComponents` keys are **alphabetically sorted** — same inputs always produce byte-identical YAML.
- `customComponents` is always present but bare (no value, not `null`) — reserved for a future phase.
- Blank lines separate the three top-level sections.

Files are saved to:

```
solutionsets/<customer_id>/solutionset-<version>.yaml
```

Characters that are illegal on Windows (`\ / : * ? " < > |`) in `customer_id` or `version` are replaced with `_` in the path.

---

## Project Structure

```
generate-sol-set/
├── cmd/
│   ├── solutionset-gen/          # Interactive CLI binary
│   │   └── main.go
│   └── solutionset-gen-server/   # HTTP server binary
│       └── main.go
├── internal/
│   ├── api/
│   │   ├── service.go            # Application API entry point + YAML formatter
│   │   └── service_test.go
│   ├── data/
│   │   ├── repository.go         # Repository interface (v1/v2 seam)
│   │   ├── markdown.go           # MarkdownRepository — reads tables.md
│   │   └── markdown_test.go
│   ├── generator/
│   │   ├── generator.go          # Core generation algorithm (FR-2 → FR-9)
│   │   └── generator_test.go
│   ├── models/
│   │   └── models.go             # Domain types
│   ├── server/
│   │   ├── handler.go            # HTTP handler for GET /solutionset
│   │   └── handler_test.go
│   └── storage/
│       ├── storage.go            # File path construction, write, overwrite prompt
│       └── storage_test.go
├── solutionsets/                  # Generated output files (one folder per customer)
│   ├── CUST-001/
│   │   └── solutionset-25.2.0.yaml
│   └── CUST-002/
│       └── ...
├── tables.md                      # Mock database (v1 data source)
├── solutionset-gen-api.postman_collection.json
└── go.mod
```

### Package responsibilities

| Package              | Responsibility                                                              |
|----------------------|-----------------------------------------------------------------------------|
| `internal/models`    | Shared domain types (`CustomerEntitlement`, `ComponentVersion`, `ComponentPerSKU`, `SolutionSet`) |
| `internal/data`      | `Repository` interface + `MarkdownRepository` implementation                |
| `internal/generator` | Pure generation algorithm — no I/O, depends only on `data.Repository`       |
| `internal/api`       | `Service` wrapper, hand-rolled YAML formatter, component list formatter     |
| `internal/server`    | HTTP handler — maps domain errors to HTTP status codes                      |
| `internal/storage`   | File path construction, directory creation, overwrite prompt, disk write    |
| `cmd/solutionset-gen` | CLI entry: interactive prompts, stdout output, calls storage               |
| `cmd/solutionset-gen-server` | HTTP server entry — accepts `--port` and `--tables` flags          |

---

## Getting Started

### Prerequisites

- Go 1.21 or later (the module is declared as `go 1.26`; use the latest stable Go toolchain)
- `tables.md` must be present in the working directory (included in the repo)

### Build

```bash
# Build both binaries
go build ./...

# Or build individually
go build ./cmd/solutionset-gen
go build ./cmd/solutionset-gen-server
```

### Run the CLI

Run from the project root (so `tables.md` is resolved relative to the working directory):

```bash
go run ./cmd/solutionset-gen
```

The CLI prompts for two inputs:

```
Enter customer_id: CUST-001
Enter version: 25.2.0
```

On success it prints:

1. The customer component list — a sorted list of enabled component codes with a count.
2. The full YAML solution set.
3. The path where the file was saved.

If the target file already exists, you are prompted:

```
A solution set already exists at solutionsets/CUST-001/solutionset-25.2.0.yaml.
Replace it? [y/N]:
```

Reply `y` or `yes` (case-insensitive) to overwrite. Any other input cancels with a non-zero exit.

### Run the HTTP Server

```bash
go run ./cmd/solutionset-gen-server
# Listening on :8080 by default
```

**Flags:**

| Flag       | Default                      | Description                           |
|------------|------------------------------|---------------------------------------|
| `--port`   | `8080`                       | TCP port to listen on                 |
| `--tables` | `<working-dir>/tables.md`    | Path to the tables Markdown file      |

```bash
go run ./cmd/solutionset-gen-server --port 9090 --tables /data/tables.md
```

---

## HTTP API Reference

### `GET /solutionset`

Generates and returns a Solution Set YAML file.

**Query parameters:**

| Parameter     | Required | Description                        |
|---------------|----------|------------------------------------|
| `customer_id` | Yes      | Customer identifier (e.g. `CUST-001`) |
| `version`     | Yes      | Release version (e.g. `25.2.0`)    |

**Success response — `200 OK`:**

```
Content-Type: application/yaml
Content-Disposition: attachment; filename="solutionset-25.2.0.yaml"

solutionSetId: IFS-MANUFACTURING
solutionSetName: Manufacturing

coreComponents:
  ACCRUL: true
  ...
customComponents:
```

**Error responses:**

| Status | Condition                                                    |
|--------|--------------------------------------------------------------|
| `400`  | `customer_id` or `version` query parameter is missing/empty  |
| `404`  | Customer not found, release not found, or no entitlements for customer+version |
| `405`  | HTTP method other than `GET`                                 |
| `422`  | Orphan component detected (data integrity error in `tables.md`) |
| `500`  | Unexpected internal error                                    |

**Example requests:**

```bash
# Happy path
curl "http://localhost:8080/solutionset?customer_id=CUST-001&version=25.2.0"

# Download directly to a file
curl -O -J "http://localhost:8080/solutionset?customer_id=CUST-001&version=25.2.0"

# Different customer
curl "http://localhost:8080/solutionset?customer_id=CUST-002&version=25.1.0"
```

A Postman collection covering happy-path and all error cases is included at `solutionset-gen-api.postman_collection.json`. Import it into Postman and set the `baseUrl` variable if running on a non-default port.

---

## Error Handling

| Scenario                                 | CLI behaviour                          | HTTP behaviour       |
|------------------------------------------|----------------------------------------|----------------------|
| Empty `customer_id` or `version`         | stderr message, exit 1                 | `400 Bad Request`    |
| Customer not found                       | stderr names the customer, exit 1      | `404 Not Found`      |
| Release version not found                | stderr names the version, exit 1       | `404 Not Found`      |
| Customer has no entitlements at version  | stderr names customer + version, exit 1 | `404 Not Found`     |
| Orphan component (data integrity error)  | stderr names every orphan + its SKU, exit 1, **no file written** | `422 Unprocessable Entity` |
| File already exists (CLI only)           | Overwrite prompt; decline → exit 1, YAML still printed to stdout | N/A |
| `tables.md` missing required column      | stderr names the missing column, exit 1 | `500 Internal Server Error` |

---

## Testing

```bash
# Run all tests
go test ./...

# Run with verbose output
go test -v ./...

# Run a specific package
go test ./internal/generator/...
```

Test coverage by package:

| Package              | What is tested                                                          |
|----------------------|-------------------------------------------------------------------------|
| `internal/data`      | Markdown parser, column validation, all four repository queries against real `tables.md` |
| `internal/generator` | All FR-2 → FR-9 branches: validation, unknown customer, unknown release, no entitlements, orphan detection, happy path |
| `internal/api`       | YAML golden-string assertion for deterministic output shape             |
| `internal/server`    | HTTP handler for all status codes: 200, 400, 404, 405, 422             |
| `internal/storage`   | Path construction, filename sanitization, overwrite decline, directory creation |

---

## Sample Data — Known Customers & Versions

The included `tables.md` contains the following test data:

| Customer  | Version  | SKUs                              | Solution Set                    |
|-----------|----------|-----------------------------------|---------------------------------|
| `CUST-001` | `25.2.0` | IC10000, IC10100, IC12000         | Manufacturing                   |
| `CUST-002` | `25.1.0` | IC10000, IC12400                  | Service Industries              |
| `CUST-003` | `25.1.0` | IC10000, IC12308, IC12801         | Manufacturing                   |
| `CUST-004` | `25.2.0` | IC10000, IC12407, IC12912, IC-CS1109 | Energy, Utilities & Resources |
| `CUST-005` | `25.2.0` | IC10000, IC12502, IC12504, IC12506, IC-CS1109 | Construction & Engineering |

Available release versions in `component_per_version`: `25.1.0`, `25.2.0`

**Quick verification commands:**

```bash
# Happy path — CUST-001 at 25.2.0 (3 entitled SKUs)
go run ./cmd/solutionset-gen
# Enter: CUST-001 / 25.2.0

# No entitlements for this version (CUST-001 has no 25.1.0 entitlements)
go run ./cmd/solutionset-gen
# Enter: CUST-001 / 25.1.0  → error

# Unknown customer
go run ./cmd/solutionset-gen
# Enter: CUST-999 / 25.2.0  → error

# Unknown version
go run ./cmd/solutionset-gen
# Enter: CUST-001 / 99.0.0  → error
```

---

## Design Decisions

**Hand-rolled YAML.** The `coreComponents` output requires blank lines between top-level keys and a bare `customComponents:` section (no `null`, no `{}`). Standard YAML libraries cannot reproduce this exact shape, so the formatter is written manually. This also keeps `go.mod` dependency-free.

**Repository interface as a v1/v2 seam.** `data.Repository` is the only interface the generator depends on. Replacing `MarkdownRepository` with a SQL-backed implementation in v2 requires no changes to the algorithm, the API layer, or the CLI.

**Orphan reporting collects all offenders.** The orphan check does not short-circuit on the first unknown component code. All orphans are collected in a single pass and reported together, so data issues can be fixed in one iteration.

**Deterministic identity resolution.** When a customer has multiple entitlement rows for the same version (one per SKU), the `solution_set_id` and `solution_set_name` are taken from the first row in file scan order. This is deterministic as long as `tables.md` is not reordered.

**No third-party dependencies.** `go.mod` has no external requires. Everything is implemented with the Go standard library.

---

## Roadmap

- **v2 — SQL data source:** Replace `MarkdownRepository` with a SQL-backed implementation using the existing `data.Repository` interface. No algorithm changes required.
- **v2 — Typed versions:** Version fields are currently compared as strings. v2 will introduce semantic version parsing.
- **v2 — `customComponents`:** Populate the `customComponents` section (reserved as bare in v1).
- **v2 — Entitlement filtering:** Apply `status` and `expiry_date` filters (deliberately excluded in v1 per PRD §5).
