/**
 * Component Per Sales Part (Version Tracking)
 * 
 * This file defines the component assignments per SKU version.
 * Each record represents which components are required for a specific SKU at a specific version.
 * 
 * Data Architecture Benefits:
 * - Version-specific component tracking
 * - Links to skuPerSolutionSet via skuNumber + versionNumber
 * - Easy to query which components are needed for a SKU version
 * - Historical tracking of component changes across versions
 * - Better alignment with solution set versioning
 * 
 * Created: 2024-01-09
 * Source: Derived from skuComponentMappings.ts with version tracking added
 */

export interface ComponentPerSalesPart {
  /** The SKU identifier */
  skuNumber: string;
  
  /** The technical component code */
  component: string;
  
  /** Version number for this SKU-component mapping */
  versionNumber: string;
  
  /** Optional metadata about when this component was added */
  addedDate?: string;
  
  /** Optional notes about this component requirement */
  notes?: string;
}

/**
 * All Component-to-SKU Mappings with Version Tracking
 * Expanded from skuComponentMappings.ts to include version tracking
 * Version set to 25.2.0 for all current mappings
 */
export const COMPONENT_PER_SALES_PART: ComponentPerSalesPart[] = [
  // Version 25.2.0 data
  // Core Platform - IC10000
  { skuNumber: 'IC10000', component: 'ACCRUL', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'APPSRV', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'BIAXSV', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'BIBASE', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'BISERV', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'ENTERP', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDADM', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDBAS', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDCOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDDEV', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDDSS', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDML', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDMOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDRRE', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDSCH', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDSCM', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'FNDWF', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'GENRES', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'IOTCTR', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'ISTOOL', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'NTFYME', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'PRIFS', versionNumber: '25.2.0' },
  { skuNumber: 'IC10000', component: 'UCFONT', versionNumber: '25.2.0' },
  // Analytics - IC10100
  { skuNumber: 'IC10100', component: 'BACLI', versionNumber: '25.2.0' },
  { skuNumber: 'IC10100', component: 'BISERV', versionNumber: '25.2.0' },
  { skuNumber: 'IC10100', component: 'BRBASE', versionNumber: '25.2.0' },
  // IC10126
  { skuNumber: 'IC10126', component: 'PBIES', versionNumber: '25.2.0' },
  // IC10127
  { skuNumber: 'IC10127', component: 'TMCAPL', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMEAM', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMEMPA', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMINV', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TABMDL', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TABMFW', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMCRM', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMGC', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMGL', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMINMA', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMPROC', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMPROJ', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMPRPE', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMSALE', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TABMTM', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMCONF', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMCOBN', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'BISERV', versionNumber: '25.2.0' },
  { skuNumber: 'IC10127', component: 'TMRR', versionNumber: '25.2.0' },
  // IC10128
  { skuNumber: 'IC10128', component: 'AMFW', versionNumber: '25.2.0' },
  { skuNumber: 'IC10128', component: 'TMCONF', versionNumber: '25.2.0' },
  { skuNumber: 'IC10128', component: 'TABMTM', versionNumber: '25.2.0' },
  { skuNumber: 'IC10128', component: 'DTSRC', versionNumber: '25.2.0' },
  // IC10129
  { skuNumber: 'IC10129', component: 'FNDBAS', versionNumber: '25.2.0' },
  { skuNumber: 'IC10129', component: 'FNDADM', versionNumber: '25.2.0' },
  { skuNumber: 'IC10129', component: 'FNDTPI', versionNumber: '25.2.0' },
  // Integration - IC10201
  { skuNumber: 'IC10201', component: 'FNDRPL', versionNumber: '25.2.0' },
  // IC10206
  { skuNumber: 'IC10206', component: 'DATMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC10206', component: 'FNDCAT', versionNumber: '25.2.0' },
  { skuNumber: 'IC10206', component: 'FNDMIG', versionNumber: '25.2.0' },
  // Finance - IC12000
  { skuNumber: 'IC12000', component: 'EREP', versionNumber: '25.2.0' },
  { skuNumber: 'IC12000', component: 'GENLED', versionNumber: '25.2.0' },
  { skuNumber: 'IC12000', component: 'INTLED', versionNumber: '25.2.0' },
  { skuNumber: 'IC12000', component: 'INVOIC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12000', component: 'PERCOS', versionNumber: '25.2.0' },
  { skuNumber: 'IC12000', component: 'TAXLED', versionNumber: '25.2.0' },
  // IC12001
  { skuNumber: 'IC12001', component: 'INVOIC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12001', component: 'JINSUI', versionNumber: '25.2.0' },
  { skuNumber: 'IC12001', component: 'PAYLED', versionNumber: '25.2.0' },
  // IC12002
  { skuNumber: 'IC12002', component: 'DOCMAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC12002', component: 'INVOIC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12002', component: 'JINSUI', versionNumber: '25.2.0' },
  { skuNumber: 'IC12002', component: 'PAYLED', versionNumber: '25.2.0' },
  { skuNumber: 'IC12002', component: 'SINWOF', versionNumber: '25.2.0' },
  // IC12003
  { skuNumber: 'IC12003', component: 'FIXASS', versionNumber: '25.2.0' },
  // IC12004
  { skuNumber: 'IC12004', component: 'BUSPLN', versionNumber: '25.2.0' },
  // IC12005
  { skuNumber: 'IC12005', component: 'GROCON', versionNumber: '25.2.0' },
  // IC12006
  { skuNumber: 'IC12006', component: 'CSHPLN', versionNumber: '25.2.0' },
  // Human Resources - IC12200
  { skuNumber: 'IC12200', component: 'OSHA', versionNumber: '25.2.0' },
  // IC12201
  { skuNumber: 'IC12201', component: 'EMPSRV', versionNumber: '25.2.0' },
  { skuNumber: 'IC12201', component: 'MATCCO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12201', component: 'NAINFE', versionNumber: '25.2.0' },
  { skuNumber: 'IC12201', component: 'PERSON', versionNumber: '25.2.0' },
  { skuNumber: 'IC12201', component: 'STRACO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12201', component: 'WRKSCH', versionNumber: '25.2.0' },
  // IC12202
  { skuNumber: 'IC12202', component: 'CAREER', versionNumber: '25.2.0' },
  { skuNumber: 'IC12202', component: 'TRNADM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12202', component: 'TRNDEV', versionNumber: '25.2.0' },
  // IC12203
  { skuNumber: 'IC12203', component: 'RCRUIT', versionNumber: '25.2.0' },
  // IC12204
  { skuNumber: 'IC12204', component: 'EMPPAY', versionNumber: '25.2.0' },
  { skuNumber: 'IC12204', component: 'TRVALL', versionNumber: '25.2.0' },
  { skuNumber: 'IC12204', component: 'TRVEXP', versionNumber: '25.2.0' },
  // IC12205
  { skuNumber: 'IC12205', component: 'TIMCLO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12205', component: 'TIMMAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC12205', component: 'TIMREP', versionNumber: '25.2.0' },
  // IC12207
  { skuNumber: 'IC12207', component: 'COMPBE', versionNumber: '25.2.0' },
  // Supply Chain - IC12301
  { skuNumber: 'IC12301', component: 'INVPLA', versionNumber: '25.2.0' },
  // IC12302
  { skuNumber: 'IC12302', component: 'SUPSCH', versionNumber: '25.2.0' },
  // IC12303
  { skuNumber: 'IC12303', component: 'DISCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12303', component: 'INVOIC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12303', component: 'ORDER', versionNumber: '25.2.0' },
  // IC12304
  { skuNumber: 'IC12304', component: 'CUSSCH', versionNumber: '25.2.0' },
  // IC12305
  { skuNumber: 'IC12305', component: 'DISORD', versionNumber: '25.2.0' },
  // IC12306
  { skuNumber: 'IC12306', component: 'RENTAL', versionNumber: '25.2.0' },
  // IC12307
  { skuNumber: 'IC12307', component: 'EXPCTR', versionNumber: '25.2.0' },
  // IC12308
  { skuNumber: 'IC12308', component: 'DEMAND', versionNumber: '25.2.0' },
  // IC12312
  { skuNumber: 'IC12312', component: 'DISCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12312', component: 'INVENT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12312', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12312', component: 'PARTCA', versionNumber: '25.2.0' },
  { skuNumber: 'IC12312', component: 'RCEIPT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12312', component: 'SHIPOD', versionNumber: '25.2.0' },
  { skuNumber: 'IC12312', component: 'SHPMNT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12312', component: 'WADACO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12312', component: 'RSVPCK', versionNumber: '25.2.0' },
  // IC12313
  { skuNumber: 'IC12313', component: 'TSPTAI', versionNumber: '25.2.0' },
  // Service Management - IC12400
  { skuNumber: 'IC12400', component: 'PCMSCI', versionNumber: '25.2.0' },
  { skuNumber: 'IC12400', component: 'SERCAT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12400', component: 'SRVCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC12400', component: 'SRVQUO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12400', component: 'METINV', versionNumber: '25.2.0' },
  { skuNumber: 'IC12400', component: 'GENUAC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12400', component: 'SRVBAS', versionNumber: '25.2.0' },
  // IC12401
  { skuNumber: 'IC12401', component: 'CALLC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12401', component: 'ESCHND', versionNumber: '25.2.0' },
  { skuNumber: 'IC12401', component: 'SUPKEY', versionNumber: '25.2.0' },
  // IC12403
  { skuNumber: 'IC12403', component: 'APPPAY', versionNumber: '25.2.0' },
  { skuNumber: 'IC12403', component: 'CONMGT', versionNumber: '25.2.0' },
  // IC12404
  { skuNumber: 'IC12404', component: 'SUBCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC12404', component: 'SUBVAL', versionNumber: '25.2.0' },
  // IC12405
  { skuNumber: 'IC12405', component: 'CHANGE', versionNumber: '25.2.0' },
  // IC12406
  { skuNumber: 'IC12406', component: 'MWO', versionNumber: '25.2.0' },
  // IC12408
  { skuNumber: 'IC12408', component: 'RECSRV', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'REQMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'REQQUO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'SERCAT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'SRVMOD', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'SRVOBJ', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'EVELOG', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'SKLMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'GENUAC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'SRVBAS', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'WRKCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'SRVAI', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'KBMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'SRVCOT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'SRVCMP', versionNumber: '25.2.0' },
  { skuNumber: 'IC12408', component: 'WRKTSK', versionNumber: '25.2.0' },
  // IC12409
  { skuNumber: 'IC12409', component: 'SVCSCH', versionNumber: '25.2.0' },
  // IC12411
  { skuNumber: 'IC12411', component: 'SRVTRN', versionNumber: '25.2.0' },
  { skuNumber: 'IC12411', component: 'WRKAGR', versionNumber: '25.2.0' },
  // IC12412
  { skuNumber: 'IC12412', component: 'DRBASE', versionNumber: '25.2.0' },
  // Procurement - IC12505
  { skuNumber: 'IC12505', component: 'ESSPRO', versionNumber: '25.2.0' },
  // IC12506
  { skuNumber: 'IC12506', component: 'DISCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12506', component: 'PURCH', versionNumber: '25.2.0' },
  // IC12507
  { skuNumber: 'IC12507', component: 'INVOIC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12507', component: 'RMCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12507', component: 'SRM', versionNumber: '25.2.0' },
  // Project Management - IC12600
  { skuNumber: 'IC12600', component: 'INDEMN', versionNumber: '25.2.0' },
  // IC12601
  { skuNumber: 'IC12601', component: 'CPMSCH', versionNumber: '25.2.0' },
  { skuNumber: 'IC12601', component: 'PROJ', versionNumber: '25.2.0' },
  // IC12602
  { skuNumber: 'IC12602', component: 'PROJBF', versionNumber: '25.2.0' },
  // IC12603
  { skuNumber: 'IC12603', component: 'INVOIC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12603', component: 'PRJREP', versionNumber: '25.2.0' },
  // IC12604
  { skuNumber: 'IC12604', component: 'JOBRM', versionNumber: '25.2.0' },
  // IC12605
  { skuNumber: 'IC12605', component: 'PROOPG', versionNumber: '25.2.0' },
  // IC12606
  { skuNumber: 'IC12606', component: 'PRJDEL', versionNumber: '25.2.0' },
  // IC12607
  { skuNumber: 'IC12607', component: 'PMRP', versionNumber: '25.2.0' },
  // IC12608
  { skuNumber: 'IC12608', component: 'RISK', versionNumber: '25.2.0' },
  // IC12609
  { skuNumber: 'IC12609', component: 'PARTCA', versionNumber: '25.2.0' },
  { skuNumber: 'IC12609', component: 'PDMCON', versionNumber: '25.2.0' },
  // IC12610
  { skuNumber: 'IC12610', component: 'SCHWRK', versionNumber: '25.2.0' },
  // IC12611
  { skuNumber: 'IC12611', component: 'PRJMSP', versionNumber: '25.2.0' },
  // CRM - IC12700
  { skuNumber: 'IC12700', component: 'CRM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12700', component: 'RMCOM', versionNumber: '25.2.0' },
  // IC12701
  { skuNumber: 'IC12701', component: 'RMPANL', versionNumber: '25.2.0' },
  // Manufacturing - IC12801
  { skuNumber: 'IC12801', component: 'MFGVIZ', versionNumber: '25.2.0' },
  // IC12802
  { skuNumber: 'IC12802', component: 'DOP', versionNumber: '25.2.0' },
  // IC12805
  { skuNumber: 'IC12805', component: 'COST', versionNumber: '25.2.0' },
  // IC12806
  { skuNumber: 'IC12806', component: 'ECOMAN', versionNumber: '25.2.0' },
  // IC12807
  { skuNumber: 'IC12807', component: 'CBS', versionNumber: '25.2.0' },
  { skuNumber: 'IC12807', component: 'CBSINT', versionNumber: '25.2.0' },
  // IC12808
  { skuNumber: 'IC12808', component: 'CRP', versionNumber: '25.2.0' },
  { skuNumber: 'IC12808', component: 'MASSCH', versionNumber: '25.2.0' },
  { skuNumber: 'IC12808', component: 'MRP', versionNumber: '25.2.0' },
  { skuNumber: 'IC12808', component: 'RRP', versionNumber: '25.2.0' },
  // IC12810
  { skuNumber: 'IC12810', component: 'ESTMAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC12810', component: 'ESTPRD', versionNumber: '25.2.0' },
  // IC12812
  { skuNumber: 'IC12812', component: 'QUAMAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC12812', component: 'TOOLMF', versionNumber: '25.2.0' },
  { skuNumber: 'IC12812', component: 'TOOLEQ', versionNumber: '25.2.0' },
  // IC12813
  { skuNumber: 'IC12813', component: 'CHMGMT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12813', component: 'FMEA', versionNumber: '25.2.0' },
  { skuNumber: 'IC12813', component: 'QUAAUD', versionNumber: '25.2.0' },
  { skuNumber: 'IC12813', component: 'QUANCR', versionNumber: '25.2.0' },
  // IC12814
  { skuNumber: 'IC12814', component: 'DEFORD', versionNumber: '25.2.0' },
  // IC12815
  { skuNumber: 'IC12815', component: 'DEFORD', versionNumber: '25.2.0' },
  // IC12816
  { skuNumber: 'IC12816', component: 'MSO', versionNumber: '25.2.0' },
  // IC12817
  { skuNumber: 'IC12817', component: 'MFGEXE', versionNumber: '25.2.0' },
  // IC12818
  { skuNumber: 'IC12818', component: 'MFGSTD', versionNumber: '25.2.0' },
  { skuNumber: 'IC12818', component: 'ORDSTR', versionNumber: '25.2.0' },
  { skuNumber: 'IC12818', component: 'SHPORD', versionNumber: '25.2.0' },
  { skuNumber: 'IC12818', component: 'TOOLMF', versionNumber: '25.2.0' },
  { skuNumber: 'IC12818', component: 'KANBAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC12818', component: 'PROSCH', versionNumber: '25.2.0' },
  { skuNumber: 'IC12818', component: 'TOOLEQ', versionNumber: '25.2.0' },
  // IC12819
  { skuNumber: 'IC12819', component: 'CFGBKO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12819', component: 'CFGCHR', versionNumber: '25.2.0' },
  { skuNumber: 'IC12819', component: 'CFGRUL', versionNumber: '25.2.0' },
  // IC12820
  { skuNumber: 'IC12820', component: 'QUAFAI', versionNumber: '25.2.0' },
  // IC12821
  { skuNumber: 'IC12821', component: 'MRPSIM', versionNumber: '25.2.0' },
  // Asset Management - IC12903
  { skuNumber: 'IC12903', component: 'CBS', versionNumber: '25.2.0' },
  { skuNumber: 'IC12903', component: 'MPBINT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12903', component: 'OPPLAN', versionNumber: '25.2.0' },
  // IC12904
  { skuNumber: 'IC12904', component: 'LINAST', versionNumber: '25.2.0' },
  { skuNumber: 'IC12904', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12904', component: 'PARTCA', versionNumber: '25.2.0' },
  { skuNumber: 'IC12904', component: 'SVCSCH', versionNumber: '25.2.0' },
  // IC12906
  { skuNumber: 'IC12906', component: 'GISINT', versionNumber: '25.2.0' },
  // IC12908
  { skuNumber: 'IC12908', component: 'ASDTCL', versionNumber: '25.2.0' },
  { skuNumber: 'IC12908', component: 'ASPCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12908', component: 'ASINSI', versionNumber: '25.2.0' },
  // IC12909
  { skuNumber: 'IC12909', component: 'MSCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12909', component: 'NATSTD', versionNumber: '25.2.0' },
  { skuNumber: 'IC12909', component: 'PCERT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12909', component: 'VIM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12909', component: 'VIMFCA', versionNumber: '25.2.0' },
  // IC12910
  { skuNumber: 'IC12910', component: 'HMXCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC12910', component: 'MSCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12910', component: 'PCERT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12910', component: 'PCMSCI', versionNumber: '25.2.0' },
  { skuNumber: 'IC12910', component: 'SRVCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC12910', component: 'SRVQUO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12910', component: 'VIM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12910', component: 'HMXWSL', versionNumber: '25.2.0' },
  // IC12911
  { skuNumber: 'IC12911', component: 'CROMFG', versionNumber: '25.2.0' },
  { skuNumber: 'IC12911', component: 'MROMFG', versionNumber: '25.2.0' },
  { skuNumber: 'IC12911', component: 'SRVINV', versionNumber: '25.2.0' },
  { skuNumber: 'IC12911', component: 'PCMSCI', versionNumber: '25.2.0' },
  { skuNumber: 'IC12911', component: 'SRVCON', versionNumber: '25.2.0' },
  // IC12912
  { skuNumber: 'IC12912', component: 'MROMFG', versionNumber: '25.2.0' },
  { skuNumber: 'IC12912', component: 'MSCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12912', component: 'PCERT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12912', component: 'SRVAGR', versionNumber: '25.2.0' },
  { skuNumber: 'IC12912', component: 'VIM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12912', component: 'VIMMRO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12912', component: 'WSCOPE', versionNumber: '25.2.0' },
  // IC12913
  { skuNumber: 'IC12913', component: 'DOCBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC12913', component: 'DOCMAN', versionNumber: '25.2.0' },
  // IC12914
  { skuNumber: 'IC12914', component: 'WOPS', versionNumber: '25.2.0' },
  { skuNumber: 'IC12914', component: 'OPPLAN', versionNumber: '25.2.0' },
  // IC12916
  { skuNumber: 'IC12916', component: 'WOPS', versionNumber: '25.2.0' },
  { skuNumber: 'IC12916', component: 'OPPLAN', versionNumber: '25.2.0' },
  // IC12917
  { skuNumber: 'IC12917', component: 'WOPS', versionNumber: '25.2.0' },
  { skuNumber: 'IC12917', component: 'OPPLAN', versionNumber: '25.2.0' },
  // IC12920
  { skuNumber: 'IC12920', component: 'BOEXP', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'EQUIP', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'LOC', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'MSCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'PARTCA', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'TOOLEQ', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'PM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'EMPSRV', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'PCMSTD', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'PERISO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'PERSON', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'PLIST', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'SLA', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'WO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'WOCFG', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'EVELOG', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'WRKTSK', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'MNTCM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12920', component: 'SIGOFF', versionNumber: '25.2.0' },
  // IC12921
  { skuNumber: 'IC12921', component: 'CFGBKO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'CFGCHR', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'CMPCFG', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'CMPUNT', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'PMRP', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'BOEXP', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'PARTCA', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'PDMCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'PLADES', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'PLANAV', versionNumber: '25.2.0' },
  { skuNumber: 'IC12921', component: 'XDIV', versionNumber: '25.2.0' },
  // IC12924
  { skuNumber: 'IC12924', component: 'FMECA', versionNumber: '25.2.0' },
  { skuNumber: 'IC12924', component: 'PM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12924', component: 'PCMSTD', versionNumber: '25.2.0' },
  { skuNumber: 'IC12924', component: 'WO', versionNumber: '25.2.0' },
  { skuNumber: 'IC12924', component: 'EQUIP', versionNumber: '25.2.0' },
  { skuNumber: 'IC12924', component: 'MSCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC12924', component: 'DOCMAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC12924', component: 'WRKTSK', versionNumber: '25.2.0' },
  // IC12925DEMO
  { skuNumber: 'IC12925DEMO', component: 'ASPRED', versionNumber: '25.2.0' },
  // Maintenix - IC13001
  { skuNumber: 'IC13001', component: 'CFGMGR', versionNumber: '25.2.0' },
  { skuNumber: 'IC13001', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13001', component: 'PARTCA', versionNumber: '25.2.0' },
  // IC13002
  { skuNumber: 'IC13002', component: 'CFGMGR', versionNumber: '25.2.0' },
  { skuNumber: 'IC13002', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13002', component: 'PARTCA', versionNumber: '25.2.0' },
  // IC13003
  { skuNumber: 'IC13003', component: 'CFGMGR', versionNumber: '25.2.0' },
  { skuNumber: 'IC13003', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13003', component: 'PARTCA', versionNumber: '25.2.0' },
  // IC13004
  { skuNumber: 'IC13004', component: 'CFGMGR', versionNumber: '25.2.0' },
  { skuNumber: 'IC13004', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13004', component: 'PARTCA', versionNumber: '25.2.0' },
  // IC13005
  { skuNumber: 'IC13005', component: 'CFGMGR', versionNumber: '25.2.0' },
  { skuNumber: 'IC13005', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13005', component: 'PARTCA', versionNumber: '25.2.0' },
  // IC13006
  { skuNumber: 'IC13006', component: 'CFGMGR', versionNumber: '25.2.0' },
  { skuNumber: 'IC13006', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13006', component: 'PARTCA', versionNumber: '25.2.0' },
  // IC13007
  { skuNumber: 'IC13007', component: 'CFGMGR', versionNumber: '25.2.0' },
  { skuNumber: 'IC13007', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13007', component: 'PARTCA', versionNumber: '25.2.0' },
  // IC13008
  { skuNumber: 'IC13008', component: 'ADMON', versionNumber: '25.2.0' },
  { skuNumber: 'IC13008', component: 'MXCORE', versionNumber: '25.2.0' },
  { skuNumber: 'IC13008', component: 'MXTS', versionNumber: '25.2.0' },
  { skuNumber: 'IC13008', component: 'CFGMGR', versionNumber: '25.2.0' },
  { skuNumber: 'IC13008', component: 'LPSCH', versionNumber: '25.2.0' },
  // IC13010
  { skuNumber: 'IC13010', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13010', component: 'ADCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13010', component: 'FLMEXE', versionNumber: '25.2.0' },
  { skuNumber: 'IC13010', component: 'FLOPS', versionNumber: '25.2.0' },
  { skuNumber: 'IC13010', component: 'DOCMAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC13010', component: 'STRACO', versionNumber: '25.2.0' },
  { skuNumber: 'IC13010', component: 'GENRES', versionNumber: '25.2.0' },
  { skuNumber: 'IC13010', component: 'WRKTSK', versionNumber: '25.2.0' },
  { skuNumber: 'IC13010', component: 'MXWC', versionNumber: '25.2.0' },
  { skuNumber: 'IC13010', component: 'MXCMS', versionNumber: '25.2.0' },
  // IC13011
  { skuNumber: 'IC13011', component: 'MXMP', versionNumber: '25.2.0' },
  // IC13012
  { skuNumber: 'IC13012', component: 'MXEM', versionNumber: '25.2.0' },
  // IC13013
  { skuNumber: 'IC13013', component: 'MXDIAG', versionNumber: '25.2.0' },
  // IC13014
  { skuNumber: 'IC13014', component: 'MXCMS', versionNumber: '25.2.0' },
  // IC13015
  { skuNumber: 'IC13015', component: 'MXWC', versionNumber: '25.2.0' },
  // IC13016
  { skuNumber: 'IC13016', component: 'MXMAT', versionNumber: '25.2.0' },
  // IC13017
  { skuNumber: 'IC13017', component: 'MXJM', versionNumber: '25.2.0' },
  // IC13018
  { skuNumber: 'IC13018', component: 'MXLP', versionNumber: '25.2.0' },
  // IC13019
  { skuNumber: 'IC13019', component: 'MXSC', versionNumber: '25.2.0' },
  // IC13020
  { skuNumber: 'IC13020', component: 'MXEL', versionNumber: '25.2.0' },
  // IC13021
  { skuNumber: 'IC13021', component: 'MXSP2K', versionNumber: '25.2.0' },
  // IC13022
  { skuNumber: 'IC13022', component: 'MXEXSC', versionNumber: '25.2.0' },
  // IC13023
  { skuNumber: 'IC13023', component: 'CFGVWR', versionNumber: '25.2.0' },
  // IC13024
  { skuNumber: 'IC13024', component: 'ADCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'FLMEXE', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'FLOPS', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'STRACO', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'GENRES', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'WRKTSK', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'MXWC', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'MXCMS', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'DOCMAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC13024', component: 'ENTERP', versionNumber: '25.2.0' },
  // IC13026
  { skuNumber: 'IC13026', component: 'MXEL', versionNumber: '25.2.0' },
  // IC13027
  { skuNumber: 'IC13027', component: 'ADCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC13027', component: 'HMXCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC13027', component: 'PDMCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC13027', component: 'VIM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13027', component: 'ORDER', versionNumber: '25.2.0' },
  { skuNumber: 'IC13027', component: 'ADCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13027', component: 'INVOIC', versionNumber: '25.2.0' },
  // IC13200TRIAL
  { skuNumber: 'IC13200TRIAL', component: 'ADCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13200TRIAL', component: 'ADMON', versionNumber: '25.2.0' },
  { skuNumber: 'IC13200TRIAL', component: 'DISCOP', versionNumber: '25.2.0' },
  { skuNumber: 'IC13200TRIAL', component: 'DOCMAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC13200TRIAL', component: 'MXCORE', versionNumber: '25.2.0' },
  { skuNumber: 'IC13200TRIAL', component: 'MPCCOM', versionNumber: '25.2.0' },
  { skuNumber: 'IC13200TRIAL', component: 'STRACO', versionNumber: '25.2.0' },
  { skuNumber: 'IC13200TRIAL', component: 'PARTCA', versionNumber: '25.2.0' },
  { skuNumber: 'IC13200TRIAL', component: 'PERSON', versionNumber: '25.2.0' },
  // B2B Modules - IC14000
  { skuNumber: 'IC14000', component: 'SHPOBB', versionNumber: '25.2.0' },
  // IC14001
  { skuNumber: 'IC14001', component: 'EQUBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC14001', component: 'PCMBB', versionNumber: '25.2.0' },
  // IC14002
  { skuNumber: 'IC14002', component: 'SALBB', versionNumber: '25.2.0' },
  // IC14003
  { skuNumber: 'IC14003', component: 'PURBB', versionNumber: '25.2.0' },
  // IC14004
  { skuNumber: 'IC14004', component: 'CALCBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC14004', component: 'CALLC', versionNumber: '25.2.0' },
  { skuNumber: 'IC14004', component: 'DOCBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC14004', component: 'DOCMAN', versionNumber: '25.2.0' },
  { skuNumber: 'IC14004', component: 'EQUBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC14004', component: 'LINABB', versionNumber: '25.2.0' },
  { skuNumber: 'IC14004', component: 'LINAST', versionNumber: '25.2.0' },
  { skuNumber: 'IC14004', component: 'PCMBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC14004', component: 'SCBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC14004', component: 'SUPKEY', versionNumber: '25.2.0' },
  // IC14005
  { skuNumber: 'IC14005', component: 'CFGBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC14005', component: 'ORDSRV', versionNumber: '25.2.0' },
  // IC14006
  { skuNumber: 'IC14006', component: 'CHANBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC14006', component: 'SUBCBB', versionNumber: '25.2.0' },
  // LTU SKUs - IC15000
  { skuNumber: 'IC15000', component: 'PRJREP', versionNumber: '25.2.0' },
  // IC15102
  { skuNumber: 'IC15102', component: 'CHANBB', versionNumber: '25.2.0' },
  { skuNumber: 'IC15102', component: 'SUBCBB', versionNumber: '25.2.0' },
  // IC15103
  { skuNumber: 'IC15103', component: 'SALBB', versionNumber: '25.2.0' },
  // Mobile Apps - IC16001
  { skuNumber: 'IC16001', component: 'FNDREM', versionNumber: '25.2.0' },
  // IC16004
  { skuNumber: 'IC16004', component: 'TRVEXP', versionNumber: '25.2.0' },
  // IC16008
  { skuNumber: 'IC16008', component: 'FLM', versionNumber: '25.2.0' },
  // IC16010
  { skuNumber: 'IC16010', component: 'FNDREM', versionNumber: '25.2.0' },
  // IC16011
  { skuNumber: 'IC16011', component: 'FNDREM', versionNumber: '25.2.0' },
  // Connectors & APIs - IC17200
  { skuNumber: 'IC17200', component: 'FINCON', versionNumber: '25.2.0' },
  { skuNumber: 'IC17200', component: 'INVOIC', versionNumber: '25.2.0' },
  // IC17202
  { skuNumber: 'IC17202', component: 'RMPANL', versionNumber: '25.2.0' },
  // IC17301
  { skuNumber: 'IC17301', component: 'PAYINT', versionNumber: '25.2.0' },
  // IC17303
  { skuNumber: 'IC17303', component: 'ORDSRV', versionNumber: '25.2.0' },
  // IC17305
  { skuNumber: 'IC17305', component: 'ITS', versionNumber: '25.2.0' },
  // IC17306
  { skuNumber: 'IC17306', component: 'FSMAPP', versionNumber: '25.2.0' },
  // IC17307
  { skuNumber: 'IC17307', component: 'KYRCON', versionNumber: '25.2.0' },
  // IC17308
  { skuNumber: 'IC17308', component: 'EMIPRO', versionNumber: '25.2.0' },
  { skuNumber: 'IC17308', component: 'SUSINT', versionNumber: '25.2.0' },
  // Sustainability - IC18002
  { skuNumber: 'IC18002', component: 'KPIMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC18002', component: 'SUSMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC18002', component: 'KPIBDR', versionNumber: '25.2.0' },
  // IC18003
  { skuNumber: 'IC18003', component: 'KPIMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC18003', component: 'SUSMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC18003', component: 'KPIBDR', versionNumber: '25.2.0' },
  // IC18004
  { skuNumber: 'IC18004', component: 'KPIMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC18004', component: 'SUSMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC18004', component: 'KPIBDR', versionNumber: '25.2.0' },
  // IC18005
  { skuNumber: 'IC18005', component: 'KPIMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC18005', component: 'SUSMGT', versionNumber: '25.2.0' },
  { skuNumber: 'IC18005', component: 'KPIBDR', versionNumber: '25.2.0' },
  // IC18006
  { skuNumber: 'IC18006', component: 'SUSINT', versionNumber: '25.2.0' },
  { skuNumber: 'IC18006', component: 'EMSTD', versionNumber: '25.2.0' },
  { skuNumber: 'IC18006', component: 'EMREP', versionNumber: '25.2.0' },
  { skuNumber: 'IC18006', component: 'SUSBDR', versionNumber: '25.2.0' },
  // AI - IC19000
  { skuNumber: 'IC19000', component: 'DATSVC', versionNumber: '25.2.0' },
  { skuNumber: 'IC19000', component: 'DTSRC', versionNumber: '25.2.0' },
  { skuNumber: 'IC19000', component: 'FNDGPT', versionNumber: '25.2.0' },
  { skuNumber: 'IC19000', component: 'OPTI', versionNumber: '25.2.0' },
  { skuNumber: 'IC19000', component: 'MLSRV', versionNumber: '25.2.0' },
  // TRIAL-IC19000
  { skuNumber: 'TRIAL-IC19000', component: 'DATSVC', versionNumber: '25.2.0' },
  { skuNumber: 'TRIAL-IC19000', component: 'DTSRC', versionNumber: '25.2.0' },
  { skuNumber: 'TRIAL-IC19000', component: 'FNDGPT', versionNumber: '25.2.0' },
  { skuNumber: 'TRIAL-IC19000', component: 'OPTI', versionNumber: '25.2.0' },
  { skuNumber: 'TRIAL-IC19000', component: 'MLSRV', versionNumber: '25.2.0' },
  // IC19000EA
  { skuNumber: 'IC19000EA', component: 'DATSVC', versionNumber: '25.2.0' },
  { skuNumber: 'IC19000EA', component: 'DTSRC', versionNumber: '25.2.0' },
  { skuNumber: 'IC19000EA', component: 'FNDGPT', versionNumber: '25.2.0' },
  { skuNumber: 'IC19000EA', component: 'OPTI', versionNumber: '25.2.0' },
  { skuNumber: 'IC19000EA', component: 'MLSRV', versionNumber: '25.2.0' },
  // IC19002
  { skuNumber: 'IC19002', component: 'FNDAGT', versionNumber: '25.2.0' },
  // Industry Lobbies - IC20000
  { skuNumber: 'IC20000', component: 'ECILOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20000', component: 'INDLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20000', component: 'KPIMGT', versionNumber: '25.2.0' },
  // IC20001
  { skuNumber: 'IC20001', component: 'INDLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20001', component: 'SMLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20001', component: 'KPIMGT', versionNumber: '25.2.0' },
  // IC20002
  { skuNumber: 'IC20002', component: 'INDLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20002', component: 'MFLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20002', component: 'KPIMGT', versionNumber: '25.2.0' },
  // IC20003
  { skuNumber: 'IC20003', component: 'EURLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20003', component: 'INDLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20003', component: 'KPIMGT', versionNumber: '25.2.0' },
  // IC20004
  { skuNumber: 'IC20004', component: 'ADLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20004', component: 'INDLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20004', component: 'KPIMGT', versionNumber: '25.2.0' },
  // IC20005
  { skuNumber: 'IC20005', component: 'TCLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20005', component: 'INDLOB', versionNumber: '25.2.0' },
  { skuNumber: 'IC20005', component: 'KPIMGT', versionNumber: '25.2.0' },
  // Core Platform - IC10000
  { skuNumber: 'IC10000', component: 'ACCRUL', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'APPSRV', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'BIAXSV', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'BIBASE', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'BISERV', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'ENTERP', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDADM', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDBAS', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDCOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDDEV', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDDSS', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDML', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDMOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDRRE', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDSCH', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDSCM', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'FNDWF', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'GENRES', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'IOTCTR', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'ISTOOL', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'NTFYME', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'PRIFS', versionNumber: '25.1.0' },
  { skuNumber: 'IC10000', component: 'UCFONT', versionNumber: '25.1.0' },
  // Analytics - IC10100
  { skuNumber: 'IC10100', component: 'BACLI', versionNumber: '25.1.0' },
  { skuNumber: 'IC10100', component: 'BISERV', versionNumber: '25.1.0' },
  { skuNumber: 'IC10100', component: 'BRBASE', versionNumber: '25.1.0' },
  // IC10126
  { skuNumber: 'IC10126', component: 'PBIES', versionNumber: '25.1.0' },
  // IC10127
  { skuNumber: 'IC10127', component: 'TMCAPL', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMEAM', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMEMPA', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMINV', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TABMDL', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TABMFW', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMCRM', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMGC', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMGL', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMINMA', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMPROC', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMPROJ', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMPRPE', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMSALE', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TABMTM', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMCONF', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMCOBN', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'BISERV', versionNumber: '25.1.0' },
  { skuNumber: 'IC10127', component: 'TMRR', versionNumber: '25.1.0' },
  // IC10128
  { skuNumber: 'IC10128', component: 'AMFW', versionNumber: '25.1.0' },
  { skuNumber: 'IC10128', component: 'TMCONF', versionNumber: '25.1.0' },
  { skuNumber: 'IC10128', component: 'TABMTM', versionNumber: '25.1.0' },
  { skuNumber: 'IC10128', component: 'DTSRC', versionNumber: '25.1.0' },
  // IC10129
  { skuNumber: 'IC10129', component: 'FNDBAS', versionNumber: '25.1.0' },
  { skuNumber: 'IC10129', component: 'FNDADM', versionNumber: '25.1.0' },
  { skuNumber: 'IC10129', component: 'FNDTPI', versionNumber: '25.1.0' },
  // Integration - IC10201
  { skuNumber: 'IC10201', component: 'FNDRPL', versionNumber: '25.1.0' },
  // IC10206
  { skuNumber: 'IC10206', component: 'DATMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC10206', component: 'FNDCAT', versionNumber: '25.1.0' },
  { skuNumber: 'IC10206', component: 'FNDMIG', versionNumber: '25.1.0' },
  // Finance - IC12000
  { skuNumber: 'IC12000', component: 'EREP', versionNumber: '25.1.0' },
  { skuNumber: 'IC12000', component: 'GENLED', versionNumber: '25.1.0' },
  { skuNumber: 'IC12000', component: 'INTLED', versionNumber: '25.1.0' },
  { skuNumber: 'IC12000', component: 'INVOIC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12000', component: 'PERCOS', versionNumber: '25.1.0' },
  { skuNumber: 'IC12000', component: 'TAXLED', versionNumber: '25.1.0' },
  // IC12001
  { skuNumber: 'IC12001', component: 'INVOIC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12001', component: 'JINSUI', versionNumber: '25.1.0' },
  { skuNumber: 'IC12001', component: 'PAYLED', versionNumber: '25.1.0' },
  // IC12002
  { skuNumber: 'IC12002', component: 'DOCMAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC12002', component: 'INVOIC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12002', component: 'JINSUI', versionNumber: '25.1.0' },
  { skuNumber: 'IC12002', component: 'PAYLED', versionNumber: '25.1.0' },
  { skuNumber: 'IC12002', component: 'SINWOF', versionNumber: '25.1.0' },
  // IC12003
  { skuNumber: 'IC12003', component: 'FIXASS', versionNumber: '25.1.0' },
  // IC12004
  { skuNumber: 'IC12004', component: 'BUSPLN', versionNumber: '25.1.0' },
  // IC12005
  { skuNumber: 'IC12005', component: 'GROCON', versionNumber: '25.1.0' },
  // IC12006
  { skuNumber: 'IC12006', component: 'CSHPLN', versionNumber: '25.1.0' },
  // Human Resources - IC12200
  { skuNumber: 'IC12200', component: 'OSHA', versionNumber: '25.1.0' },
  // IC12201
  { skuNumber: 'IC12201', component: 'EMPSRV', versionNumber: '25.1.0' },
  { skuNumber: 'IC12201', component: 'MATCCO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12201', component: 'NAINFE', versionNumber: '25.1.0' },
  { skuNumber: 'IC12201', component: 'PERSON', versionNumber: '25.1.0' },
  { skuNumber: 'IC12201', component: 'STRACO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12201', component: 'WRKSCH', versionNumber: '25.1.0' },
  // IC12202
  { skuNumber: 'IC12202', component: 'CAREER', versionNumber: '25.1.0' },
  { skuNumber: 'IC12202', component: 'TRNADM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12202', component: 'TRNDEV', versionNumber: '25.1.0' },
  // IC12203
  { skuNumber: 'IC12203', component: 'RCRUIT', versionNumber: '25.1.0' },
  // IC12204
  { skuNumber: 'IC12204', component: 'EMPPAY', versionNumber: '25.1.0' },
  { skuNumber: 'IC12204', component: 'TRVALL', versionNumber: '25.1.0' },
  { skuNumber: 'IC12204', component: 'TRVEXP', versionNumber: '25.1.0' },
  // IC12205
  { skuNumber: 'IC12205', component: 'TIMCLO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12205', component: 'TIMMAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC12205', component: 'TIMREP', versionNumber: '25.1.0' },
  // IC12207
  { skuNumber: 'IC12207', component: 'COMPBE', versionNumber: '25.1.0' },
  // Supply Chain - IC12301
  { skuNumber: 'IC12301', component: 'INVPLA', versionNumber: '25.1.0' },
  // IC12302
  { skuNumber: 'IC12302', component: 'SUPSCH', versionNumber: '25.1.0' },
  // IC12303
  { skuNumber: 'IC12303', component: 'DISCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12303', component: 'INVOIC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12303', component: 'ORDER', versionNumber: '25.1.0' },
  // IC12304
  { skuNumber: 'IC12304', component: 'CUSSCH', versionNumber: '25.1.0' },
  // IC12305
  { skuNumber: 'IC12305', component: 'DISORD', versionNumber: '25.1.0' },
  // IC12306
  { skuNumber: 'IC12306', component: 'RENTAL', versionNumber: '25.1.0' },
  // IC12307
  { skuNumber: 'IC12307', component: 'EXPCTR', versionNumber: '25.1.0' },
  // IC12308
  { skuNumber: 'IC12308', component: 'DEMAND', versionNumber: '25.1.0' },
  // IC12312
  { skuNumber: 'IC12312', component: 'DISCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12312', component: 'INVENT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12312', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12312', component: 'PARTCA', versionNumber: '25.1.0' },
  { skuNumber: 'IC12312', component: 'RCEIPT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12312', component: 'SHIPOD', versionNumber: '25.1.0' },
  { skuNumber: 'IC12312', component: 'SHPMNT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12312', component: 'WADACO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12312', component: 'RSVPCK', versionNumber: '25.1.0' },
  // IC12313
  { skuNumber: 'IC12313', component: 'TSPTAI', versionNumber: '25.1.0' },
  // Service Management - IC12400
  { skuNumber: 'IC12400', component: 'PCMSCI', versionNumber: '25.1.0' },
  { skuNumber: 'IC12400', component: 'SERCAT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12400', component: 'SRVCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC12400', component: 'SRVQUO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12400', component: 'METINV', versionNumber: '25.1.0' },
  { skuNumber: 'IC12400', component: 'GENUAC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12400', component: 'SRVBAS', versionNumber: '25.1.0' },
  // IC12401
  { skuNumber: 'IC12401', component: 'CALLC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12401', component: 'ESCHND', versionNumber: '25.1.0' },
  { skuNumber: 'IC12401', component: 'SUPKEY', versionNumber: '25.1.0' },
  // IC12403
  { skuNumber: 'IC12403', component: 'APPPAY', versionNumber: '25.1.0' },
  { skuNumber: 'IC12403', component: 'CONMGT', versionNumber: '25.1.0' },
  // IC12404
  { skuNumber: 'IC12404', component: 'SUBCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC12404', component: 'SUBVAL', versionNumber: '25.1.0' },
  // IC12405
  { skuNumber: 'IC12405', component: 'CHANGE', versionNumber: '25.1.0' },
  // IC12406
  { skuNumber: 'IC12406', component: 'MWO', versionNumber: '25.1.0' },
  // IC12408
  { skuNumber: 'IC12408', component: 'RECSRV', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'REQMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'REQQUO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'SERCAT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'SRVMOD', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'SRVOBJ', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'EVELOG', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'SKLMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'GENUAC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'SRVBAS', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'WRKCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'SRVAI', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'KBMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'SRVCOT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'SRVCMP', versionNumber: '25.1.0' },
  { skuNumber: 'IC12408', component: 'WRKTSK', versionNumber: '25.1.0' },
  // IC12409
  { skuNumber: 'IC12409', component: 'SVCSCH', versionNumber: '25.1.0' },
  // IC12411
  { skuNumber: 'IC12411', component: 'SRVTRN', versionNumber: '25.1.0' },
  { skuNumber: 'IC12411', component: 'WRKAGR', versionNumber: '25.1.0' },
  // IC12412
  { skuNumber: 'IC12412', component: 'DRBASE', versionNumber: '25.1.0' },
  // Procurement - IC12505
  { skuNumber: 'IC12505', component: 'ESSPRO', versionNumber: '25.1.0' },
  // IC12506
  { skuNumber: 'IC12506', component: 'DISCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12506', component: 'PURCH', versionNumber: '25.1.0' },
  // IC12507
  { skuNumber: 'IC12507', component: 'INVOIC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12507', component: 'RMCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12507', component: 'SRM', versionNumber: '25.1.0' },
  // Project Management - IC12600
  { skuNumber: 'IC12600', component: 'INDEMN', versionNumber: '25.1.0' },
  // IC12601
  { skuNumber: 'IC12601', component: 'CPMSCH', versionNumber: '25.1.0' },
  { skuNumber: 'IC12601', component: 'PROJ', versionNumber: '25.1.0' },
  // IC12602
  { skuNumber: 'IC12602', component: 'PROJBF', versionNumber: '25.1.0' },
  // IC12603
  { skuNumber: 'IC12603', component: 'INVOIC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12603', component: 'PRJREP', versionNumber: '25.1.0' },
  // IC12604
  { skuNumber: 'IC12604', component: 'JOBRM', versionNumber: '25.1.0' },
  // IC12605
  { skuNumber: 'IC12605', component: 'PROOPG', versionNumber: '25.1.0' },
  // IC12606
  { skuNumber: 'IC12606', component: 'PRJDEL', versionNumber: '25.1.0' },
  // IC12607
  { skuNumber: 'IC12607', component: 'PMRP', versionNumber: '25.1.0' },
  // IC12608
  { skuNumber: 'IC12608', component: 'RISK', versionNumber: '25.1.0' },
  // IC12609
  { skuNumber: 'IC12609', component: 'PARTCA', versionNumber: '25.1.0' },
  { skuNumber: 'IC12609', component: 'PDMCON', versionNumber: '25.1.0' },
  // IC12610
  { skuNumber: 'IC12610', component: 'SCHWRK', versionNumber: '25.1.0' },
  // IC12611
  { skuNumber: 'IC12611', component: 'PRJMSP', versionNumber: '25.1.0' },
  // CRM - IC12700
  { skuNumber: 'IC12700', component: 'CRM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12700', component: 'RMCOM', versionNumber: '25.1.0' },
  // IC12701
  { skuNumber: 'IC12701', component: 'RMPANL', versionNumber: '25.1.0' },
  // Manufacturing - IC12801
  { skuNumber: 'IC12801', component: 'MFGVIZ', versionNumber: '25.1.0' },
  // IC12802
  { skuNumber: 'IC12802', component: 'DOP', versionNumber: '25.1.0' },
  // IC12805
  { skuNumber: 'IC12805', component: 'COST', versionNumber: '25.1.0' },
  // IC12806
  { skuNumber: 'IC12806', component: 'ECOMAN', versionNumber: '25.1.0' },
  // IC12807
  { skuNumber: 'IC12807', component: 'CBS', versionNumber: '25.1.0' },
  { skuNumber: 'IC12807', component: 'CBSINT', versionNumber: '25.1.0' },
  // IC12808
  { skuNumber: 'IC12808', component: 'CRP', versionNumber: '25.1.0' },
  { skuNumber: 'IC12808', component: 'MASSCH', versionNumber: '25.1.0' },
  { skuNumber: 'IC12808', component: 'MRP', versionNumber: '25.1.0' },
  { skuNumber: 'IC12808', component: 'RRP', versionNumber: '25.1.0' },
  // IC12810
  { skuNumber: 'IC12810', component: 'ESTMAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC12810', component: 'ESTPRD', versionNumber: '25.1.0' },
  // IC12812
  { skuNumber: 'IC12812', component: 'QUAMAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC12812', component: 'TOOLMF', versionNumber: '25.1.0' },
  { skuNumber: 'IC12812', component: 'TOOLEQ', versionNumber: '25.1.0' },
  // IC12813
  { skuNumber: 'IC12813', component: 'CHMGMT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12813', component: 'FMEA', versionNumber: '25.1.0' },
  { skuNumber: 'IC12813', component: 'QUAAUD', versionNumber: '25.1.0' },
  { skuNumber: 'IC12813', component: 'QUANCR', versionNumber: '25.1.0' },
  // IC12814
  { skuNumber: 'IC12814', component: 'DEFORD', versionNumber: '25.1.0' },
  // IC12815
  { skuNumber: 'IC12815', component: 'DEFORD', versionNumber: '25.1.0' },
  // IC12816
  { skuNumber: 'IC12816', component: 'MSO', versionNumber: '25.1.0' },
  // IC12817
  { skuNumber: 'IC12817', component: 'MFGEXE', versionNumber: '25.1.0' },
  // IC12818
  { skuNumber: 'IC12818', component: 'MFGSTD', versionNumber: '25.1.0' },
  { skuNumber: 'IC12818', component: 'ORDSTR', versionNumber: '25.1.0' },
  { skuNumber: 'IC12818', component: 'SHPORD', versionNumber: '25.1.0' },
  { skuNumber: 'IC12818', component: 'TOOLMF', versionNumber: '25.1.0' },
  { skuNumber: 'IC12818', component: 'KANBAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC12818', component: 'PROSCH', versionNumber: '25.1.0' },
  { skuNumber: 'IC12818', component: 'TOOLEQ', versionNumber: '25.1.0' },
  // IC12819
  { skuNumber: 'IC12819', component: 'CFGBKO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12819', component: 'CFGCHR', versionNumber: '25.1.0' },
  { skuNumber: 'IC12819', component: 'CFGRUL', versionNumber: '25.1.0' },
  // IC12820
  { skuNumber: 'IC12820', component: 'QUAFAI', versionNumber: '25.1.0' },
  // IC12821
  { skuNumber: 'IC12821', component: 'MRPSIM', versionNumber: '25.1.0' },
  // Asset Management - IC12903
  { skuNumber: 'IC12903', component: 'CBS', versionNumber: '25.1.0' },
  { skuNumber: 'IC12903', component: 'MPBINT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12903', component: 'OPPLAN', versionNumber: '25.1.0' },
  // IC12904
  { skuNumber: 'IC12904', component: 'LINAST', versionNumber: '25.1.0' },
  { skuNumber: 'IC12904', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12904', component: 'PARTCA', versionNumber: '25.1.0' },
  { skuNumber: 'IC12904', component: 'SVCSCH', versionNumber: '25.1.0' },
  // IC12906
  { skuNumber: 'IC12906', component: 'GISINT', versionNumber: '25.1.0' },
  // IC12908
  { skuNumber: 'IC12908', component: 'ASDTCL', versionNumber: '25.1.0' },
  { skuNumber: 'IC12908', component: 'ASPCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12908', component: 'ASINSI', versionNumber: '25.1.0' },
  // IC12909
  { skuNumber: 'IC12909', component: 'MSCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12909', component: 'NATSTD', versionNumber: '25.1.0' },
  { skuNumber: 'IC12909', component: 'PCERT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12909', component: 'VIM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12909', component: 'VIMFCA', versionNumber: '25.1.0' },
  // IC12910
  { skuNumber: 'IC12910', component: 'HMXCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC12910', component: 'MSCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12910', component: 'PCERT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12910', component: 'PCMSCI', versionNumber: '25.1.0' },
  { skuNumber: 'IC12910', component: 'SRVCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC12910', component: 'SRVQUO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12910', component: 'VIM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12910', component: 'HMXWSL', versionNumber: '25.1.0' },
  // IC12911
  { skuNumber: 'IC12911', component: 'CROMFG', versionNumber: '25.1.0' },
  { skuNumber: 'IC12911', component: 'MROMFG', versionNumber: '25.1.0' },
  { skuNumber: 'IC12911', component: 'SRVINV', versionNumber: '25.1.0' },
  { skuNumber: 'IC12911', component: 'PCMSCI', versionNumber: '25.1.0' },
  { skuNumber: 'IC12911', component: 'SRVCON', versionNumber: '25.1.0' },
  // IC12912
  { skuNumber: 'IC12912', component: 'MROMFG', versionNumber: '25.1.0' },
  { skuNumber: 'IC12912', component: 'MSCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12912', component: 'PCERT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12912', component: 'SRVAGR', versionNumber: '25.1.0' },
  { skuNumber: 'IC12912', component: 'VIM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12912', component: 'VIMMRO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12912', component: 'WSCOPE', versionNumber: '25.1.0' },
  // IC12913
  { skuNumber: 'IC12913', component: 'DOCBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC12913', component: 'DOCMAN', versionNumber: '25.1.0' },
  // IC12914
  { skuNumber: 'IC12914', component: 'WOPS', versionNumber: '25.1.0' },
  { skuNumber: 'IC12914', component: 'OPPLAN', versionNumber: '25.1.0' },
  // IC12916
  { skuNumber: 'IC12916', component: 'WOPS', versionNumber: '25.1.0' },
  { skuNumber: 'IC12916', component: 'OPPLAN', versionNumber: '25.1.0' },
  // IC12917
  { skuNumber: 'IC12917', component: 'WOPS', versionNumber: '25.1.0' },
  { skuNumber: 'IC12917', component: 'OPPLAN', versionNumber: '25.1.0' },
  // IC12920
  { skuNumber: 'IC12920', component: 'BOEXP', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'EQUIP', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'LOC', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'MSCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'PARTCA', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'TOOLEQ', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'PM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'EMPSRV', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'PCMSTD', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'PERISO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'PERSON', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'PLIST', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'SLA', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'WO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'WOCFG', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'EVELOG', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'WRKTSK', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'MNTCM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12920', component: 'SIGOFF', versionNumber: '25.1.0' },
  // IC12921
  { skuNumber: 'IC12921', component: 'CFGBKO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'CFGCHR', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'CMPCFG', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'CMPUNT', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'PMRP', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'BOEXP', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'PARTCA', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'PDMCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'PLADES', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'PLANAV', versionNumber: '25.1.0' },
  { skuNumber: 'IC12921', component: 'XDIV', versionNumber: '25.1.0' },
  // IC12924
  { skuNumber: 'IC12924', component: 'FMECA', versionNumber: '25.1.0' },
  { skuNumber: 'IC12924', component: 'PM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12924', component: 'PCMSTD', versionNumber: '25.1.0' },
  { skuNumber: 'IC12924', component: 'WO', versionNumber: '25.1.0' },
  { skuNumber: 'IC12924', component: 'EQUIP', versionNumber: '25.1.0' },
  { skuNumber: 'IC12924', component: 'MSCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC12924', component: 'DOCMAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC12924', component: 'WRKTSK', versionNumber: '25.1.0' },
  // IC12925DEMO
  { skuNumber: 'IC12925DEMO', component: 'ASPRED', versionNumber: '25.1.0' },
  // Maintenix - IC13001
  { skuNumber: 'IC13001', component: 'CFGMGR', versionNumber: '25.1.0' },
  { skuNumber: 'IC13001', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13001', component: 'PARTCA', versionNumber: '25.1.0' },
  // IC13002
  { skuNumber: 'IC13002', component: 'CFGMGR', versionNumber: '25.1.0' },
  { skuNumber: 'IC13002', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13002', component: 'PARTCA', versionNumber: '25.1.0' },
  // IC13003
  { skuNumber: 'IC13003', component: 'CFGMGR', versionNumber: '25.1.0' },
  { skuNumber: 'IC13003', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13003', component: 'PARTCA', versionNumber: '25.1.0' },
  // IC13004
  { skuNumber: 'IC13004', component: 'CFGMGR', versionNumber: '25.1.0' },
  { skuNumber: 'IC13004', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13004', component: 'PARTCA', versionNumber: '25.1.0' },
  // IC13005
  { skuNumber: 'IC13005', component: 'CFGMGR', versionNumber: '25.1.0' },
  { skuNumber: 'IC13005', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13005', component: 'PARTCA', versionNumber: '25.1.0' },
  // IC13006
  { skuNumber: 'IC13006', component: 'CFGMGR', versionNumber: '25.1.0' },
  { skuNumber: 'IC13006', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13006', component: 'PARTCA', versionNumber: '25.1.0' },
  // IC13007
  { skuNumber: 'IC13007', component: 'CFGMGR', versionNumber: '25.1.0' },
  { skuNumber: 'IC13007', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13007', component: 'PARTCA', versionNumber: '25.1.0' },
  // IC13008
  { skuNumber: 'IC13008', component: 'ADMON', versionNumber: '25.1.0' },
  { skuNumber: 'IC13008', component: 'MXCORE', versionNumber: '25.1.0' },
  { skuNumber: 'IC13008', component: 'MXTS', versionNumber: '25.1.0' },
  { skuNumber: 'IC13008', component: 'CFGMGR', versionNumber: '25.1.0' },
  { skuNumber: 'IC13008', component: 'LPSCH', versionNumber: '25.1.0' },
  // IC13010
  { skuNumber: 'IC13010', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13010', component: 'ADCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13010', component: 'FLMEXE', versionNumber: '25.1.0' },
  { skuNumber: 'IC13010', component: 'FLOPS', versionNumber: '25.1.0' },
  { skuNumber: 'IC13010', component: 'DOCMAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC13010', component: 'STRACO', versionNumber: '25.1.0' },
  { skuNumber: 'IC13010', component: 'GENRES', versionNumber: '25.1.0' },
  { skuNumber: 'IC13010', component: 'WRKTSK', versionNumber: '25.1.0' },
  { skuNumber: 'IC13010', component: 'MXWC', versionNumber: '25.1.0' },
  { skuNumber: 'IC13010', component: 'MXCMS', versionNumber: '25.1.0' },
  // IC13011
  { skuNumber: 'IC13011', component: 'MXMP', versionNumber: '25.1.0' },
  // IC13012
  { skuNumber: 'IC13012', component: 'MXEM', versionNumber: '25.1.0' },
  // IC13013
  { skuNumber: 'IC13013', component: 'MXDIAG', versionNumber: '25.1.0' },
  // IC13014
  { skuNumber: 'IC13014', component: 'MXCMS', versionNumber: '25.1.0' },
  // IC13015
  { skuNumber: 'IC13015', component: 'MXWC', versionNumber: '25.1.0' },
  // IC13016
  { skuNumber: 'IC13016', component: 'MXMAT', versionNumber: '25.1.0' },
  // IC13017
  { skuNumber: 'IC13017', component: 'MXJM', versionNumber: '25.1.0' },
  // IC13018
  { skuNumber: 'IC13018', component: 'MXLP', versionNumber: '25.1.0' },
  // IC13019
  { skuNumber: 'IC13019', component: 'MXSC', versionNumber: '25.1.0' },
  // IC13020
  { skuNumber: 'IC13020', component: 'MXEL', versionNumber: '25.1.0' },
  // IC13021
  { skuNumber: 'IC13021', component: 'MXSP2K', versionNumber: '25.1.0' },
  // IC13022
  { skuNumber: 'IC13022', component: 'MXEXSC', versionNumber: '25.1.0' },
  // IC13023
  { skuNumber: 'IC13023', component: 'CFGVWR', versionNumber: '25.1.0' },
  // IC13024
  { skuNumber: 'IC13024', component: 'ADCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'FLMEXE', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'FLOPS', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'STRACO', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'GENRES', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'WRKTSK', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'MXWC', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'MXCMS', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'DOCMAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC13024', component: 'ENTERP', versionNumber: '25.1.0' },
  // IC13026
  { skuNumber: 'IC13026', component: 'MXEL', versionNumber: '25.1.0' },
  // IC13027
  { skuNumber: 'IC13027', component: 'ADCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC13027', component: 'HMXCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC13027', component: 'PDMCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC13027', component: 'VIM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13027', component: 'ORDER', versionNumber: '25.1.0' },
  { skuNumber: 'IC13027', component: 'ADCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13027', component: 'INVOIC', versionNumber: '25.1.0' },
  // IC13200TRIAL
  { skuNumber: 'IC13200TRIAL', component: 'ADCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13200TRIAL', component: 'ADMON', versionNumber: '25.1.0' },
  { skuNumber: 'IC13200TRIAL', component: 'DISCOP', versionNumber: '25.1.0' },
  { skuNumber: 'IC13200TRIAL', component: 'DOCMAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC13200TRIAL', component: 'MXCORE', versionNumber: '25.1.0' },
  { skuNumber: 'IC13200TRIAL', component: 'MPCCOM', versionNumber: '25.1.0' },
  { skuNumber: 'IC13200TRIAL', component: 'STRACO', versionNumber: '25.1.0' },
  { skuNumber: 'IC13200TRIAL', component: 'PARTCA', versionNumber: '25.1.0' },
  { skuNumber: 'IC13200TRIAL', component: 'PERSON', versionNumber: '25.1.0' },
  // B2B Modules - IC14000
  { skuNumber: 'IC14000', component: 'SHPOBB', versionNumber: '25.1.0' },
  // IC14001
  { skuNumber: 'IC14001', component: 'EQUBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC14001', component: 'PCMBB', versionNumber: '25.1.0' },
  // IC14002
  { skuNumber: 'IC14002', component: 'SALBB', versionNumber: '25.1.0' },
  // IC14003
  { skuNumber: 'IC14003', component: 'PURBB', versionNumber: '25.1.0' },
  // IC14004
  { skuNumber: 'IC14004', component: 'CALCBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC14004', component: 'CALLC', versionNumber: '25.1.0' },
  { skuNumber: 'IC14004', component: 'DOCBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC14004', component: 'DOCMAN', versionNumber: '25.1.0' },
  { skuNumber: 'IC14004', component: 'EQUBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC14004', component: 'LINABB', versionNumber: '25.1.0' },
  { skuNumber: 'IC14004', component: 'LINAST', versionNumber: '25.1.0' },
  { skuNumber: 'IC14004', component: 'PCMBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC14004', component: 'SCBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC14004', component: 'SUPKEY', versionNumber: '25.1.0' },
  // IC14005
  { skuNumber: 'IC14005', component: 'CFGBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC14005', component: 'ORDSRV', versionNumber: '25.1.0' },
  // IC14006
  { skuNumber: 'IC14006', component: 'CHANBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC14006', component: 'SUBCBB', versionNumber: '25.1.0' },
  // LTU SKUs - IC15000
  { skuNumber: 'IC15000', component: 'PRJREP', versionNumber: '25.1.0' },
  // IC15102
  { skuNumber: 'IC15102', component: 'CHANBB', versionNumber: '25.1.0' },
  { skuNumber: 'IC15102', component: 'SUBCBB', versionNumber: '25.1.0' },
  // IC15103
  { skuNumber: 'IC15103', component: 'SALBB', versionNumber: '25.1.0' },
  // Mobile Apps - IC16001
  { skuNumber: 'IC16001', component: 'FNDREM', versionNumber: '25.1.0' },
  // IC16004
  { skuNumber: 'IC16004', component: 'TRVEXP', versionNumber: '25.1.0' },
  // IC16008
  { skuNumber: 'IC16008', component: 'FLM', versionNumber: '25.1.0' },
  // IC16010
  { skuNumber: 'IC16010', component: 'FNDREM', versionNumber: '25.1.0' },
  // IC16011
  { skuNumber: 'IC16011', component: 'FNDREM', versionNumber: '25.1.0' },
  // Connectors & APIs - IC17200
  { skuNumber: 'IC17200', component: 'FINCON', versionNumber: '25.1.0' },
  { skuNumber: 'IC17200', component: 'INVOIC', versionNumber: '25.1.0' },
  // IC17202
  { skuNumber: 'IC17202', component: 'RMPANL', versionNumber: '25.1.0' },
  // IC17301
  { skuNumber: 'IC17301', component: 'PAYINT', versionNumber: '25.1.0' },
  // IC17303
  { skuNumber: 'IC17303', component: 'ORDSRV', versionNumber: '25.1.0' },
  // IC17305
  { skuNumber: 'IC17305', component: 'ITS', versionNumber: '25.1.0' },
  // IC17306
  { skuNumber: 'IC17306', component: 'FSMAPP', versionNumber: '25.1.0' },
  // IC17307
  { skuNumber: 'IC17307', component: 'KYRCON', versionNumber: '25.1.0' },
  // IC17308
  { skuNumber: 'IC17308', component: 'EMIPRO', versionNumber: '25.1.0' },
  { skuNumber: 'IC17308', component: 'SUSINT', versionNumber: '25.1.0' },
  // Sustainability - IC18002
  { skuNumber: 'IC18002', component: 'KPIMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC18002', component: 'SUSMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC18002', component: 'KPIBDR', versionNumber: '25.1.0' },
  // IC18003
  { skuNumber: 'IC18003', component: 'KPIMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC18003', component: 'SUSMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC18003', component: 'KPIBDR', versionNumber: '25.1.0' },
  // IC18004
  { skuNumber: 'IC18004', component: 'KPIMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC18004', component: 'SUSMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC18004', component: 'KPIBDR', versionNumber: '25.1.0' },
  // IC18005
  { skuNumber: 'IC18005', component: 'KPIMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC18005', component: 'SUSMGT', versionNumber: '25.1.0' },
  { skuNumber: 'IC18005', component: 'KPIBDR', versionNumber: '25.1.0' },
  // IC18006
  { skuNumber: 'IC18006', component: 'SUSINT', versionNumber: '25.1.0' },
  { skuNumber: 'IC18006', component: 'EMSTD', versionNumber: '25.1.0' },
  { skuNumber: 'IC18006', component: 'EMREP', versionNumber: '25.1.0' },
  { skuNumber: 'IC18006', component: 'SUSBDR', versionNumber: '25.1.0' },
  // AI - IC19000
  { skuNumber: 'IC19000', component: 'DATSVC', versionNumber: '25.1.0' },
  { skuNumber: 'IC19000', component: 'DTSRC', versionNumber: '25.1.0' },
  { skuNumber: 'IC19000', component: 'FNDGPT', versionNumber: '25.1.0' },
  { skuNumber: 'IC19000', component: 'OPTI', versionNumber: '25.1.0' },
  { skuNumber: 'IC19000', component: 'MLSRV', versionNumber: '25.1.0' },
  // TRIAL-IC19000
  { skuNumber: 'TRIAL-IC19000', component: 'DATSVC', versionNumber: '25.1.0' },
  { skuNumber: 'TRIAL-IC19000', component: 'DTSRC', versionNumber: '25.1.0' },
  { skuNumber: 'TRIAL-IC19000', component: 'FNDGPT', versionNumber: '25.1.0' },
  { skuNumber: 'TRIAL-IC19000', component: 'OPTI', versionNumber: '25.1.0' },
  { skuNumber: 'TRIAL-IC19000', component: 'MLSRV', versionNumber: '25.1.0' },
  // IC19000EA
  { skuNumber: 'IC19000EA', component: 'DATSVC', versionNumber: '25.1.0' },
  { skuNumber: 'IC19000EA', component: 'DTSRC', versionNumber: '25.1.0' },
  { skuNumber: 'IC19000EA', component: 'FNDGPT', versionNumber: '25.1.0' },
  { skuNumber: 'IC19000EA', component: 'OPTI', versionNumber: '25.1.0' },
  { skuNumber: 'IC19000EA', component: 'MLSRV', versionNumber: '25.1.0' },
  // IC19002
  { skuNumber: 'IC19002', component: 'FNDAGT', versionNumber: '25.1.0' },
  // Industry Lobbies - IC20000
  { skuNumber: 'IC20000', component: 'ECILOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20000', component: 'INDLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20000', component: 'KPIMGT', versionNumber: '25.1.0' },
  // IC20001
  { skuNumber: 'IC20001', component: 'INDLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20001', component: 'SMLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20001', component: 'KPIMGT', versionNumber: '25.1.0' },
  // IC20002
  { skuNumber: 'IC20002', component: 'INDLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20002', component: 'MFLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20002', component: 'KPIMGT', versionNumber: '25.1.0' },
  // IC20003
  { skuNumber: 'IC20003', component: 'EURLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20003', component: 'INDLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20003', component: 'KPIMGT', versionNumber: '25.1.0' },
  // IC20004
  { skuNumber: 'IC20004', component: 'ADLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20004', component: 'INDLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20004', component: 'KPIMGT', versionNumber: '25.1.0' },
  // IC20005
  { skuNumber: 'IC20005', component: 'TCLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20005', component: 'INDLOB', versionNumber: '25.1.0' },
  { skuNumber: 'IC20005', component: 'KPIMGT', versionNumber: '25.1.0' }
];

// Verify the array is loaded correctly
console.log(`[componentPerSalesPart.ts] Module loaded with ${COMPONENT_PER_SALES_PART.length} static mappings`);
if (COMPONENT_PER_SALES_PART.length === 0) {
  console.error('[componentPerSalesPart.ts] ⚠️  CRITICAL ERROR: Static COMPONENT_PER_SALES_PART array is EMPTY!');
}

// Utility function to get all components for a specific SKU at a specific version
export function getComponentsForSKUVersion(skuNumber: string, versionNumber: string): string[] {
  // Check localStorage first for runtime changes (new versions created via Release Wizard)
  const localStorageData = localStorage.getItem('componentPerSalesPart');
  if (localStorageData) {
    try {
      const allMappings: ComponentPerSalesPart[] = JSON.parse(localStorageData);
      return allMappings
        .filter(mapping => mapping.skuNumber === skuNumber && mapping.versionNumber === versionNumber)
        .map(mapping => mapping.component);
    } catch (e) {
      console.error('Error parsing componentPerSalesPart from localStorage:', e);
    }
  } else {
    // Initialize localStorage with static data if it doesn't exist
    try {
      localStorage.setItem('componentPerSalesPart', JSON.stringify(COMPONENT_PER_SALES_PART));
    } catch (e) {
      console.error('Error initializing componentPerSalesPart in localStorage:', e);
    }
  }
  
  // Fall back to static data
  return COMPONENT_PER_SALES_PART
    .filter(mapping => mapping.skuNumber === skuNumber && mapping.versionNumber === versionNumber)
    .map(mapping => mapping.component);
}

// Utility function to get all SKUs that use a specific component at a specific version
export function getSKUsUsingComponentAtVersion(component: string, versionNumber: string): string[] {
  return [...new Set(
    COMPONENT_PER_SALES_PART
      .filter(mapping => mapping.component === component && mapping.versionNumber === versionNumber)
      .map(mapping => mapping.skuNumber)
  )];
}

// Utility function to check if a SKU requires a component at a specific version
export function skuRequiresComponentAtVersion(skuNumber: string, component: string, versionNumber: string): boolean {
  return COMPONENT_PER_SALES_PART.some(
    mapping => mapping.skuNumber === skuNumber && 
               mapping.component === component && 
               mapping.versionNumber === versionNumber
  );
}

// Utility function to get all component mappings for a specific version
export function getComponentMappingsByVersion(versionNumber: string): ComponentPerSalesPart[] {
  console.log(`[getComponentMappingsByVersion] Looking for component mappings in version: ${versionNumber}`);
  
  // Check localStorage first for runtime changes (new versions created via Release Wizard)
  const localStorageData = localStorage.getItem('componentPerSalesPart');
  
  if (localStorageData) {
    try {
      const allMappings: ComponentPerSalesPart[] = JSON.parse(localStorageData);
      console.log(`[getComponentMappingsByVersion] Found ${allMappings.length} total mappings in localStorage`);
      
      // Get unique versions in localStorage
      const versions = [...new Set(allMappings.map(m => m.versionNumber))];
      console.log(`[getComponentMappingsByVersion] Versions in localStorage: ${versions.join(', ')}`);
      
      const filtered = allMappings.filter(mapping => mapping.versionNumber === versionNumber);
      console.log(`[getComponentMappingsByVersion] Returning ${filtered.length} mappings for version ${versionNumber}`);
      return filtered;
    } catch (e) {
      console.error('Error parsing componentPerSalesPart from localStorage:', e);
    }
  } else {
    // Initialize localStorage with static data if it doesn't exist
    console.log('[getComponentMappingsByVersion] localStorage empty, initializing with static data');
    console.log(`[getComponentMappingsByVersion] Static data has ${COMPONENT_PER_SALES_PART.length} mappings`);
    try {
      localStorage.setItem('componentPerSalesPart', JSON.stringify(COMPONENT_PER_SALES_PART));
      console.log('[getComponentMappingsByVersion] Successfully initialized localStorage');
    } catch (e) {
      console.error('Error initializing componentPerSalesPart in localStorage:', e);
    }
  }
  
  // Fall back to static data
  const staticFiltered = COMPONENT_PER_SALES_PART.filter(mapping => mapping.versionNumber === versionNumber);
  console.log(`[getComponentMappingsByVersion] Fallback: returning ${staticFiltered.length} mappings from static data`);
  return staticFiltered;
}

// Get component count for a SKU at a specific version
export function getComponentCountForSKUVersion(skuNumber: string, versionNumber: string): number {
  return getComponentsForSKUVersion(skuNumber, versionNumber).length;
}

// Get all versions for a SKU-component pairing
export function getVersionsForSKUComponent(skuNumber: string, component: string): string[] {
  return [...new Set(
    COMPONENT_PER_SALES_PART
      .filter(mapping => mapping.skuNumber === skuNumber && mapping.component === component)
      .map(mapping => mapping.versionNumber)
  )];
}

// Get all unique version numbers in the dataset
export function getAllVersionNumbers(): string[] {
  return [...new Set(COMPONENT_PER_SALES_PART.map(mapping => mapping.versionNumber))].sort();
}

// Get components for a SKU (across all versions - for backward compatibility)
// Returns components from the latest version where the SKU exists
export function getComponentsForSKU(skuNumber: string): string[] {
  const versions = getAllVersionNumbers().sort().reverse();
  for (const version of versions) {
    const components = getComponentsForSKUVersion(skuNumber, version);
    if (components.length > 0) {
      return components;
    }
  }
  return [];
}
