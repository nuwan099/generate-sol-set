---
title: generate-sol-set
status: final
created: 2026-05-28
updated: 2026-05-29
---

# PRD: generate-sol-set

## 0. Document Purpose

This PRD is for the developer (Prprlk) building the first version of a Windows command-line tool that produces Customer Solution Set files. It defines the API surface, the business logic captured in the source Figma flow, the mock-data substitute used before database connectivity is added, the file-storage rules, and the boundaries of v1.

It is structured as a Glossary-anchored vocabulary with one grouped feature, FRs nested inline, assumptions tagged inline and indexed in §9. The canonical source for the business logic is the FigJam diagram [Generating the Customer Solution Set](https://www.figma.com/board/7LvP0ZZITfv7Kd7OmXAjJa/Entitlement-Studio---SKU-Management?node-id=13560-1271). Where this PRD and the diagram disagree, the diagram wins; this PRD only extends it (CLI wrapper, HTTP server, file storage, overwrite prompt, mock data).

## 1. Vision

`generate-sol-set` is a Go module that turns a `(customer_id, version)` pair into a deterministic Customer Solution Set YAML document describing which platform Components a customer is entitled to in a given Release. It encapsulates the Solution Set generation algorithm defined in the Entitlement Studio diagram so the same logic is exposed through two surfaces — a console-prompted CLI binary and a lightweight HTTP server — without duplicating the core.

In v1 it runs entirely on a developer workstation: reads mock tables from a local markdown file, drives the algorithm via a console-prompted CLI or HTTP GET, prints or returns the generated YAML, and persists it under a per-customer directory on disk (CLI only). The business logic, data contracts, and output shape are intentionally identical to what the production API will need, so the v1 implementation is the contract from which the production version is grown — not a throwaway prototype.

## 2. Target User

### 2.1 Jobs To Be Done

- **As the developer (me)**, I want to validate the Solution Set generation algorithm against mock data before I have to wire up a real database, so I can prove the logic and the output shape match the Figma flow.
- **As the developer (me)**, I want a single command I can run repeatedly with different `(customer_id, version)` inputs, so I can spot-check edge cases (unknown customer, unknown release, no entitlements for that version) by hand.
- **As the developer (me)**, I want to see the list of components the customer is entitled to printed to the console alongside the full YAML, so I can quickly verify entitlement coverage without parsing the YAML manually.
- **As the developer (me)**, I want generated Solution Sets persisted on disk per customer, so I can diff outputs across runs and across versions.
- **As future-me (v2)**, I want the API function `generate_solution_set(customer_id, version)` to have a stable signature and return value, so swapping the markdown repository for a database repository is the only change needed.

### 2.2 Non-Users (v1)

- End customers, SKU administrators, support staff — none of them touch v1. Role-based access (called out on the Figma board) is explicitly deferred to a later phase.
- Anyone running this on macOS or Linux — v1 targets Windows command line per project context.

### 2.3 Key User Journeys

- **UJ-1. The developer generates a Solution Set for a known customer via CLI.** The developer runs `generate-sol-set` from the project root. The CLI prompts for `customer_id` then `version`. The developer enters `CUST-001` and `25.2.0`. The tool runs the diagram flow against `tables.md`, prints the customer's entitled component list to the console, prints the generated YAML, and saves it to `solutionsets/CUST-001/solutionset-25.2.0.yaml`. **Edge case:** if `solutionset-25.2.0.yaml` already exists for that customer, the CLI asks before overwriting.

- **UJ-2. The developer generates a Solution Set via HTTP.** The developer starts `solutionset-gen-server` and issues `GET /solutionset?customer_id=CUST-001&version=25.2.0`. The server returns the YAML as an `application/yaml` attachment. No file is written to disk.

## 3. Glossary

*Downstream artifacts (code, tests, future API spec) must use these terms exactly.*

- **Customer** — A tenant identified by `customer_id`. One Customer has zero or more Customer Entitlements.
- **Release** — A platform version string supplied as the `version` input to the API (e.g. `25.2.0`). Indexes Components in `component_per_version`.
- **Component** — A named platform module (e.g. `accrul`, `appsrv`). Components belong to Releases (`component_per_version`) and to SKUs (`component_per_sku`).
- **SKU** — A purchasable bundle that unlocks a set of Components. Identified by `sku_number`. One SKU contains zero or more Components per Release.
- **Customer Entitlement** — A record in `customer_entitlement` linking one Customer to one SKU at one `sku_version`. Carries `solution_set_id` and `solution_set_name` (new columns added per D-6).
- **Solution Set** — The generated document describing, for one `(Customer, Release)` pair, which Components are enabled (`true`) vs not (`false`). Identified by `solutionSetId`, labelled `solutionSetName`. Materialized as `solutionset-<version>.yaml` under the customer's directory (see FR-12).
- **all_components_list** — In-memory map `componentCode → bool`, seeded from `component_per_version` for the requested Release, all values initially `false`. The Solution Set's `coreComponents` section is rendered from this map.
- **customer_sku_list** — In-memory collection of `sku_id`s from `customer_entitlement` rows for the requested Customer, filtered to `sku_version == request.version`.
- **customer_component_list** — In-memory collection of Component codes belonging to the SKUs in `customer_sku_list`, fetched from `component_per_sku` filtered by `sku_number` and `versions == request.version`.
- **Tables file** — `tables.md` at the project root. Mock-data substitute for the real database in v1. Contains one markdown table per database table named in this Glossary.

## 4. Features

### 4.1 Customer Solution Set Generation

**Description:** The single feature of v1. Given `(customer_id, version)`, validate the inputs, look up the Customer and Release, build `all_components_list` from `component_per_version`, build `customer_sku_list` from `customer_entitlement`, build `customer_component_list` from `component_per_sku`, flip every match in `all_components_list` to `true`, read `solutionSetId` and `solutionSetName` from the Customer Entitlement record, assemble the YAML document, print/return it, save it (CLI only). The algorithm mirrors the diagram step-for-step. Realizes UJ-1 and UJ-2.

**Functional Requirements:**

#### FR-1: API surface

`generate_solution_set(customer_id, version)` is the application API. It takes two string parameters and returns a Solution Set value plus an error. Realizes UJ-1 and UJ-2.

**Consequences (testable):**
- The function signature is stable across v1 and v2; only the underlying data source changes.
- `customer_id` and `version` are both required; either being empty returns a validation error before any data lookup.
- The function is pure with respect to its inputs and the data source — same inputs against the same `tables.md` always produce a byte-identical Solution Set.

#### FR-2: Request validation (diagram step "valid request?")

The API validates the request shape before any lookup. Realizes UJ-1 and UJ-2.

**Consequences (testable):**
- Empty `customer_id` returns a `400-class` validation error with a message identifying the missing field.
- Empty `version` returns a `400-class` validation error.
- Validation errors are surfaced to the CLI as non-zero exit status with the error printed to stderr; to the HTTP caller as a 400 response.

#### FR-3: Customer lookup (diagram step "Lookup customer" + "Customer Exists?")

Look up the Customer in `customer_entitlement` (any row referencing the `customer_id` proves existence in v1; no separate `customer` table is required by the diagram).

**Consequences (testable):**
- If no row in `customer_entitlement` matches `customer_id`, the API returns a `404-class` error.
- The error message names the missing `customer_id` so the CLI can echo it and the HTTP handler can return 404.

#### FR-4: Release lookup (diagram step "Lookup Release" + "Release Exists?")

Look up the Release in `component_per_version`.

**Consequences (testable):**
- If no row in `component_per_version` has `version == request.version`, the API returns a `404-class` error.
- The error message names the missing `version`.

#### FR-5: Build all_components_list

Fetch every row in `component_per_version` matching `version == request.version`. Construct an in-memory map keyed by `code`, every value initialized to `false`.

**Consequences (testable):**
- The map contains exactly one entry per distinct `code` in `component_per_version` for that Release.
- All values start at `false`. No component is implicitly `true`.

#### FR-6: Build customer_sku_list (with version filter, per D-7)

Fetch SKU IDs from `customer_entitlement` where `customer_id == request.customer_id` AND `sku_version == request.version`. Collect them into `customer_sku_list`.

**Consequences (testable):**
- SKUs entitled to the customer for OTHER versions do not appear in `customer_sku_list`.
- If `customer_sku_list` is empty after filtering (customer exists but has no entitlements at the requested version), the API returns a `404-class` error naming both the customer and the version. Generation does not proceed and no file is written.

#### FR-7: Build customer_component_list (per D-10)

For each `sku_id` in `customer_sku_list`, fetch rows from `component_per_sku` where `sku_number == sku_id` AND `versions == request.version`. Collect every component `code` into `customer_component_list` (duplicates allowed; the dedup happens at the flip step).

**Consequences (testable):**
- A SKU with no matching `component_per_sku` rows contributes nothing.
- Each contributing component is recorded with its `code` exactly as stored.

#### FR-8: Flip matching components to true (diagram loop)

For each `code` in `customer_component_list`, if `code` is a key in `all_components_list`, set its value to `true`. If the code is not a key (component belongs to a SKU but not to the Release), this is treated as a data integrity error: generation halts and the API returns a clear error naming every orphaned code and the SKU it came from. The Solution Set file is **not** written when this error occurs.

**Consequences (testable):**
- A component present in `customer_component_list` AND `all_components_list` ends up `true`.
- A component in `all_components_list` but not in `customer_component_list` stays `false`.
- A component in `customer_component_list` but not in `all_components_list` causes the API to return an error of the form `unknown component code(s) for release <version>: <code> (sku <sku_id>), ...`; the CLI prints the error to stderr and exits non-zero; the HTTP server returns 422.

#### FR-9: Solution Set header (per D-6)

Read `solution_set_id` and `solution_set_name` from any one of the Customer's matching `customer_entitlement` rows (they are expected to be consistent across rows for the same customer in v1; if they differ, take the first deterministic one and surface the inconsistency in §8).

**Consequences (testable):**
- The output's top-level `solutionSetId` matches the read `solution_set_id`.
- The output's top-level `solutionSetName` matches the read `solution_set_name`.
- If the column is missing from `tables.md`, the CLI returns a clear error naming the missing column.

#### FR-10: YAML output shape (per D-8, matches diagram example)

Serialize the Solution Set as YAML in this exact shape:

```yaml
solutionSetId: <solution_set_id>
solutionSetName: <solution_set_name>

coreComponents:
  <component_code>: <true|false>
  <component_code>: <true|false>
  ...

customComponents:
```

**Consequences (testable):**
- `coreComponents` entries are emitted in a stable order (alphabetical by `code`) so diffs across runs are meaningful.
- `customComponents:` is always emitted as a key with no children in v1.
- The file extension is `.yaml`.

#### FR-11: CLI invocation

The CLI takes input from the console (no command-line flags in v1) and writes output to the console and to disk.

**Consequences (testable):**
- Running the binary with no arguments prompts: `Enter customer_id:` then `Enter version:`.
- After generation, the entitled component list (codes with `true` in `coreComponents`, sorted alphabetically, prefixed with a count) is printed to stdout before the YAML, to support quick visual verification.
- After the component list, the full YAML is printed to stdout.
- Validation, lookup, or I/O errors print to stderr and exit non-zero.

#### FR-12: File storage and overwrite prompt

Save the generated YAML to `<project-root>/solutionsets/<customer_id>/solutionset-<version>.yaml`. (This overrides the diagram's literal `solutionset.yaml` to avoid silent overwrites across different versions for the same customer.)

**Consequences (testable):**
- If `<project-root>/solutionsets/` does not exist, it is created.
- If `<project-root>/solutionsets/<customer_id>/` does not exist, it is created.
- The filename embeds `<version>` after a single hyphen — e.g., `solutionset-25.2.0.yaml`. Characters illegal on the Windows file system (`\ / : * ? " < > |`) in `customer_id` or `version` are replaced with `_` before path construction.
- If a file already exists at the target path, the CLI prompts `A solution set already exists at <path>. Replace it? [y/N]:` and only overwrites on `y` / `yes` (case-insensitive). Any other answer cancels the save and exits non-zero with a clear message; the printed YAML on stdout is preserved.

#### FR-13: HTTP server

A second binary (`solutionset-gen-server`) exposes the same generation logic over HTTP. It shares the generator and API packages with the CLI binary — no logic duplication.

**Consequences (testable):**
- `GET /solutionset?customer_id=<id>&version=<ver>` returns 200 with `Content-Type: application/yaml` and a `Content-Disposition: attachment; filename="solutionset-<version>.yaml"` header on success.
- Missing or empty `customer_id` or `version` query parameters return 400.
- Unknown customer or release, or no entitlements at the requested version, returns 404.
- Orphan component error returns 422.
- Any other unexpected failure returns 500.
- The server does not write files to disk; persistence is CLI-only.
- Server startup accepts `--port` (default 8080) and `--tables` (default `<cwd>/tables.md`) flags.

**Feature-specific NFRs:**
- **Data source pluggability.** The data-access layer is hidden behind a Go interface so the v1 markdown reader can be swapped for a SQL repository in v2 without touching the algorithm or either binary. `[ASSUMPTION: this is an architecture concern but it is load-bearing for the "v1 is the contract for v2" promise in §1.]`
- **Determinism.** Two runs against the same `tables.md` with the same inputs produce byte-identical YAML. No timestamps, run IDs, or other run-varying metadata are included in v1.

## 5. Non-Goals (Explicit)

- **Database connectivity.** v1 reads `tables.md` only. SQL/NoSQL connectors are v2+.
- **Authentication and roles.** The Figma sticky notes about SKU admin / Internal Unified support / Customer Admin roles are out of scope for v1.
- **`customComponents` population.** The section is emitted empty (per D-8). Sourcing custom components is a separate future feature.
- **Status / expiry filtering of entitlements** (per D-9). All matching entitlements count in v1; date- and status-based filtering is v2+.
- **Cross-platform support.** Windows command line only.
- **Concurrent invocations.** v1 assumes single-user, single-invocation; no file-locking on `solutionsets/`.

## 6. MVP Scope

### 6.1 In Scope

- Go module with `generate_solution_set(customer_id, version)` API (FR-1).
- Markdown table reader for `tables.md` (Tables file Glossary entry).
- Full algorithm implementing FR-2 through FR-10.
- CLI binary (`solutionset-gen`) implementing FR-11 and FR-12.
- HTTP server binary (`solutionset-gen-server`) implementing FR-13.
- Unit tests for the algorithm against a fixture `tables.md`.

### 6.2 Out of Scope for MVP

- Database repository implementation. *Deferred to v2 — pluggable interface lands in v1 so v2 is additive.*
- Role-based access. *Deferred — flagged in §8.*
- `customComponents` content. *Deferred — section emitted empty.*
- Logging framework. *v1 uses stderr for errors and stdout for output; structured logging is v2+.*
- `[NOTE FOR PM]` The diagram includes "Log error" steps before returning 4xx. v1 satisfies these by writing the error to stderr / returning an HTTP error body; if downstream observability becomes a requirement, we'll add structured logs in v2.

## 7. Success Metrics

**Primary**
- **SM-1**: Across a smoke-test fixture of at least 3 customers × 2 releases, the v1 CLI produces the YAML the developer hand-derives from the same `tables.md` in 100% of cases. Validates FR-2 through FR-10.

**Secondary**
- **SM-2**: Adding a SQL repository in v2 requires zero changes to the generator package and zero changes to the API signature. Validates the §1 promise and the pluggability NFR under §4.1.

**Counter-metrics (do not optimize)**
- **SM-C1**: Number of CLI flags or config files. Keep at zero for the CLI binary in v1; adding flags before v2 is a sign of scope creep on a deliberately minimal surface. (The HTTP server binary may accept `--port` and `--tables` as startup flags only.)

## 8. Open Questions

1. **Schema mismatch on Release / version typing.** `component_per_sku.versions` is `int` on the board, while `component_per_version.version` and `customer_entitlement.sku_version` are `varchar`. v1 will treat all three as strings when reading from `tables.md`; before v2 wires to a real DB, the canonical type must be agreed.
2. **Solution Set identity per customer.** D-6 puts `solution_set_id` / `solution_set_name` on `customer_entitlement`. If a single customer can have multiple distinct solution sets in future (e.g., one per business unit), this denormalization will need to be revisited.
3. **Role-based access.** Out of scope for v1, but the Figma sticky lists three roles (SKU admin, Internal Unified support, Customer Admin) — owner and timeline TBD.
4. **Inconsistent `solution_set_id` / `solution_set_name` across rows for one customer.** FR-9 picks the first deterministic value and parks the inconsistency here. v2 needs an explicit rule (or a constraint at the DB layer).

## 9. Assumptions Index

*Every `[ASSUMPTION]` from this PRD, surfaced for explicit confirmation:*

- §4.1 NFR — Data-source pluggability is treated as load-bearing for v1 even though pluggability is technically an architecture concern, because the §1 promise that "v1 is the contract for v2" relies on it.
