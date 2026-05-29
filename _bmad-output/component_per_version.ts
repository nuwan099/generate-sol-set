/**
 * Component Per Version Table
 * 
 * This file defines which technical components exist in each IFS Cloud version.
 * Links to componentPerSalesPart.ts via the Component field and versionNumber.
 * 
 * Data Architecture Benefits:
 * - Master list of components available in each version
 * - Enables version-specific component validation
 * - Links to componentPerSalesPart.ts on (versionNumber, component)
 * - Supports component lifecycle tracking across versions
 * 
 * Relationship:
 * componentPerVersion (versionNumber, component) <-- componentPerSalesPart (versionNumber, component, skuNumber)
 * 
 * Versions:
 * - 25.1.0: 288 technical components
 * - 25.2.0: 288 technical components (same as 25.1.0)
 * 
 * Note: In production, each version may have different components.
 * For this demo, both versions share the same component set.
 * 
 * Created: 2024-01-12
 * Updated: 2024-01-12 - Added version 25.1.0
 */

export interface ComponentPerVersion {
  /** Version number for IFS Cloud (e.g., '25.2.0') */
  versionNumber: string;
  
  /** Technical component code */
  component: string;
}

/**
 * All components available in version 25.2.0
 * Sourced from techComponents.ts TECH_COMPONENTS array
 */
export const COMPONENT_PER_VERSION: ComponentPerVersion[] = [
  // Version 25.2.0 data
  // Foundation Components
  { versionNumber: '25.2.0', component: 'ACCRUL' },
  { versionNumber: '25.2.0', component: 'APPSRV' },
  { versionNumber: '25.2.0', component: 'ENTERP' },
  { versionNumber: '25.2.0', component: 'FNDADM' },
  { versionNumber: '25.2.0', component: 'FNDBAS' },
  { versionNumber: '25.2.0', component: 'FNDCOB' },
  { versionNumber: '25.2.0', component: 'FNDDEV' },
  { versionNumber: '25.2.0', component: 'FNDDSS' },
  { versionNumber: '25.2.0', component: 'FNDML' },
  { versionNumber: '25.2.0', component: 'FNDMOB' },
  { versionNumber: '25.2.0', component: 'FNDRRE' },
  { versionNumber: '25.2.0', component: 'FNDSCH' },
  { versionNumber: '25.2.0', component: 'FNDSCM' },
  { versionNumber: '25.2.0', component: 'FNDWF' },
  { versionNumber: '25.2.0', component: 'GENRES' },
  { versionNumber: '25.2.0', component: 'IOTCTR' },
  { versionNumber: '25.2.0', component: 'NTFYME' },
  { versionNumber: '25.2.0', component: 'PRIFS' },
  // Business Intelligence Components
  { versionNumber: '25.2.0', component: 'BIAXSV' },
  { versionNumber: '25.2.0', component: 'BIBASE' },
  { versionNumber: '25.2.0', component: 'BISERV' },
  { versionNumber: '25.2.0', component: 'ISTOOL' },
  { versionNumber: '25.2.0', component: 'UCFONT' },
  { versionNumber: '25.2.0', component: 'BACLI' },
  { versionNumber: '25.2.0', component: 'BRBASE' },
  { versionNumber: '25.2.0', component: 'PBIES' },
  // Analysis Models Components
  { versionNumber: '25.2.0', component: 'TMCAPL' },
  { versionNumber: '25.2.0', component: 'TMEAM' },
  { versionNumber: '25.2.0', component: 'TMEMPA' },
  { versionNumber: '25.2.0', component: 'TMINV' },
  { versionNumber: '25.2.0', component: 'TABMDL' },
  { versionNumber: '25.2.0', component: 'TABMFW' },
  { versionNumber: '25.2.0', component: 'TMCRM' },
  { versionNumber: '25.2.0', component: 'TMGC' },
  { versionNumber: '25.2.0', component: 'TMGL' },
  { versionNumber: '25.2.0', component: 'TMINMA' },
  { versionNumber: '25.2.0', component: 'TMPROC' },
  { versionNumber: '25.2.0', component: 'TMPROJ' },
  { versionNumber: '25.2.0', component: 'TMPRPE' },
  { versionNumber: '25.2.0', component: 'TMSALE' },
  { versionNumber: '25.2.0', component: 'TABMTM' },
  { versionNumber: '25.2.0', component: 'TMCONF' },
  { versionNumber: '25.2.0', component: 'TMCOBN' },
  { versionNumber: '25.2.0', component: 'TMRR' },
  { versionNumber: '25.2.0', component: 'AMFW' },
  { versionNumber: '25.2.0', component: 'DTSRC' },
  { versionNumber: '25.2.0', component: 'FNDTPI' },
  // Data Management Components
  { versionNumber: '25.2.0', component: 'FNDRPL' },
  { versionNumber: '25.2.0', component: 'DATMGT' },
  { versionNumber: '25.2.0', component: 'FNDCAT' },
  { versionNumber: '25.2.0', component: 'FNDMIG' },
  // Finance Components
  { versionNumber: '25.2.0', component: 'EREP' },
  { versionNumber: '25.2.0', component: 'GENLED' },
  { versionNumber: '25.2.0', component: 'INTLED' },
  { versionNumber: '25.2.0', component: 'INVOIC' },
  { versionNumber: '25.2.0', component: 'PERCOS' },
  { versionNumber: '25.2.0', component: 'TAXLED' },
  { versionNumber: '25.2.0', component: 'JINSUI' },
  { versionNumber: '25.2.0', component: 'PAYLED' },
  { versionNumber: '25.2.0', component: 'DOCMAN' },
  { versionNumber: '25.2.0', component: 'SINWOF' },
  { versionNumber: '25.2.0', component: 'FIXASS' },
  { versionNumber: '25.2.0', component: 'BUSPLN' },
  { versionNumber: '25.2.0', component: 'GROCON' },
  { versionNumber: '25.2.0', component: 'CSHPLN' },
  { versionNumber: '25.2.0', component: 'FINCON' },
  { versionNumber: '25.2.0', component: 'KYRCON' },
  // Human Resources Components
  { versionNumber: '25.2.0', component: 'OSHA' },
  { versionNumber: '25.2.0', component: 'EMPSRV' },
  { versionNumber: '25.2.0', component: 'MATCCO' },
  { versionNumber: '25.2.0', component: 'NAINFE' },
  { versionNumber: '25.2.0', component: 'PERSON' },
  { versionNumber: '25.2.0', component: 'STRACO' },
  { versionNumber: '25.2.0', component: 'WRKSCH' },
  { versionNumber: '25.2.0', component: 'CAREER' },
  { versionNumber: '25.2.0', component: 'TRNADM' },
  { versionNumber: '25.2.0', component: 'TRNDEV' },
  { versionNumber: '25.2.0', component: 'RCRUIT' },
  { versionNumber: '25.2.0', component: 'EMPPAY' },
  { versionNumber: '25.2.0', component: 'TRVALL' },
  { versionNumber: '25.2.0', component: 'TRVEXP' },
  { versionNumber: '25.2.0', component: 'TIMCLO' },
  { versionNumber: '25.2.0', component: 'TIMMAN' },
  { versionNumber: '25.2.0', component: 'TIMREP' },
  { versionNumber: '25.2.0', component: 'COMPBE' },
  { versionNumber: '25.2.0', component: 'PAYINT' },
  // Supply Chain Components
  { versionNumber: '25.2.0', component: 'INVPLA' },
  { versionNumber: '25.2.0', component: 'SUPSCH' },
  { versionNumber: '25.2.0', component: 'DISCOM' },
  { versionNumber: '25.2.0', component: 'ORDER' },
  { versionNumber: '25.2.0', component: 'CUSSCH' },
  { versionNumber: '25.2.0', component: 'DISORD' },
  { versionNumber: '25.2.0', component: 'RENTAL' },
  { versionNumber: '25.2.0', component: 'EXPCTR' },
  { versionNumber: '25.2.0', component: 'DEMAND' },
  { versionNumber: '25.2.0', component: 'INVENT' },
  { versionNumber: '25.2.0', component: 'MPCCOM' },
  { versionNumber: '25.2.0', component: 'PARTCA' },
  { versionNumber: '25.2.0', component: 'RCEIPT' },
  { versionNumber: '25.2.0', component: 'SHIPOD' },
  { versionNumber: '25.2.0', component: 'SHPMNT' },
  { versionNumber: '25.2.0', component: 'WADACO' },
  { versionNumber: '25.2.0', component: 'RSVPCK' },
  { versionNumber: '25.2.0', component: 'TSPTAI' },
  { versionNumber: '25.2.0', component: 'ESSPRO' },
  { versionNumber: '25.2.0', component: 'PURCH' },
  { versionNumber: '25.2.0', component: 'RMCOM' },
  { versionNumber: '25.2.0', component: 'SRM' },
  { versionNumber: '25.2.0', component: 'ITS' },
  { versionNumber: '25.2.0', component: 'ORDSRV' },
  { versionNumber: '25.2.0', component: 'EMIPRO' },
  { versionNumber: '25.2.0', component: 'SUSINT' },
  // Service Management Components
  { versionNumber: '25.2.0', component: 'PCMSCI' },
  { versionNumber: '25.2.0', component: 'SERCAT' },
  { versionNumber: '25.2.0', component: 'SRVCON' },
  { versionNumber: '25.2.0', component: 'SRVQUO' },
  { versionNumber: '25.2.0', component: 'METINV' },
  { versionNumber: '25.2.0', component: 'GENUAC' },
  { versionNumber: '25.2.0', component: 'SRVBAS' },
  { versionNumber: '25.2.0', component: 'CALLC' },
  { versionNumber: '25.2.0', component: 'ESCHND' },
  { versionNumber: '25.2.0', component: 'SUPKEY' },
  { versionNumber: '25.2.0', component: 'MWO' },
  { versionNumber: '25.2.0', component: 'RECSRV' },
  { versionNumber: '25.2.0', component: 'REQMGT' },
  { versionNumber: '25.2.0', component: 'REQQUO' },
  { versionNumber: '25.2.0', component: 'SRVMOD' },
  { versionNumber: '25.2.0', component: 'SRVOBJ' },
  { versionNumber: '25.2.0', component: 'EVELOG' },
  { versionNumber: '25.2.0', component: 'SKLMGT' },
  { versionNumber: '25.2.0', component: 'WRKCON' },
  { versionNumber: '25.2.0', component: 'SRVAI' },
  { versionNumber: '25.2.0', component: 'KBMGT' },
  { versionNumber: '25.2.0', component: 'SRVCOT' },
  { versionNumber: '25.2.0', component: 'SRVCMP' },
  { versionNumber: '25.2.0', component: 'WRKTSK' },
  { versionNumber: '25.2.0', component: 'SVCSCH' },
  { versionNumber: '25.2.0', component: 'SRVTRN' },
  { versionNumber: '25.2.0', component: 'WRKAGR' },
  { versionNumber: '25.2.0', component: 'DRBASE' },
  { versionNumber: '25.2.0', component: 'CALCBB' },
  { versionNumber: '25.2.0', component: 'DOCBB' },
  { versionNumber: '25.2.0', component: 'EQUBB' },
  { versionNumber: '25.2.0', component: 'LINABB' },
  { versionNumber: '25.2.0', component: 'PCMBB' },
  { versionNumber: '25.2.0', component: 'SCBB' },
  { versionNumber: '25.2.0', component: 'XDIV' },
  // Project Management Components
  { versionNumber: '25.2.0', component: 'INDEMN' },
  { versionNumber: '25.2.0', component: 'CPMSCH' },
  { versionNumber: '25.2.0', component: 'PROJ' },
  { versionNumber: '25.2.0', component: 'PROJBF' },
  { versionNumber: '25.2.0', component: 'PRJREP' },
  { versionNumber: '25.2.0', component: 'JOBRM' },
  { versionNumber: '25.2.0', component: 'PROOPG' },
  { versionNumber: '25.2.0', component: 'PRJDEL' },
  { versionNumber: '25.2.0', component: 'PMRP' },
  { versionNumber: '25.2.0', component: 'RISK' },
  { versionNumber: '25.2.0', component: 'PDMCON' },
  { versionNumber: '25.2.0', component: 'SCHWRK' },
  { versionNumber: '25.2.0', component: 'PRJMSP' },
  { versionNumber: '25.2.0', component: 'APPPAY' },
  { versionNumber: '25.2.0', component: 'CONMGT' },
  { versionNumber: '25.2.0', component: 'SUBCON' },
  { versionNumber: '25.2.0', component: 'SUBVAL' },
  { versionNumber: '25.2.0', component: 'CHANGE' },
  { versionNumber: '25.2.0', component: 'CHANBB' },
  { versionNumber: '25.2.0', component: 'SUBCBB' },
  // CRM Components
  { versionNumber: '25.2.0', component: 'CRM' },
  { versionNumber: '25.2.0', component: 'RMPANL' },
  // Manufacturing Components
  { versionNumber: '25.2.0', component: 'MFGVIZ' },
  { versionNumber: '25.2.0', component: 'DOP' },
  { versionNumber: '25.2.0', component: 'COST' },
  { versionNumber: '25.2.0', component: 'ECOMAN' },
  { versionNumber: '25.2.0', component: 'CBS' },
  { versionNumber: '25.2.0', component: 'CBSINT' },
  { versionNumber: '25.2.0', component: 'CRP' },
  { versionNumber: '25.2.0', component: 'MASSCH' },
  { versionNumber: '25.2.0', component: 'MRP' },
  { versionNumber: '25.2.0', component: 'RRP' },
  { versionNumber: '25.2.0', component: 'ESTMAN' },
  { versionNumber: '25.2.0', component: 'ESTPRD' },
  { versionNumber: '25.2.0', component: 'QUAMAN' },
  { versionNumber: '25.2.0', component: 'TOOLMF' },
  { versionNumber: '25.2.0', component: 'TOOLEQ' },
  { versionNumber: '25.2.0', component: 'CHMGMT' },
  { versionNumber: '25.2.0', component: 'FMEA' },
  { versionNumber: '25.2.0', component: 'QUAAUD' },
  { versionNumber: '25.2.0', component: 'QUANCR' },
  { versionNumber: '25.2.0', component: 'DEFORD' },
  { versionNumber: '25.2.0', component: 'MSO' },
  { versionNumber: '25.2.0', component: 'MFGEXE' },
  { versionNumber: '25.2.0', component: 'MFGSTD' },
  { versionNumber: '25.2.0', component: 'ORDSTR' },
  { versionNumber: '25.2.0', component: 'SHPORD' },
  { versionNumber: '25.2.0', component: 'KANBAN' },
  { versionNumber: '25.2.0', component: 'PROSCH' },
  { versionNumber: '25.2.0', component: 'CFGBKO' },
  { versionNumber: '25.2.0', component: 'CFGCHR' },
  { versionNumber: '25.2.0', component: 'CFGRUL' },
  { versionNumber: '25.2.0', component: 'QUAFAI' },
  { versionNumber: '25.2.0', component: 'MRPSIM' },
  { versionNumber: '25.2.0', component: 'SHPOBB' },
  { versionNumber: '25.2.0', component: 'CFGBB' },
  { versionNumber: '25.2.0', component: 'SALBB' },
  { versionNumber: '25.2.0', component: 'PURBB' },
  // Asset Management Components
  { versionNumber: '25.2.0', component: 'MPBINT' },
  { versionNumber: '25.2.0', component: 'OPPLAN' },
  { versionNumber: '25.2.0', component: 'LINAST' },
  { versionNumber: '25.2.0', component: 'GISINT' },
  { versionNumber: '25.2.0', component: 'ASDTCL' },
  { versionNumber: '25.2.0', component: 'ASPCOM' },
  { versionNumber: '25.2.0', component: 'ASINSI' },
  { versionNumber: '25.2.0', component: 'MSCOM' },
  { versionNumber: '25.2.0', component: 'NATSTD' },
  { versionNumber: '25.2.0', component: 'PCERT' },
  { versionNumber: '25.2.0', component: 'VIM' },
  { versionNumber: '25.2.0', component: 'VIMFCA' },
  { versionNumber: '25.2.0', component: 'HMXCON' },
  { versionNumber: '25.2.0', component: 'HMXWSL' },
  { versionNumber: '25.2.0', component: 'CROMFG' },
  { versionNumber: '25.2.0', component: 'MROMFG' },
  { versionNumber: '25.2.0', component: 'SRVINV' },
  { versionNumber: '25.2.0', component: 'SRVAGR' },
  { versionNumber: '25.2.0', component: 'VIMMRO' },
  { versionNumber: '25.2.0', component: 'WSCOPE' },
  { versionNumber: '25.2.0', component: 'WOPS' },
  { versionNumber: '25.2.0', component: 'BOEXP' },
  { versionNumber: '25.2.0', component: 'EQUIP' },
  { versionNumber: '25.2.0', component: 'LOC' },
  { versionNumber: '25.2.0', component: 'PM' },
  { versionNumber: '25.2.0', component: 'PCMSTD' },
  { versionNumber: '25.2.0', component: 'PERISO' },
  { versionNumber: '25.2.0', component: 'PLIST' },
  { versionNumber: '25.2.0', component: 'SLA' },
  { versionNumber: '25.2.0', component: 'WO' },
  { versionNumber: '25.2.0', component: 'WOCFG' },
  { versionNumber: '25.2.0', component: 'MNTCM' },
  { versionNumber: '25.2.0', component: 'SIGOFF' },
  { versionNumber: '25.2.0', component: 'CMPCFG' },
  { versionNumber: '25.2.0', component: 'CMPUNT' },
  { versionNumber: '25.2.0', component: 'PLADES' },
  { versionNumber: '25.2.0', component: 'PLANAV' },
  { versionNumber: '25.2.0', component: 'FMECA' },
  { versionNumber: '25.2.0', component: 'ASPRED' },
  // Maintenix Components
  { versionNumber: '25.2.0', component: 'CFGMGR' },
  { versionNumber: '25.2.0', component: 'ADMON' },
  { versionNumber: '25.2.0', component: 'MXCORE' },
  { versionNumber: '25.2.0', component: 'MXTS' },
  { versionNumber: '25.2.0', component: 'LPSCH' },
  { versionNumber: '25.2.0', component: 'ADCOM' },
  { versionNumber: '25.2.0', component: 'FLMEXE' },
  { versionNumber: '25.2.0', component: 'FLOPS' },
  { versionNumber: '25.2.0', component: 'MXWC' },
  { versionNumber: '25.2.0', component: 'MXCMS' },
  { versionNumber: '25.2.0', component: 'MXMP' },
  { versionNumber: '25.2.0', component: 'MXEM' },
  { versionNumber: '25.2.0', component: 'MXDIAG' },
  { versionNumber: '25.2.0', component: 'MXMAT' },
  { versionNumber: '25.2.0', component: 'MXJM' },
  { versionNumber: '25.2.0', component: 'MXLP' },
  { versionNumber: '25.2.0', component: 'MXSC' },
  { versionNumber: '25.2.0', component: 'MXEL' },
  { versionNumber: '25.2.0', component: 'MXSP2K' },
  { versionNumber: '25.2.0', component: 'MXEXSC' },
  { versionNumber: '25.2.0', component: 'CFGVWR' },
  { versionNumber: '25.2.0', component: 'ADCON' },
  { versionNumber: '25.2.0', component: 'DISCOP' },
  { versionNumber: '25.2.0', component: 'FLM' },
  // Mobile Components
  { versionNumber: '25.2.0', component: 'FNDREM' },
  // Integration Components
  { versionNumber: '25.2.0', component: 'FSMAPP' },
  // AI Components
  { versionNumber: '25.2.0', component: 'DATSVC' },
  { versionNumber: '25.2.0', component: 'FNDGPT' },
  { versionNumber: '25.2.0', component: 'OPTI' },
  { versionNumber: '25.2.0', component: 'MLSRV' },
  { versionNumber: '25.2.0', component: 'FNDAGT' },
  // Sustainability Components
  { versionNumber: '25.2.0', component: 'KPIMGT' },
  { versionNumber: '25.2.0', component: 'SUSMGT' },
  { versionNumber: '25.2.0', component: 'KPIBDR' },
  { versionNumber: '25.2.0', component: 'EMSTD' },
  { versionNumber: '25.2.0', component: 'EMREP' },
  { versionNumber: '25.2.0', component: 'SUSBDR' },
  // Industry Lobby Components
  { versionNumber: '25.2.0', component: 'ECILOB' },
  { versionNumber: '25.2.0', component: 'INDLOB' },
  { versionNumber: '25.2.0', component: 'SMLOB' },
  { versionNumber: '25.2.0', component: 'MFLOB' },
  { versionNumber: '25.2.0', component: 'EURLOB' },
  { versionNumber: '25.2.0', component: 'ADLOB' },
  { versionNumber: '25.2.0', component: 'TCLOB' },
  // Foundation Components
  { versionNumber: '25.1.0', component: 'ACCRUL' },
  { versionNumber: '25.1.0', component: 'APPSRV' },
  { versionNumber: '25.1.0', component: 'ENTERP' },
  { versionNumber: '25.1.0', component: 'FNDADM' },
  { versionNumber: '25.1.0', component: 'FNDBAS' },
  { versionNumber: '25.1.0', component: 'FNDCOB' },
  { versionNumber: '25.1.0', component: 'FNDDEV' },
  { versionNumber: '25.1.0', component: 'FNDDSS' },
  { versionNumber: '25.1.0', component: 'FNDML' },
  { versionNumber: '25.1.0', component: 'FNDMOB' },
  { versionNumber: '25.1.0', component: 'FNDRRE' },
  { versionNumber: '25.1.0', component: 'FNDSCH' },
  { versionNumber: '25.1.0', component: 'FNDSCM' },
  { versionNumber: '25.1.0', component: 'FNDWF' },
  { versionNumber: '25.1.0', component: 'GENRES' },
  { versionNumber: '25.1.0', component: 'IOTCTR' },
  { versionNumber: '25.1.0', component: 'NTFYME' },
  { versionNumber: '25.1.0', component: 'PRIFS' },
  // Business Intelligence Components
  { versionNumber: '25.1.0', component: 'BIAXSV' },
  { versionNumber: '25.1.0', component: 'BIBASE' },
  { versionNumber: '25.1.0', component: 'BISERV' },
  { versionNumber: '25.1.0', component: 'ISTOOL' },
  { versionNumber: '25.1.0', component: 'UCFONT' },
  { versionNumber: '25.1.0', component: 'BACLI' },
  { versionNumber: '25.1.0', component: 'BRBASE' },
  { versionNumber: '25.1.0', component: 'PBIES' },
  // Analysis Models Components
  { versionNumber: '25.1.0', component: 'TMCAPL' },
  { versionNumber: '25.1.0', component: 'TMEAM' },
  { versionNumber: '25.1.0', component: 'TMEMPA' },
  { versionNumber: '25.1.0', component: 'TMINV' },
  { versionNumber: '25.1.0', component: 'TABMDL' },
  { versionNumber: '25.1.0', component: 'TABMFW' },
  { versionNumber: '25.1.0', component: 'TMCRM' },
  { versionNumber: '25.1.0', component: 'TMGC' },
  { versionNumber: '25.1.0', component: 'TMGL' },
  { versionNumber: '25.1.0', component: 'TMINMA' },
  { versionNumber: '25.1.0', component: 'TMPROC' },
  { versionNumber: '25.1.0', component: 'TMPROJ' },
  { versionNumber: '25.1.0', component: 'TMPRPE' },
  { versionNumber: '25.1.0', component: 'TMSALE' },
  { versionNumber: '25.1.0', component: 'TABMTM' },
  { versionNumber: '25.1.0', component: 'TMCONF' },
  { versionNumber: '25.1.0', component: 'TMCOBN' },
  { versionNumber: '25.1.0', component: 'TMRR' },
  { versionNumber: '25.1.0', component: 'AMFW' },
  { versionNumber: '25.1.0', component: 'DTSRC' },
  { versionNumber: '25.1.0', component: 'FNDTPI' },
  // Data Management Components
  { versionNumber: '25.1.0', component: 'FNDRPL' },
  { versionNumber: '25.1.0', component: 'DATMGT' },
  { versionNumber: '25.1.0', component: 'FNDCAT' },
  { versionNumber: '25.1.0', component: 'FNDMIG' },
  // Finance Components
  { versionNumber: '25.1.0', component: 'EREP' },
  { versionNumber: '25.1.0', component: 'GENLED' },
  { versionNumber: '25.1.0', component: 'INTLED' },
  { versionNumber: '25.1.0', component: 'INVOIC' },
  { versionNumber: '25.1.0', component: 'PERCOS' },
  { versionNumber: '25.1.0', component: 'TAXLED' },
  { versionNumber: '25.1.0', component: 'JINSUI' },
  { versionNumber: '25.1.0', component: 'PAYLED' },
  { versionNumber: '25.1.0', component: 'DOCMAN' },
  { versionNumber: '25.1.0', component: 'SINWOF' },
  { versionNumber: '25.1.0', component: 'FIXASS' },
  { versionNumber: '25.1.0', component: 'BUSPLN' },
  { versionNumber: '25.1.0', component: 'GROCON' },
  { versionNumber: '25.1.0', component: 'CSHPLN' },
  { versionNumber: '25.1.0', component: 'FINCON' },
  { versionNumber: '25.1.0', component: 'KYRCON' },
  // Human Resources Components
  { versionNumber: '25.1.0', component: 'OSHA' },
  { versionNumber: '25.1.0', component: 'EMPSRV' },
  { versionNumber: '25.1.0', component: 'MATCCO' },
  { versionNumber: '25.1.0', component: 'NAINFE' },
  { versionNumber: '25.1.0', component: 'PERSON' },
  { versionNumber: '25.1.0', component: 'STRACO' },
  { versionNumber: '25.1.0', component: 'WRKSCH' },
  { versionNumber: '25.1.0', component: 'CAREER' },
  { versionNumber: '25.1.0', component: 'TRNADM' },
  { versionNumber: '25.1.0', component: 'TRNDEV' },
  { versionNumber: '25.1.0', component: 'RCRUIT' },
  { versionNumber: '25.1.0', component: 'EMPPAY' },
  { versionNumber: '25.1.0', component: 'TRVALL' },
  { versionNumber: '25.1.0', component: 'TRVEXP' },
  { versionNumber: '25.1.0', component: 'TIMCLO' },
  { versionNumber: '25.1.0', component: 'TIMMAN' },
  { versionNumber: '25.1.0', component: 'TIMREP' },
  { versionNumber: '25.1.0', component: 'COMPBE' },
  { versionNumber: '25.1.0', component: 'PAYINT' },
  // Supply Chain Components
  { versionNumber: '25.1.0', component: 'INVPLA' },
  { versionNumber: '25.1.0', component: 'SUPSCH' },
  { versionNumber: '25.1.0', component: 'DISCOM' },
  { versionNumber: '25.1.0', component: 'ORDER' },
  { versionNumber: '25.1.0', component: 'CUSSCH' },
  { versionNumber: '25.1.0', component: 'DISORD' },
  { versionNumber: '25.1.0', component: 'RENTAL' },
  { versionNumber: '25.1.0', component: 'EXPCTR' },
  { versionNumber: '25.1.0', component: 'DEMAND' },
  { versionNumber: '25.1.0', component: 'INVENT' },
  { versionNumber: '25.1.0', component: 'MPCCOM' },
  { versionNumber: '25.1.0', component: 'PARTCA' },
  { versionNumber: '25.1.0', component: 'RCEIPT' },
  { versionNumber: '25.1.0', component: 'SHIPOD' },
  { versionNumber: '25.1.0', component: 'SHPMNT' },
  { versionNumber: '25.1.0', component: 'WADACO' },
  { versionNumber: '25.1.0', component: 'RSVPCK' },
  { versionNumber: '25.1.0', component: 'TSPTAI' },
  { versionNumber: '25.1.0', component: 'ESSPRO' },
  { versionNumber: '25.1.0', component: 'PURCH' },
  { versionNumber: '25.1.0', component: 'RMCOM' },
  { versionNumber: '25.1.0', component: 'SRM' },
  { versionNumber: '25.1.0', component: 'ITS' },
  { versionNumber: '25.1.0', component: 'ORDSRV' },
  { versionNumber: '25.1.0', component: 'EMIPRO' },
  { versionNumber: '25.1.0', component: 'SUSINT' },
  // Service Management Components
  { versionNumber: '25.1.0', component: 'PCMSCI' },
  { versionNumber: '25.1.0', component: 'SERCAT' },
  { versionNumber: '25.1.0', component: 'SRVCON' },
  { versionNumber: '25.1.0', component: 'SRVQUO' },
  { versionNumber: '25.1.0', component: 'METINV' },
  { versionNumber: '25.1.0', component: 'GENUAC' },
  { versionNumber: '25.1.0', component: 'SRVBAS' },
  { versionNumber: '25.1.0', component: 'CALLC' },
  { versionNumber: '25.1.0', component: 'ESCHND' },
  { versionNumber: '25.1.0', component: 'SUPKEY' },
  { versionNumber: '25.1.0', component: 'MWO' },
  { versionNumber: '25.1.0', component: 'RECSRV' },
  { versionNumber: '25.1.0', component: 'REQMGT' },
  { versionNumber: '25.1.0', component: 'REQQUO' },
  { versionNumber: '25.1.0', component: 'SRVMOD' },
  { versionNumber: '25.1.0', component: 'SRVOBJ' },
  { versionNumber: '25.1.0', component: 'EVELOG' },
  { versionNumber: '25.1.0', component: 'SKLMGT' },
  { versionNumber: '25.1.0', component: 'WRKCON' },
  { versionNumber: '25.1.0', component: 'SRVAI' },
  { versionNumber: '25.1.0', component: 'KBMGT' },
  { versionNumber: '25.1.0', component: 'SRVCOT' },
  { versionNumber: '25.1.0', component: 'SRVCMP' },
  { versionNumber: '25.1.0', component: 'WRKTSK' },
  { versionNumber: '25.1.0', component: 'SVCSCH' },
  { versionNumber: '25.1.0', component: 'SRVTRN' },
  { versionNumber: '25.1.0', component: 'WRKAGR' },
  { versionNumber: '25.1.0', component: 'DRBASE' },
  { versionNumber: '25.1.0', component: 'CALCBB' },
  { versionNumber: '25.1.0', component: 'DOCBB' },
  { versionNumber: '25.1.0', component: 'EQUBB' },
  { versionNumber: '25.1.0', component: 'LINABB' },
  { versionNumber: '25.1.0', component: 'PCMBB' },
  { versionNumber: '25.1.0', component: 'SCBB' },
  { versionNumber: '25.1.0', component: 'XDIV' },
  // Project Management Components
  { versionNumber: '25.1.0', component: 'INDEMN' },
  { versionNumber: '25.1.0', component: 'CPMSCH' },
  { versionNumber: '25.1.0', component: 'PROJ' },
  { versionNumber: '25.1.0', component: 'PROJBF' },
  { versionNumber: '25.1.0', component: 'PRJREP' },
  { versionNumber: '25.1.0', component: 'JOBRM' },
  { versionNumber: '25.1.0', component: 'PROOPG' },
  { versionNumber: '25.1.0', component: 'PRJDEL' },
  { versionNumber: '25.1.0', component: 'PMRP' },
  { versionNumber: '25.1.0', component: 'RISK' },
  { versionNumber: '25.1.0', component: 'PDMCON' },
  { versionNumber: '25.1.0', component: 'SCHWRK' },
  { versionNumber: '25.1.0', component: 'PRJMSP' },
  { versionNumber: '25.1.0', component: 'APPPAY' },
  { versionNumber: '25.1.0', component: 'CONMGT' },
  { versionNumber: '25.1.0', component: 'SUBCON' },
  { versionNumber: '25.1.0', component: 'SUBVAL' },
  { versionNumber: '25.1.0', component: 'CHANGE' },
  { versionNumber: '25.1.0', component: 'CHANBB' },
  { versionNumber: '25.1.0', component: 'SUBCBB' },
  // CRM Components
  { versionNumber: '25.1.0', component: 'CRM' },
  { versionNumber: '25.1.0', component: 'RMPANL' },
  // Manufacturing Components
  { versionNumber: '25.1.0', component: 'MFGVIZ' },
  { versionNumber: '25.1.0', component: 'DOP' },
  { versionNumber: '25.1.0', component: 'COST' },
  { versionNumber: '25.1.0', component: 'ECOMAN' },
  { versionNumber: '25.1.0', component: 'CBS' },
  { versionNumber: '25.1.0', component: 'CBSINT' },
  { versionNumber: '25.1.0', component: 'CRP' },
  { versionNumber: '25.1.0', component: 'MASSCH' },
  { versionNumber: '25.1.0', component: 'MRP' },
  { versionNumber: '25.1.0', component: 'RRP' },
  { versionNumber: '25.1.0', component: 'ESTMAN' },
  { versionNumber: '25.1.0', component: 'ESTPRD' },
  { versionNumber: '25.1.0', component: 'QUAMAN' },
  { versionNumber: '25.1.0', component: 'TOOLMF' },
  { versionNumber: '25.1.0', component: 'TOOLEQ' },
  { versionNumber: '25.1.0', component: 'CHMGMT' },
  { versionNumber: '25.1.0', component: 'FMEA' },
  { versionNumber: '25.1.0', component: 'QUAAUD' },
  { versionNumber: '25.1.0', component: 'QUANCR' },
  { versionNumber: '25.1.0', component: 'DEFORD' },
  { versionNumber: '25.1.0', component: 'MSO' },
  { versionNumber: '25.1.0', component: 'MFGEXE' },
  { versionNumber: '25.1.0', component: 'MFGSTD' },
  { versionNumber: '25.1.0', component: 'ORDSTR' },
  { versionNumber: '25.1.0', component: 'SHPORD' },
  { versionNumber: '25.1.0', component: 'KANBAN' },
  { versionNumber: '25.1.0', component: 'PROSCH' },
  { versionNumber: '25.1.0', component: 'CFGBKO' },
  { versionNumber: '25.1.0', component: 'CFGCHR' },
  { versionNumber: '25.1.0', component: 'CFGRUL' },
  { versionNumber: '25.1.0', component: 'QUAFAI' },
  { versionNumber: '25.1.0', component: 'MRPSIM' },
  { versionNumber: '25.1.0', component: 'SHPOBB' },
  { versionNumber: '25.1.0', component: 'CFGBB' },
  { versionNumber: '25.1.0', component: 'SALBB' },
  { versionNumber: '25.1.0', component: 'PURBB' },
  // Asset Management Components
  { versionNumber: '25.1.0', component: 'MPBINT' },
  { versionNumber: '25.1.0', component: 'OPPLAN' },
  { versionNumber: '25.1.0', component: 'LINAST' },
  { versionNumber: '25.1.0', component: 'GISINT' },
  { versionNumber: '25.1.0', component: 'ASDTCL' },
  { versionNumber: '25.1.0', component: 'ASPCOM' },
  { versionNumber: '25.1.0', component: 'ASINSI' },
  { versionNumber: '25.1.0', component: 'MSCOM' },
  { versionNumber: '25.1.0', component: 'NATSTD' },
  { versionNumber: '25.1.0', component: 'PCERT' },
  { versionNumber: '25.1.0', component: 'VIM' },
  { versionNumber: '25.1.0', component: 'VIMFCA' },
  { versionNumber: '25.1.0', component: 'HMXCON' },
  { versionNumber: '25.1.0', component: 'HMXWSL' },
  { versionNumber: '25.1.0', component: 'CROMFG' },
  { versionNumber: '25.1.0', component: 'MROMFG' },
  { versionNumber: '25.1.0', component: 'SRVINV' },
  { versionNumber: '25.1.0', component: 'SRVAGR' },
  { versionNumber: '25.1.0', component: 'VIMMRO' },
  { versionNumber: '25.1.0', component: 'WSCOPE' },
  { versionNumber: '25.1.0', component: 'WOPS' },
  { versionNumber: '25.1.0', component: 'BOEXP' },
  { versionNumber: '25.1.0', component: 'EQUIP' },
  { versionNumber: '25.1.0', component: 'LOC' },
  { versionNumber: '25.1.0', component: 'PM' },
  { versionNumber: '25.1.0', component: 'PCMSTD' },
  { versionNumber: '25.1.0', component: 'PERISO' },
  { versionNumber: '25.1.0', component: 'PLIST' },
  { versionNumber: '25.1.0', component: 'SLA' },
  { versionNumber: '25.1.0', component: 'WO' },
  { versionNumber: '25.1.0', component: 'WOCFG' },
  { versionNumber: '25.1.0', component: 'MNTCM' },
  { versionNumber: '25.1.0', component: 'SIGOFF' },
  { versionNumber: '25.1.0', component: 'CMPCFG' },
  { versionNumber: '25.1.0', component: 'CMPUNT' },
  { versionNumber: '25.1.0', component: 'PLADES' },
  { versionNumber: '25.1.0', component: 'PLANAV' },
  { versionNumber: '25.1.0', component: 'FMECA' },
  { versionNumber: '25.1.0', component: 'ASPRED' },
  // Maintenix Components
  { versionNumber: '25.1.0', component: 'CFGMGR' },
  { versionNumber: '25.1.0', component: 'ADMON' },
  { versionNumber: '25.1.0', component: 'MXCORE' },
  { versionNumber: '25.1.0', component: 'MXTS' },
  { versionNumber: '25.1.0', component: 'LPSCH' },
  { versionNumber: '25.1.0', component: 'ADCOM' },
  { versionNumber: '25.1.0', component: 'FLMEXE' },
  { versionNumber: '25.1.0', component: 'FLOPS' },
  { versionNumber: '25.1.0', component: 'MXWC' },
  { versionNumber: '25.1.0', component: 'MXCMS' },
  { versionNumber: '25.1.0', component: 'MXMP' },
  { versionNumber: '25.1.0', component: 'MXEM' },
  { versionNumber: '25.1.0', component: 'MXDIAG' },
  { versionNumber: '25.1.0', component: 'MXMAT' },
  { versionNumber: '25.1.0', component: 'MXJM' },
  { versionNumber: '25.1.0', component: 'MXLP' },
  { versionNumber: '25.1.0', component: 'MXSC' },
  { versionNumber: '25.1.0', component: 'MXEL' },
  { versionNumber: '25.1.0', component: 'MXSP2K' },
  { versionNumber: '25.1.0', component: 'MXEXSC' },
  { versionNumber: '25.1.0', component: 'CFGVWR' },
  { versionNumber: '25.1.0', component: 'ADCON' },
  { versionNumber: '25.1.0', component: 'DISCOP' },
  { versionNumber: '25.1.0', component: 'FLM' },
  // Mobile Components
  { versionNumber: '25.1.0', component: 'FNDREM' },
  // Integration Components
  { versionNumber: '25.1.0', component: 'FSMAPP' },
  // AI Components
  { versionNumber: '25.1.0', component: 'DATSVC' },
  { versionNumber: '25.1.0', component: 'FNDGPT' },
  { versionNumber: '25.1.0', component: 'OPTI' },
  { versionNumber: '25.1.0', component: 'MLSRV' },
  { versionNumber: '25.1.0', component: 'FNDAGT' },
  // Sustainability Components
  { versionNumber: '25.1.0', component: 'KPIMGT' },
  { versionNumber: '25.1.0', component: 'SUSMGT' },
  { versionNumber: '25.1.0', component: 'KPIBDR' },
  { versionNumber: '25.1.0', component: 'EMSTD' },
  { versionNumber: '25.1.0', component: 'EMREP' },
  { versionNumber: '25.1.0', component: 'SUSBDR' },
  // Industry Lobby Components
  { versionNumber: '25.1.0', component: 'ECILOB' },
  { versionNumber: '25.1.0', component: 'INDLOB' },
  { versionNumber: '25.1.0', component: 'SMLOB' },
  { versionNumber: '25.1.0', component: 'MFLOB' },
  { versionNumber: '25.1.0', component: 'EURLOB' },
  { versionNumber: '25.1.0', component: 'ADLOB' },
  { versionNumber: '25.1.0', component: 'TCLOB' }
];

// Verify the array is loaded correctly
console.log(`[componentPerVersion.ts] Module loaded with ${COMPONENT_PER_VERSION.length} static components`);
if (COMPONENT_PER_VERSION.length === 0) {
  console.error('[componentPerVersion.ts] ⚠️  CRITICAL ERROR: Static COMPONENT_PER_VERSION array is EMPTY!');
}

/**
 * Helper function to get all components for a specific version
 */
export function getComponentsForVersion(versionNumber: string): string[] {
  return COMPONENT_PER_VERSION
    .filter(entry => entry.versionNumber === versionNumber)
    .map(entry => entry.component);
}

/**
 * Helper function to check if a component exists in a specific version
 */
export function isComponentInVersion(component: string, versionNumber: string): boolean {
  return COMPONENT_PER_VERSION.some(
    entry => entry.component === component && entry.versionNumber === versionNumber
  );
}

/**
 * Helper function to get all component-version mappings for a specific version
 */
export function getComponentsByVersion(versionNumber: string): ComponentPerVersion[] {
  console.log(`[getComponentsByVersion] ==================== START ====================`);
  console.log(`[getComponentsByVersion] Looking for components in version: "${versionNumber}"`);
  console.log(`[getComponentsByVersion] Static array has ${COMPONENT_PER_VERSION.length} entries`);
  
  // Always check what static data would return
  const staticFiltered = COMPONENT_PER_VERSION.filter(entry => entry.versionNumber === versionNumber);
  console.log(`[getComponentsByVersion] Static data would return ${staticFiltered.length} components`);
  
  // Check localStorage first for runtime changes (new versions created via Release Wizard)
  const localStorageData = localStorage.getItem('componentPerVersion');
  
  if (localStorageData) {
    try {
      const allMappings: ComponentPerVersion[] = JSON.parse(localStorageData);
      console.log(`[getComponentsByVersion] Found ${allMappings.length} total mappings in localStorage`);
      
      // Get unique versions in localStorage
      const versions = [...new Set(allMappings.map(m => m.versionNumber))];
      console.log(`[getComponentsByVersion] Versions in localStorage: ${versions.join(', ')}`);
      
      const filtered = allMappings.filter(entry => entry.versionNumber === versionNumber);
      console.log(`[getComponentsByVersion] localStorage returned ${filtered.length} components for version ${versionNumber}`);
      console.log(`[getComponentsByVersion] ==================== END (localStorage) ====================`);
      return filtered;
    } catch (e) {
      console.error('[getComponentsByVersion] Error parsing componentPerVersion from localStorage:', e);
      console.log('[getComponentsByVersion] Falling back to static data due to error');
    }
  } else {
    // Initialize localStorage with static data if it doesn't exist
    console.log('[getComponentsByVersion] localStorage is empty, initializing with static data');
    console.log(`[getComponentsByVersion] Initializing with ${COMPONENT_PER_VERSION.length} entries`);
    try {
      localStorage.setItem('componentPerVersion', JSON.stringify(COMPONENT_PER_VERSION));
      console.log('[getComponentsByVersion] Successfully initialized localStorage');
    } catch (e) {
      console.error('Error initializing componentPerVersion in localStorage:', e);
    }
  }
  
  // Fallback to static data
  console.log(`[getComponentsByVersion] Returning ${staticFiltered.length} components from static data`);
  console.log(`[getComponentsByVersion] ==================== END (static) ====================`);
  return staticFiltered;
}