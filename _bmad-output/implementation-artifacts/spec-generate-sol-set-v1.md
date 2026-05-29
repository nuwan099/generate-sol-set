---
title: 'generate-sol-set v1: Customer Solution Set CLI'
type: 'feature'
created: '2026-05-28'
status: 'done'
context:
  - '{project-root}/_bmad-output/planning-artifacts/prds/prd-generate-sol-set-2026-05-28/prd.md'
  - '{project-root}/_bmad-output/project-context.md'
  - '{project-root}/tables.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The repo contains pre-PRD scaffolding (`Customer`/`CatalogVersion`/`SKUFeature` domain, JSON output, base-SKU recursion) that does not match the finalized PRD or `tables.md`. The current binary cannot run successfully because it references tables (`customers`, `catalog_versions`, `skus`, `sku_features`) that do not exist in `tables.md`.

**Approach:** Replace the old domain model, algorithm, and output with a PRD-faithful implementation: read the three real tables (`customer_entitlement`, `component_per_version`, `component_per_sku`), execute the diagram flow (FR-2 → FR-9), emit deterministic YAML to stdout (FR-10), save to `solutionsets/<customer_id>/solutionset-<version>.yaml` with overwrite prompt (FR-12). Keep the data layer behind a Go interface so v2 can swap markdown for SQL without touching the algorithm (NFR data-source pluggability).

## Boundaries & Constraints

**Always:**
- API signature `GenerateSolutionSet(customerID, version string) (SolutionSet, error)` — stable across v1/v2 (FR-1).
- All three tables read as strings (D-17 / Open Q1).
- `coreComponents` keys emitted alphabetically (FR-10) — same `tables.md` + same inputs ⇒ byte-identical YAML.
- Orphan component (in `customer_component_list` but not `all_components_list`) is a hard error: no file written, error names every offending code with its SKU (FR-8).
- Persistence uses `os` only — no DB, no HTTP, no third-party YAML lib (hand-roll the FR-10 shape).
- Windows-illegal filename chars (`\ / : * ? " < > |`) in `customer_id`/`version` replaced with `_` before path construction.

**Ask First:**
- Adding any CLI flag, config file, or env var (counter-metric SM-C1).
- Adding a third-party dependency to `go.mod`.
- Changing the API signature or the YAML shape.

**Never:**
- Database connectivity, HTTP endpoint, auth/roles (PRD §5).
- Populating `customComponents` (PRD §5; D-8).
- Filtering entitlements by status/expiry/dates (PRD §5; D-9).
- Logging frameworks (stderr-only).
- Cross-platform support (Windows CLI only).
- Timestamps or run IDs in the YAML (Determinism NFR).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|---------------|----------------------------|----------------|
| Happy path | `CUST-001`, `25.2.0` (3 entitlements, all components valid) | YAML on stdout + saved to `solutionsets/CUST-001/solutionset-25.2.0.yaml`. `coreComponents` alphabetised; codes owned by CUST-001's SKUs are `true`, rest `false`. `customComponents:` bare. | N/A |
| Empty `customer_id` | `""`, `25.2.0` | Validation error before any lookup; no file. | stderr, exit ≠ 0 |
| Empty `version` | `CUST-001`, `""` | Validation error. | stderr, exit ≠ 0 |
| Unknown customer | `CUST-999`, `25.2.0` | 404-class error naming `CUST-999`. | stderr, exit ≠ 0 |
| Unknown release | `CUST-001`, `99.0.0` | 404-class error naming `99.0.0`. | stderr, exit ≠ 0 |
| Customer exists, no entitlements at requested version | `CUST-001`, `25.1.0` | 404-class error naming both the customer and the version. No file written. | stderr, exit ≠ 0 (CLI); 404 (HTTP) |
| Orphan component (a `component_per_sku` code missing from `component_per_version` for that release) | any | Halt; error of form `unknown component code(s) for release <version>: <code> (sku <sku_id>), ...`. | stderr, exit ≠ 0, **no file written** |
| File already exists at target | second run, same inputs | Prompt `A solution set already exists at <path>. Replace it? [y/N]:`. `y`/`yes` (case-insensitive) ⇒ overwrite. Anything else ⇒ exit ≠ 0 with cancel message. YAML on stdout preserved either way. | stderr |
| `tables.md` missing required column (e.g. `solution_set_id`) | any | Error naming the missing column. | stderr, exit ≠ 0 |
| Inconsistent `solution_set_id`/`solution_set_name` across one customer's rows | rows disagree | Pick first deterministic (file scan order over `customer_entitlement`). Proceed. | N/A v1 (Open Q4) |

</frozen-after-approval>

## Code Map

- `cmd/solutionset-gen/main.go` -- CLI entry: prompts, prints component list + YAML, saves file.
- `cmd/solutionset-gen-server/main.go` -- HTTP server entry; accepts `--port` and `--tables` flags.
- `internal/models/models.go` -- domain types: `CustomerEntitlement`, `ComponentVersion`, `ComponentPerSKU`, `SolutionSet`.
- `internal/data/repository.go` -- v1/v2 seam interface.
- `internal/data/markdown.go` -- `tables.md` reader for the three real tables; generic parser preserved.
- `internal/data/markdown_test.go` -- parser + lookup tests against real `tables.md`.
- `internal/generator/generator.go` -- FR-2 → FR-9 algorithm; no-entitlements → 404-class error (FR-6).
- `internal/generator/generator_test.go` -- algorithm tests with in-memory fake repo.
- `internal/api/service.go` -- `GenerateSolutionSet` wrapper + hand-rolled YAML formatter (FR-10) + `FormatCustomerComponentList` (FR-11).
- `internal/api/service_test.go` -- YAML golden-string test.
- `internal/server/handler.go` -- HTTP handler for `GET /solutionset`; maps domain errors to HTTP status codes.
- `internal/server/handler_test.go` -- HTTP handler tests with in-memory fake repo.
- `internal/storage/storage.go` -- path build (`.yaml`), overwrite prompt, directory creation, write.
- `internal/storage/storage_test.go` -- path, sanitize, decline-overwrite, create-dirs tests.

## Tasks & Acceptance

**Execution:**

- [x] `internal/models/models.go` -- PRD domain types implemented.
- [x] `internal/data/repository.go` -- interface with `CustomerExists`, `GetCustomerEntitlements`, `GetComponentsForVersion`, `GetComponentsForSKU`.
- [x] `internal/data/markdown.go` -- reads three real tables; missing-column detection; generic parser preserved.
- [x] `internal/data/markdown_test.go` -- real `tables.md` cases + invalid-row temp-dir case.
- [x] `internal/generator/generator.go` -- FR-2 → FR-9 algorithm; no-entitlements → 404-class error; orphan check (FR-8).
- [x] `internal/generator/generator_test.go` -- 10 cases covering all FR-2→FR-9 branches.
- [x] `internal/api/service.go` -- hand-rolled YAML (FR-10) + `FormatCustomerComponentList` (FR-11).
- [x] `internal/api/service_test.go` -- golden-string YAML assertion.
- [x] `internal/server/handler.go` -- `GET /solutionset` handler; domain-error → HTTP status mapping (FR-13).
- [x] `internal/server/handler_test.go` -- 6 handler cases including no-entitlements → 404.
- [x] `internal/storage/storage.go` -- `.yaml` extension; overwrite prompt; directory creation.
- [x] `internal/storage/storage_test.go` -- path, sanitize, decline-overwrite, create-dirs.
- [x] `cmd/solutionset-gen/main.go` -- prompts, component list + YAML to stdout, save with overwrite prompt.
- [x] `cmd/solutionset-gen-server/main.go` -- HTTP server with `--port` / `--tables` flags.
- [x] `solutionsets/CUST-001/solutionset-v2.0.json` -- deleted (was stale).

**Acceptance Criteria:**
- Given valid `(customer_id, version)` matching at least one `customer_entitlement` row, when the CLI runs, then YAML matching FR-10 is printed to stdout AND saved to `solutionsets/<customer_id>/solutionset-<version>.yaml`.
- Given the same inputs and unchanged `tables.md`, when the CLI runs twice, then the saved YAML is byte-identical (Determinism NFR / SM-1).
- Given any orphan component code in the entitled SKUs, when the CLI runs, then no file is written and stderr names every orphan with its SKU (FR-8).
- Given the target file already exists, when the user replies anything other than `y`/`yes` (case-insensitive), then the save is cancelled with exit ≠ 0 and the YAML on stdout is preserved (FR-12).
- Given `customer_id` references no `customer_entitlement` rows, when the CLI runs, then a 404-class error naming the missing customer prints to stderr and exit is non-zero (FR-3).

## Spec Change Log

**2026-05-29 — No-entitlements behavior changed (FR-6)**
- Finding: After implementation, the decision was made that generating an all-false solution set when a customer has no entitlements at the requested version is misleading for a verification tool; an explicit error is more useful.
- Amendment: FR-6 consequence "generation still proceeds with all-false result" replaced by "API returns 404-class error naming customer and version."
- I/O matrix row updated accordingly. Generator test `TestNoEntitlementsAtVersion` updated to assert error.
- HTTP handler `writeGenerationError` updated to map "has no entitlements" to 404 (previously fell through to 500).
- KEEP: orphan detection behaviour (FR-8) and all other error paths unchanged.

**2026-05-29 — Customer component list added to CLI output (FR-11)**
- Finding: Developer wants to see which components the customer is entitled to without parsing the full YAML.
- Amendment: `FormatCustomerComponentList` added to `internal/api/service.go`; CLI now prints the sorted list of enabled component codes (with count) before the YAML. Not persisted to disk.
- KEEP: YAML shape, file save logic, and all other CLI behaviour unchanged.

**2026-05-29 — HTTP server added (FR-13)**
- Finding: `cmd/solutionset-gen-server` and `internal/server` were implemented alongside the CLI, bringing the HTTP surface forward from v2 to v1.
- Amendment: FR-13 added to PRD; `internal/server` and `cmd/solutionset-gen-server` added to Code Map; §5 Non-Goals "HTTP API is v2+" bullet removed from PRD.
- KEEP: CLI binary unchanged; server shares generator and api packages with no logic duplication.

## Design Notes

**Why hand-roll YAML.** FR-10 mandates blank lines between top-level keys and a bare `customComponents:` (no value, not `null`, not `{}`). `gopkg.in/yaml.v3` emits `customComponents: null` and does not preserve blank lines. The shape is trivial; avoiding the dep keeps `go.mod` empty per SM-C1's spirit. Skeleton:

```go
fmt.Fprintf(b, "solutionSetId: %s\nsolutionSetName: %s\n\ncoreComponents:\n", id, name)
for _, code := range sortedCodes {
    fmt.Fprintf(b, "  %s: %t\n", code, all[code])
}
fmt.Fprint(b, "\ncustomComponents:\n")
```

**Orphan detection.** Build the orphan list during the flip loop; do NOT short-circuit on first orphan, so the error names every offender at once. Halt before solution-set-identity resolution and before any file I/O.

**Inconsistent solution-set identity (FR-9 / Open Q4).** "First deterministic value" = first row in scan order over `customer_entitlement` filtered to `customer_id == request.customer_id AND sku_version == request.version`. Scan order = file order in `tables.md` (which `MarkdownRepository` preserves).

**Validation order (matches diagram).** validate inputs → lookup customer (any `customer_entitlement` row referencing `customer_id` proves existence per FR-3) → lookup release in `component_per_version` → build `all_components_list` → build `customer_sku_list` (filter `sku_version == version` per D-7 / FR-6) → build `customer_component_list` (filter `versions == version` per FR-7) → flip + orphan check (FR-8) → resolve solution-set identity (FR-9) → assemble + return.

## Verification

**Commands:**
- `go build ./...` — expected: success.
- `go test ./...` — expected: all packages pass.
- `go run ./cmd/solutionset-gen` then enter `CUST-001` / `25.2.0` — expected: component list printed, then YAML on stdout, file at `solutionsets/CUST-001/solutionset-25.2.0.yaml`.
- `go run ./cmd/solutionset-gen` then `CUST-999` / `25.2.0` — expected: stderr error, exit 1, no file.
- `go run ./cmd/solutionset-gen` then `CUST-001` / `25.1.0` — expected: stderr error (no entitlements for version), exit 1, no file.
- `go run ./cmd/solutionset-gen-server` then `GET /solutionset?customer_id=CUST-001&version=25.2.0` — expected: 200 with `Content-Type: application/yaml`.

**Manual checks:**
- Re-run happy path twice; diff the two saved files — expected: identical.
- Spot-check `coreComponents` for `CUST-001` / `25.2.0`: codes from the IC10000 + IC10100 + IC12000 SKU rows (filtered to versions = 25.2.0) are `true`; everything else from `component_per_version` for 25.2.0 is `false`.
- Verify component list printed to console matches the `true` entries in the saved YAML.
