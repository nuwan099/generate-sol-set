export interface EntitlementVersion {
  version: string;
  date: string;
  changes: string;
  skus: number;
  capabilities: number;
}

export interface Entitlement {
  skuId: string;
  skuName: string;
  solutionSet: string;
  // techComponents and capabilities are now looked up from master data:
  // - Use getComponentsForSKU(skuId, versionNumber) from /data/tables/componentPerSalesPart.ts
  // - Use getCapabilitiesForSKU(skuId, versionNumber) from /data/tables/capabilitiesPerSKU.ts
  status: 'Active' | 'Expired' | 'Pending';
  activatedDate: string;
  expiryDate: string;
  currentVersion: string;
  versionHistory: EntitlementVersion[];
  // Provisioning parameters - values configured for this specific entitlement
  provisioningParameters?: Record<string, any>;
}

export interface Customer {
  id: string;
  name: string;
  industry: string;
  deploymentType?: '1-Cloud' | '2-Remote' | 'Undefined';
  entitlements: Entitlement[];
}

// ====================================================================
// CUSTOMER ENTITLEMENTS DATA
// ====================================================================
// Update this array to add, modify, or remove customer entitlements
// ====================================================================
//
// TECHNICAL COMPONENTS AND CAPABILITIES:
// ---------------------------------------------------------------------
// techComponents and capabilities are NO LONGER stored inline with each entitlement.
// They are looked up from master data files:
//   - Technical Components: /data/tables/componentPerSalesPart.ts 
//   - Capabilities: /data/tables/capabilitiesPerSKU.ts
//
// This ensures:
//   - Single source of truth for SKU definitions
//   - No data duplication across customers
//   - Accurate aggregate counts and reporting
//   - Easier maintenance and updates
// ====================================================================

export const customersData: Customer[] = [
  {
    id: 'CUST-001',
    name: 'Acme Manufacturing Corp',
    industry: 'Manufacturing',
    deploymentType: '2-Remote',
    entitlements: [
      {
        skuId: 'IC10000',
        skuName: 'IFS Cloud Platform',
        solutionSet: 'Manufacturing',
        status: 'Active',
        activatedDate: '2024-01-15',
        expiryDate: '2025-01-15',
        currentVersion: '25R2',
        versionHistory: [
          { version: '25R2', date: '2024-11-01', changes: 'Platform stability improvements', skus: 1, capabilities: 3 },
          { version: '25R1', date: '2024-06-15', changes: 'Enhanced API Gateway', skus: 1, capabilities: 3 },
          { version: '24R2', date: '2024-01-15', changes: 'Initial platform deployment', skus: 1, capabilities: 3 },
        ],
      },
      {
        skuId: 'IC10100',
        skuName: 'IFS Business Reporter',
        solutionSet: 'Manufacturing',
        status: 'Active',
        activatedDate: '2024-01-15',
        expiryDate: '2025-01-15',
        currentVersion: '25R2',
        versionHistory: [
          { version: '25R2', date: '2024-11-01', changes: 'Enhanced reporting capabilities', skus: 1, capabilities: 2 },
        ],
      },
      {
        skuId: 'IC12000',
        skuName: 'General Ledger',
        solutionSet: 'Manufacturing',
        status: 'Active',
        activatedDate: '2024-01-15',
        expiryDate: '2025-01-15',
        currentVersion: '25R2',
        versionHistory: [
          { version: '25R2', date: '2024-11-01', changes: 'Financial module updates', skus: 1, capabilities: 2 },
        ],
      },
    ],
  },
  {
    id: 'CUST-002',
    name: 'Global Services Inc',
    industry: 'Service Industries',
    deploymentType: '1-Cloud',
    entitlements: [
      {
        skuId: 'IC10000',
        skuName: 'IFS Cloud Platform',
        solutionSet: 'Service Industries',
        status: 'Active',
        activatedDate: '2024-02-01',
        expiryDate: '2025-02-01',
        currentVersion: '25R1',
        versionHistory: [
          { version: '25R1', date: '2024-08-15', changes: 'Platform stability improvements', skus: 1, capabilities: 3 },
        ],
      },
      {
        skuId: 'IC12400',
        skuName: 'Enterprise Service Management',
        solutionSet: 'Service Industries',
        status: 'Active',
        activatedDate: '2024-02-01',
        expiryDate: '2025-02-01',
        currentVersion: '25R1',
        versionHistory: [
          { version: '25R1', date: '2024-08-15', changes: 'Service management enhancements', skus: 1, capabilities: 2 },
        ],
      },
    ],
  },
  {
    id: 'CUST-003',
    name: 'TechPro Industries Ltd',
    industry: 'Manufacturing',
    deploymentType: '1-Cloud',
    entitlements: [
      {
        skuId: 'IC10000',
        skuName: 'IFS Cloud Platform',
        solutionSet: 'Manufacturing',
        status: 'Active',
        activatedDate: '2024-05-12',
        expiryDate: '2025-05-12',
        currentVersion: '25R1',
        versionHistory: [
          { version: '25R1', date: '2024-09-20', changes: 'Platform stability improvements', skus: 1, capabilities: 3 },
          { version: '24R2', date: '2024-05-12', changes: 'Initial platform deployment', skus: 1, capabilities: 3 },
        ],
      },
      {
        skuId: 'IC12308',
        skuName: 'Demand Forecasting',
        solutionSet: 'Manufacturing',
        status: 'Active',
        activatedDate: '2024-05-12',
        expiryDate: '2025-05-12',
        currentVersion: '25R1',
        versionHistory: [
          { version: '25R1', date: '2024-09-20', changes: 'AI-powered forecasting enhancements', skus: 1, capabilities: 2 },
        ],
      },
      {
        skuId: 'IC12801',
        skuName: 'Manufacturing Visual Planning',
        solutionSet: 'Manufacturing',
        status: 'Active',
        activatedDate: '2024-05-12',
        expiryDate: '2025-05-12',
        currentVersion: '25R1',
        versionHistory: [
          { version: '25R1', date: '2024-09-20', changes: 'Visual planning enhancements', skus: 1, capabilities: 2 },
        ],
      },
    ],
  },
  {
    id: 'CUST-004',
    name: 'Pacific Energy Corp',
    industry: 'Energy, Utilities & Resources',
    deploymentType: '1-Cloud',
    entitlements: [
      {
        skuId: 'IC10000',
        skuName: 'IFS Cloud Platform',
        solutionSet: 'Energy, Utilities & Resources',
        status: 'Pending',
        activatedDate: '2024-12-15',
        expiryDate: '2025-12-15',
        currentVersion: '25R2',
        versionHistory: [],
      },
      {
        skuId: 'IC12407',
        skuName: 'Field Service Management',
        solutionSet: 'Energy, Utilities & Resources',
        status: 'Pending',
        activatedDate: '2024-12-15',
        expiryDate: '2025-12-15',
        currentVersion: '25R2',
        versionHistory: [],
      },
      {
        skuId: 'IC12912',
        skuName: 'Linear Asset Management',
        solutionSet: 'Energy, Utilities & Resources',
        status: 'Pending',
        activatedDate: '2024-12-15',
        expiryDate: '2025-12-15',
        currentVersion: '25R2',
        versionHistory: [],
      },
      {
        skuId: 'IC-CS1109',
        skuName: 'Azure Region Build Place',
        solutionSet: 'Energy, Utilities & Resources',
        status: 'Pending',
        activatedDate: '2024-12-15',
        expiryDate: '2025-12-15',
        currentVersion: '25R2',
        versionHistory: [],
        provisioningParameters: {
          region: 'East US'
        }
      },
    ],
  },
  {
    id: 'CUST-005',
    name: 'Nordic Construction Group',
    industry: 'Construction & Engineering',
    deploymentType: '2-Remote',
    entitlements: [
      {
        skuId: 'IC10000',
        skuName: 'IFS Cloud Platform',
        solutionSet: 'Construction & Engineering',
        status: 'Pending',
        activatedDate: '2024-12-18',
        expiryDate: '2025-12-18',
        currentVersion: '25R2',
        versionHistory: [],
      },
      {
        skuId: 'IC12502',
        skuName: 'Project Operations',
        solutionSet: 'Construction & Engineering',
        status: 'Pending',
        activatedDate: '2024-12-18',
        expiryDate: '2025-12-18',
        currentVersion: '25R2',
        versionHistory: [],
      },
      {
        skuId: 'IC12504',
        skuName: 'Project Financial Management',
        solutionSet: 'Construction & Engineering',
        status: 'Pending',
        activatedDate: '2024-12-18',
        expiryDate: '2025-12-18',
        currentVersion: '25R2',
        versionHistory: [],
      },
      {
        skuId: 'IC12506',
        skuName: 'Project Procurement',
        solutionSet: 'Construction & Engineering',
        status: 'Pending',
        activatedDate: '2024-12-18',
        expiryDate: '2025-12-18',
        currentVersion: '25R2',
        versionHistory: [],
      },
      {
        skuId: 'IC-CS1109',
        skuName: 'Azure Region Build Place',
        solutionSet: 'Construction & Engineering',
        status: 'Pending',
        activatedDate: '2024-12-18',
        expiryDate: '2025-12-18',
        currentVersion: '25R2',
        versionHistory: [],
        provisioningParameters: {
          region: 'East US'
        }
      },
    ],
  },
];

// Export for backward compatibility
export { customersData as CUSTOMER_ENTITLEMENTS };
export type CustomerEntitlement = Customer;