package data

import (
	"bufio"
	"fmt"
	"os"
	"strings"

	"github.com/solutionset-gen/generate-sol-set/internal/models"
)

var _ Repository = (*MarkdownRepository)(nil)

// MarkdownRepository reads mock data from a tables.md file (§3 "Tables file").
// The file format: each "## <name>" heading begins a table; the first pipe row
// is the header; the second is the separator; subsequent rows are records.
type MarkdownRepository struct {
	tables map[string][]map[string]string
}

func NewMarkdownRepository(path string) (*MarkdownRepository, error) {
	tables, err := parseMarkdownTables(path)
	if err != nil {
		return nil, err
	}
	return &MarkdownRepository{tables: tables}, nil
}

func (r *MarkdownRepository) CustomerExists(customerID string) (bool, error) {
	rows, ok := r.tables["customer_entitlement"]
	if !ok {
		return false, fmt.Errorf("table customer_entitlement not found in tables file")
	}
	for _, row := range rows {
		if row["customer_id"] == customerID {
			return true, nil
		}
	}
	return false, nil
}

func (r *MarkdownRepository) GetCustomerEntitlements(customerID, version string) ([]models.CustomerEntitlement, error) {
	rows, ok := r.tables["customer_entitlement"]
	if !ok {
		return nil, fmt.Errorf("table customer_entitlement not found in tables file")
	}
	if err := requireColumns(rows, "customer_entitlement", "customer_id", "sku_id", "sku_version", "status", "solution_set_id", "solution_set_name"); err != nil {
		return nil, err
	}

	var out []models.CustomerEntitlement
	for _, row := range rows {
		if row["customer_id"] != customerID || row["sku_version"] != version {
			continue
		}
		out = append(out, models.CustomerEntitlement{
			CustomerID:      row["customer_id"],
			SkuID:           row["sku_id"],
			SkuVersion:      row["sku_version"],
			Status:          row["status"],
			SolutionSetID:   row["solution_set_id"],
			SolutionSetName: row["solution_set_name"],
		})
	}
	return out, nil
}

func (r *MarkdownRepository) GetComponentsForVersion(version string) ([]models.ComponentVersion, error) {
	rows, ok := r.tables["component_per_version"]
	if !ok {
		return nil, fmt.Errorf("table component_per_version not found in tables file")
	}

	var out []models.ComponentVersion
	for _, row := range rows {
		if row["version"] != version {
			continue
		}
		out = append(out, models.ComponentVersion{
			Version: row["version"],
			Code:    row["code"],
		})
	}
	return out, nil
}

func (r *MarkdownRepository) GetComponentsForSKU(skuID, version string) ([]models.ComponentPerSKU, error) {
	rows, ok := r.tables["component_per_sku"]
	if !ok {
		return nil, fmt.Errorf("table component_per_sku not found in tables file")
	}

	var out []models.ComponentPerSKU
	for _, row := range rows {
		if row["sku_number"] != skuID || row["versions"] != version {
			continue
		}
		out = append(out, models.ComponentPerSKU{
			SkuNumber: row["sku_number"],
			Code:      row["code"],
			Versions:  row["versions"],
		})
	}
	return out, nil
}

// requireColumns checks that every listed column exists in the first data row
// of the table. Prevents silent empty-string reads for missing columns (FR-9
// last bullet).
func requireColumns(rows []map[string]string, tableName string, cols ...string) error {
	if len(rows) == 0 {
		return nil
	}
	for _, col := range cols {
		if _, ok := rows[0][col]; !ok {
			return fmt.Errorf("column %q missing from %s table", col, tableName)
		}
	}
	return nil
}

// --- generic markdown table parser (unchanged) ---

func parseMarkdownTables(path string) (map[string][]map[string]string, error) {
	file, err := os.Open(path)
	if err != nil {
		return nil, fmt.Errorf("open tables file: %w", err)
	}
	defer file.Close()

	tables := make(map[string][]map[string]string)
	scanner := bufio.NewScanner(file)
	scanner.Buffer(make([]byte, 1024*1024), 1024*1024)

	var currentTable string
	var headers []string

	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())

		if strings.HasPrefix(line, "## ") {
			currentTable = strings.TrimSpace(strings.TrimPrefix(line, "## "))
			headers = nil
			continue
		}

		if currentTable == "" || line == "" || !strings.HasPrefix(line, "|") {
			continue
		}

		cells := splitMarkdownRow(line)
		if len(cells) == 0 {
			continue
		}

		if isSeparatorRow(cells) {
			continue
		}

		if headers == nil {
			headers = cells
			continue
		}

		if len(cells) != len(headers) {
			return nil, fmt.Errorf("table %s row has %d columns, expected %d", currentTable, len(cells), len(headers))
		}

		row := make(map[string]string, len(headers))
		for i, header := range headers {
			row[header] = cells[i]
		}
		tables[currentTable] = append(tables[currentTable], row)
	}

	if err := scanner.Err(); err != nil {
		return nil, fmt.Errorf("read tables file: %w", err)
	}

	return tables, nil
}

func splitMarkdownRow(line string) []string {
	line = strings.TrimSpace(line)
	line = strings.TrimPrefix(line, "|")
	line = strings.TrimSuffix(line, "|")

	parts := strings.Split(line, "|")
	cells := make([]string, 0, len(parts))
	for _, part := range parts {
		cells = append(cells, strings.TrimSpace(part))
	}
	return cells
}

func isSeparatorRow(cells []string) bool {
	if len(cells) == 0 {
		return false
	}
	for _, cell := range cells {
		cell = strings.ReplaceAll(cell, ":", "")
		cell = strings.ReplaceAll(cell, "-", "")
		if cell != "" {
			return false
		}
	}
	return true
}
