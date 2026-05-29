# Mock database tables

Mock-data substitute for the real database in v1, per the PRD §3 "Tables file" glossary entry.

Each `## <name>` heading begins a table; column names come from the header row of the markdown table that follows. The repository reader treats every non-separator row as a record.

**Source provenance.**
- `customer_entitlement` rows derived from `_bmad-output/customer_entitlement.ts` (5 customers / 17 entitlements).
- `component_per_version` rows derived from `_bmad-output/component_per_version.ts` (288 components × 2 versions = 576 rows).
- `component_per_sku` rows derived from `_bmad-output/component_per_sku.ts` (~430 mappings × 2 versions).

**Version normalization (D-17).** Source `customer_entitlement.currentVersion` used codenames `25R1` / `25R2`. To support direct string equality joins with `component_per_version.version` and `component_per_sku.versions`, those values are stored here as `25.1.0` and `25.2.0` respectively.

**Solution Set identity (D-6).** `solution_set_id` and `solution_set_name` columns are derived from the source `entitlement.solutionSet` string. Mapping:

| Source `solutionSet`            | `solution_set_id`                  | `solution_set_name`             |
|---------------------------------|------------------------------------|----------------------------------|
| Manufacturing                   | IFS-MANUFACTURING                  | Manufacturing                    |
| Service Industries              | IFS-SERVICE-INDUSTRIES             | Service Industries               |
| Energy, Utilities & Resources   | IFS-ENERGY-UTILITIES-RESOURCES     | Energy, Utilities & Resources    |
| Construction & Engineering      | IFS-CONSTRUCTION-ENGINEERING       | Construction & Engineering       |

## customer_entitlement

| customer_id | sku_id     | sku_version | status  | activated_date | expiry_date | solution_set_id                  | solution_set_name              |
|-------------|------------|-------------|---------|----------------|-------------|----------------------------------|--------------------------------|
| CUST-001    | IC10000    | 25.2.0      | Active  | 2024-01-15     | 2025-01-15  | IFS-MANUFACTURING                | Manufacturing                  |
| CUST-001    | IC10100    | 25.2.0      | Active  | 2024-01-15     | 2025-01-15  | IFS-MANUFACTURING                | Manufacturing                  |
| CUST-001    | IC12000    | 25.2.0      | Active  | 2024-01-15     | 2025-01-15  | IFS-MANUFACTURING                | Manufacturing                  |
| CUST-002    | IC10000    | 25.1.0      | Active  | 2024-02-01     | 2025-02-01  | IFS-SERVICE-INDUSTRIES           | Service Industries             |
| CUST-002    | IC12400    | 25.1.0      | Active  | 2024-02-01     | 2025-02-01  | IFS-SERVICE-INDUSTRIES           | Service Industries             |
| CUST-003    | IC10000    | 25.1.0      | Active  | 2024-05-12     | 2025-05-12  | IFS-MANUFACTURING                | Manufacturing                  |
| CUST-003    | IC12308    | 25.1.0      | Active  | 2024-05-12     | 2025-05-12  | IFS-MANUFACTURING                | Manufacturing                  |
| CUST-003    | IC12801    | 25.1.0      | Active  | 2024-05-12     | 2025-05-12  | IFS-MANUFACTURING                | Manufacturing                  |
| CUST-004    | IC10000    | 25.2.0      | Pending | 2024-12-15     | 2025-12-15  | IFS-ENERGY-UTILITIES-RESOURCES   | Energy, Utilities & Resources  |
| CUST-004    | IC12407    | 25.2.0      | Pending | 2024-12-15     | 2025-12-15  | IFS-ENERGY-UTILITIES-RESOURCES   | Energy, Utilities & Resources  |
| CUST-004    | IC12912    | 25.2.0      | Pending | 2024-12-15     | 2025-12-15  | IFS-ENERGY-UTILITIES-RESOURCES   | Energy, Utilities & Resources  |
| CUST-004    | IC-CS1109  | 25.2.0      | Pending | 2024-12-15     | 2025-12-15  | IFS-ENERGY-UTILITIES-RESOURCES   | Energy, Utilities & Resources  |
| CUST-005    | IC10000    | 25.2.0      | Pending | 2024-12-18     | 2025-12-18  | IFS-CONSTRUCTION-ENGINEERING     | Construction & Engineering     |
| CUST-005    | IC12502    | 25.2.0      | Pending | 2024-12-18     | 2025-12-18  | IFS-CONSTRUCTION-ENGINEERING     | Construction & Engineering     |
| CUST-005    | IC12504    | 25.2.0      | Pending | 2024-12-18     | 2025-12-18  | IFS-CONSTRUCTION-ENGINEERING     | Construction & Engineering     |
| CUST-005    | IC12506    | 25.2.0      | Pending | 2024-12-18     | 2025-12-18  | IFS-CONSTRUCTION-ENGINEERING     | Construction & Engineering     |
| CUST-005    | IC-CS1109  | 25.2.0      | Pending | 2024-12-18     | 2025-12-18  | IFS-CONSTRUCTION-ENGINEERING     | Construction & Engineering     |

## component_per_version

| version | code   |
|---------|--------|
| 25.2.0  | ACCRUL |
| 25.2.0  | APPSRV |
| 25.2.0  | ENTERP |
| 25.2.0  | FNDADM |
| 25.2.0  | FNDBAS |
| 25.2.0  | FNDCOB |
| 25.2.0  | FNDDEV |
| 25.2.0  | FNDDSS |
| 25.2.0  | FNDML  |
| 25.2.0  | FNDMOB |
| 25.2.0  | FNDRRE |
| 25.2.0  | FNDSCH |
| 25.2.0  | FNDSCM |
| 25.2.0  | FNDWF  |
| 25.2.0  | GENRES |
| 25.2.0  | IOTCTR |
| 25.2.0  | NTFYME |
| 25.2.0  | PRIFS  |
| 25.2.0  | BIAXSV |
| 25.2.0  | BIBASE |
| 25.2.0  | BISERV |
| 25.2.0  | ISTOOL |
| 25.2.0  | UCFONT |
| 25.2.0  | BACLI  |
| 25.2.0  | BRBASE |
| 25.2.0  | PBIES  |
| 25.2.0  | TMCAPL |
| 25.2.0  | TMEAM  |
| 25.2.0  | TMEMPA |
| 25.2.0  | TMINV  |
| 25.2.0  | TABMDL |
| 25.2.0  | TABMFW |
| 25.2.0  | TMCRM  |
| 25.2.0  | TMGC   |
| 25.2.0  | TMGL   |
| 25.2.0  | TMINMA |
| 25.2.0  | TMPROC |
| 25.2.0  | TMPROJ |
| 25.2.0  | TMPRPE |
| 25.2.0  | TMSALE |
| 25.2.0  | TABMTM |
| 25.2.0  | TMCONF |
| 25.2.0  | TMCOBN |
| 25.2.0  | TMRR   |
| 25.2.0  | AMFW   |
| 25.2.0  | DTSRC  |
| 25.2.0  | FNDTPI |
| 25.2.0  | FNDRPL |
| 25.2.0  | DATMGT |
| 25.2.0  | FNDCAT |
| 25.2.0  | FNDMIG |
| 25.2.0  | EREP   |
| 25.2.0  | GENLED |
| 25.2.0  | INTLED |
| 25.2.0  | INVOIC |
| 25.2.0  | PERCOS |
| 25.2.0  | TAXLED |
| 25.2.0  | JINSUI |
| 25.2.0  | PAYLED |
| 25.2.0  | DOCMAN |
| 25.2.0  | SINWOF |
| 25.2.0  | FIXASS |
| 25.2.0  | BUSPLN |
| 25.2.0  | GROCON |
| 25.2.0  | CSHPLN |
| 25.2.0  | FINCON |
| 25.2.0  | KYRCON |
| 25.2.0  | OSHA   |
| 25.2.0  | EMPSRV |
| 25.2.0  | MATCCO |
| 25.2.0  | NAINFE |
| 25.2.0  | PERSON |
| 25.2.0  | STRACO |
| 25.2.0  | WRKSCH |
| 25.2.0  | CAREER |
| 25.2.0  | TRNADM |
| 25.2.0  | TRNDEV |
| 25.2.0  | RCRUIT |
| 25.2.0  | EMPPAY |
| 25.2.0  | TRVALL |
| 25.2.0  | TRVEXP |
| 25.2.0  | TIMCLO |
| 25.2.0  | TIMMAN |
| 25.2.0  | TIMREP |
| 25.2.0  | COMPBE |
| 25.2.0  | PAYINT |
| 25.2.0  | INVPLA |
| 25.2.0  | SUPSCH |
| 25.2.0  | DISCOM |
| 25.2.0  | ORDER  |
| 25.2.0  | CUSSCH |
| 25.2.0  | DISORD |
| 25.2.0  | RENTAL |
| 25.2.0  | EXPCTR |
| 25.2.0  | DEMAND |
| 25.2.0  | INVENT |
| 25.2.0  | MPCCOM |
| 25.2.0  | PARTCA |
| 25.2.0  | RCEIPT |
| 25.2.0  | SHIPOD |
| 25.2.0  | SHPMNT |
| 25.2.0  | WADACO |
| 25.2.0  | RSVPCK |
| 25.2.0  | TSPTAI |
| 25.2.0  | ESSPRO |
| 25.2.0  | PURCH  |
| 25.2.0  | RMCOM  |
| 25.2.0  | SRM    |
| 25.2.0  | ITS    |
| 25.2.0  | ORDSRV |
| 25.2.0  | EMIPRO |
| 25.2.0  | SUSINT |
| 25.2.0  | PCMSCI |
| 25.2.0  | SERCAT |
| 25.2.0  | SRVCON |
| 25.2.0  | SRVQUO |
| 25.2.0  | METINV |
| 25.2.0  | GENUAC |
| 25.2.0  | SRVBAS |
| 25.2.0  | CALLC  |
| 25.2.0  | ESCHND |
| 25.2.0  | SUPKEY |
| 25.2.0  | MWO    |
| 25.2.0  | RECSRV |
| 25.2.0  | REQMGT |
| 25.2.0  | REQQUO |
| 25.2.0  | SRVMOD |
| 25.2.0  | SRVOBJ |
| 25.2.0  | EVELOG |
| 25.2.0  | SKLMGT |
| 25.2.0  | WRKCON |
| 25.2.0  | SRVAI  |
| 25.2.0  | KBMGT  |
| 25.2.0  | SRVCOT |
| 25.2.0  | SRVCMP |
| 25.2.0  | WRKTSK |
| 25.2.0  | SVCSCH |
| 25.2.0  | SRVTRN |
| 25.2.0  | WRKAGR |
| 25.2.0  | DRBASE |
| 25.2.0  | CALCBB |
| 25.2.0  | DOCBB  |
| 25.2.0  | EQUBB  |
| 25.2.0  | LINABB |
| 25.2.0  | PCMBB  |
| 25.2.0  | SCBB   |
| 25.2.0  | XDIV   |
| 25.2.0  | INDEMN |
| 25.2.0  | CPMSCH |
| 25.2.0  | PROJ   |
| 25.2.0  | PROJBF |
| 25.2.0  | PRJREP |
| 25.2.0  | JOBRM  |
| 25.2.0  | PROOPG |
| 25.2.0  | PRJDEL |
| 25.2.0  | PMRP   |
| 25.2.0  | RISK   |
| 25.2.0  | PDMCON |
| 25.2.0  | SCHWRK |
| 25.2.0  | PRJMSP |
| 25.2.0  | APPPAY |
| 25.2.0  | CONMGT |
| 25.2.0  | SUBCON |
| 25.2.0  | SUBVAL |
| 25.2.0  | CHANGE |
| 25.2.0  | CHANBB |
| 25.2.0  | SUBCBB |
| 25.2.0  | CRM    |
| 25.2.0  | RMPANL |
| 25.2.0  | MFGVIZ |
| 25.2.0  | DOP    |
| 25.2.0  | COST   |
| 25.2.0  | ECOMAN |
| 25.2.0  | CBS    |
| 25.2.0  | CBSINT |
| 25.2.0  | CRP    |
| 25.2.0  | MASSCH |
| 25.2.0  | MRP    |
| 25.2.0  | RRP    |
| 25.2.0  | ESTMAN |
| 25.2.0  | ESTPRD |
| 25.2.0  | QUAMAN |
| 25.2.0  | TOOLMF |
| 25.2.0  | TOOLEQ |
| 25.2.0  | CHMGMT |
| 25.2.0  | FMEA   |
| 25.2.0  | QUAAUD |
| 25.2.0  | QUANCR |
| 25.2.0  | DEFORD |
| 25.2.0  | MSO    |
| 25.2.0  | MFGEXE |
| 25.2.0  | MFGSTD |
| 25.2.0  | ORDSTR |
| 25.2.0  | SHPORD |
| 25.2.0  | KANBAN |
| 25.2.0  | PROSCH |
| 25.2.0  | CFGBKO |
| 25.2.0  | CFGCHR |
| 25.2.0  | CFGRUL |
| 25.2.0  | QUAFAI |
| 25.2.0  | MRPSIM |
| 25.2.0  | SHPOBB |
| 25.2.0  | CFGBB  |
| 25.2.0  | SALBB  |
| 25.2.0  | PURBB  |
| 25.2.0  | MPBINT |
| 25.2.0  | OPPLAN |
| 25.2.0  | LINAST |
| 25.2.0  | GISINT |
| 25.2.0  | ASDTCL |
| 25.2.0  | ASPCOM |
| 25.2.0  | ASINSI |
| 25.2.0  | MSCOM  |
| 25.2.0  | NATSTD |
| 25.2.0  | PCERT  |
| 25.2.0  | VIM    |
| 25.2.0  | VIMFCA |
| 25.2.0  | HMXCON |
| 25.2.0  | HMXWSL |
| 25.2.0  | CROMFG |
| 25.2.0  | MROMFG |
| 25.2.0  | SRVINV |
| 25.2.0  | SRVAGR |
| 25.2.0  | VIMMRO |
| 25.2.0  | WSCOPE |
| 25.2.0  | WOPS   |
| 25.2.0  | BOEXP  |
| 25.2.0  | EQUIP  |
| 25.2.0  | LOC    |
| 25.2.0  | PM     |
| 25.2.0  | PCMSTD |
| 25.2.0  | PERISO |
| 25.2.0  | PLIST  |
| 25.2.0  | SLA    |
| 25.2.0  | WO     |
| 25.2.0  | WOCFG  |
| 25.2.0  | MNTCM  |
| 25.2.0  | SIGOFF |
| 25.2.0  | CMPCFG |
| 25.2.0  | CMPUNT |
| 25.2.0  | PLADES |
| 25.2.0  | PLANAV |
| 25.2.0  | FMECA  |
| 25.2.0  | ASPRED |
| 25.2.0  | CFGMGR |
| 25.2.0  | ADMON  |
| 25.2.0  | MXCORE |
| 25.2.0  | MXTS   |
| 25.2.0  | LPSCH  |
| 25.2.0  | ADCOM  |
| 25.2.0  | FLMEXE |
| 25.2.0  | FLOPS  |
| 25.2.0  | MXWC   |
| 25.2.0  | MXCMS  |
| 25.2.0  | MXMP   |
| 25.2.0  | MXEM   |
| 25.2.0  | MXDIAG |
| 25.2.0  | MXMAT  |
| 25.2.0  | MXJM   |
| 25.2.0  | MXLP   |
| 25.2.0  | MXSC   |
| 25.2.0  | MXEL   |
| 25.2.0  | MXSP2K |
| 25.2.0  | MXEXSC |
| 25.2.0  | CFGVWR |
| 25.2.0  | ADCON  |
| 25.2.0  | DISCOP |
| 25.2.0  | FLM    |
| 25.2.0  | FNDREM |
| 25.2.0  | FSMAPP |
| 25.2.0  | DATSVC |
| 25.2.0  | FNDGPT |
| 25.2.0  | OPTI   |
| 25.2.0  | MLSRV  |
| 25.2.0  | FNDAGT |
| 25.2.0  | KPIMGT |
| 25.2.0  | SUSMGT |
| 25.2.0  | KPIBDR |
| 25.2.0  | EMSTD  |
| 25.2.0  | EMREP  |
| 25.2.0  | SUSBDR |
| 25.2.0  | ECILOB |
| 25.2.0  | INDLOB |
| 25.2.0  | SMLOB  |
| 25.2.0  | MFLOB  |
| 25.2.0  | EURLOB |
| 25.2.0  | ADLOB  |
| 25.2.0  | TCLOB  |
| 25.1.0  | ACCRUL |
| 25.1.0  | APPSRV |
| 25.1.0  | ENTERP |
| 25.1.0  | FNDADM |
| 25.1.0  | FNDBAS |
| 25.1.0  | FNDCOB |
| 25.1.0  | FNDDEV |
| 25.1.0  | FNDDSS |
| 25.1.0  | FNDML  |
| 25.1.0  | FNDMOB |
| 25.1.0  | FNDRRE |
| 25.1.0  | FNDSCH |
| 25.1.0  | FNDSCM |
| 25.1.0  | FNDWF  |
| 25.1.0  | GENRES |
| 25.1.0  | IOTCTR |
| 25.1.0  | NTFYME |
| 25.1.0  | PRIFS  |
| 25.1.0  | BIAXSV |
| 25.1.0  | BIBASE |
| 25.1.0  | BISERV |
| 25.1.0  | ISTOOL |
| 25.1.0  | UCFONT |
| 25.1.0  | BACLI  |
| 25.1.0  | BRBASE |
| 25.1.0  | PBIES  |
| 25.1.0  | TMCAPL |
| 25.1.0  | TMEAM  |
| 25.1.0  | TMEMPA |
| 25.1.0  | TMINV  |
| 25.1.0  | TABMDL |
| 25.1.0  | TABMFW |
| 25.1.0  | TMCRM  |
| 25.1.0  | TMGC   |
| 25.1.0  | TMGL   |
| 25.1.0  | TMINMA |
| 25.1.0  | TMPROC |
| 25.1.0  | TMPROJ |
| 25.1.0  | TMPRPE |
| 25.1.0  | TMSALE |
| 25.1.0  | TABMTM |
| 25.1.0  | TMCONF |
| 25.1.0  | TMCOBN |
| 25.1.0  | TMRR   |
| 25.1.0  | AMFW   |
| 25.1.0  | DTSRC  |
| 25.1.0  | FNDTPI |
| 25.1.0  | FNDRPL |
| 25.1.0  | DATMGT |
| 25.1.0  | FNDCAT |
| 25.1.0  | FNDMIG |
| 25.1.0  | EREP   |
| 25.1.0  | GENLED |
| 25.1.0  | INTLED |
| 25.1.0  | INVOIC |
| 25.1.0  | PERCOS |
| 25.1.0  | TAXLED |
| 25.1.0  | JINSUI |
| 25.1.0  | PAYLED |
| 25.1.0  | DOCMAN |
| 25.1.0  | SINWOF |
| 25.1.0  | FIXASS |
| 25.1.0  | BUSPLN |
| 25.1.0  | GROCON |
| 25.1.0  | CSHPLN |
| 25.1.0  | FINCON |
| 25.1.0  | KYRCON |
| 25.1.0  | OSHA   |
| 25.1.0  | EMPSRV |
| 25.1.0  | MATCCO |
| 25.1.0  | NAINFE |
| 25.1.0  | PERSON |
| 25.1.0  | STRACO |
| 25.1.0  | WRKSCH |
| 25.1.0  | CAREER |
| 25.1.0  | TRNADM |
| 25.1.0  | TRNDEV |
| 25.1.0  | RCRUIT |
| 25.1.0  | EMPPAY |
| 25.1.0  | TRVALL |
| 25.1.0  | TRVEXP |
| 25.1.0  | TIMCLO |
| 25.1.0  | TIMMAN |
| 25.1.0  | TIMREP |
| 25.1.0  | COMPBE |
| 25.1.0  | PAYINT |
| 25.1.0  | INVPLA |
| 25.1.0  | SUPSCH |
| 25.1.0  | DISCOM |
| 25.1.0  | ORDER  |
| 25.1.0  | CUSSCH |
| 25.1.0  | DISORD |
| 25.1.0  | RENTAL |
| 25.1.0  | EXPCTR |
| 25.1.0  | DEMAND |
| 25.1.0  | INVENT |
| 25.1.0  | MPCCOM |
| 25.1.0  | PARTCA |
| 25.1.0  | RCEIPT |
| 25.1.0  | SHIPOD |
| 25.1.0  | SHPMNT |
| 25.1.0  | WADACO |
| 25.1.0  | RSVPCK |
| 25.1.0  | TSPTAI |
| 25.1.0  | ESSPRO |
| 25.1.0  | PURCH  |
| 25.1.0  | RMCOM  |
| 25.1.0  | SRM    |
| 25.1.0  | ITS    |
| 25.1.0  | ORDSRV |
| 25.1.0  | EMIPRO |
| 25.1.0  | SUSINT |
| 25.1.0  | PCMSCI |
| 25.1.0  | SERCAT |
| 25.1.0  | SRVCON |
| 25.1.0  | SRVQUO |
| 25.1.0  | METINV |
| 25.1.0  | GENUAC |
| 25.1.0  | SRVBAS |
| 25.1.0  | CALLC  |
| 25.1.0  | ESCHND |
| 25.1.0  | SUPKEY |
| 25.1.0  | MWO    |
| 25.1.0  | RECSRV |
| 25.1.0  | REQMGT |
| 25.1.0  | REQQUO |
| 25.1.0  | SRVMOD |
| 25.1.0  | SRVOBJ |
| 25.1.0  | EVELOG |
| 25.1.0  | SKLMGT |
| 25.1.0  | WRKCON |
| 25.1.0  | SRVAI  |
| 25.1.0  | KBMGT  |
| 25.1.0  | SRVCOT |
| 25.1.0  | SRVCMP |
| 25.1.0  | WRKTSK |
| 25.1.0  | SVCSCH |
| 25.1.0  | SRVTRN |
| 25.1.0  | WRKAGR |
| 25.1.0  | DRBASE |
| 25.1.0  | CALCBB |
| 25.1.0  | DOCBB  |
| 25.1.0  | EQUBB  |
| 25.1.0  | LINABB |
| 25.1.0  | PCMBB  |
| 25.1.0  | SCBB   |
| 25.1.0  | XDIV   |
| 25.1.0  | INDEMN |
| 25.1.0  | CPMSCH |
| 25.1.0  | PROJ   |
| 25.1.0  | PROJBF |
| 25.1.0  | PRJREP |
| 25.1.0  | JOBRM  |
| 25.1.0  | PROOPG |
| 25.1.0  | PRJDEL |
| 25.1.0  | PMRP   |
| 25.1.0  | RISK   |
| 25.1.0  | PDMCON |
| 25.1.0  | SCHWRK |
| 25.1.0  | PRJMSP |
| 25.1.0  | APPPAY |
| 25.1.0  | CONMGT |
| 25.1.0  | SUBCON |
| 25.1.0  | SUBVAL |
| 25.1.0  | CHANGE |
| 25.1.0  | CHANBB |
| 25.1.0  | SUBCBB |
| 25.1.0  | CRM    |
| 25.1.0  | RMPANL |
| 25.1.0  | MFGVIZ |
| 25.1.0  | DOP    |
| 25.1.0  | COST   |
| 25.1.0  | ECOMAN |
| 25.1.0  | CBS    |
| 25.1.0  | CBSINT |
| 25.1.0  | CRP    |
| 25.1.0  | MASSCH |
| 25.1.0  | MRP    |
| 25.1.0  | RRP    |
| 25.1.0  | ESTMAN |
| 25.1.0  | ESTPRD |
| 25.1.0  | QUAMAN |
| 25.1.0  | TOOLMF |
| 25.1.0  | TOOLEQ |
| 25.1.0  | CHMGMT |
| 25.1.0  | FMEA   |
| 25.1.0  | QUAAUD |
| 25.1.0  | QUANCR |
| 25.1.0  | DEFORD |
| 25.1.0  | MSO    |
| 25.1.0  | MFGEXE |
| 25.1.0  | MFGSTD |
| 25.1.0  | ORDSTR |
| 25.1.0  | SHPORD |
| 25.1.0  | KANBAN |
| 25.1.0  | PROSCH |
| 25.1.0  | CFGBKO |
| 25.1.0  | CFGCHR |
| 25.1.0  | CFGRUL |
| 25.1.0  | QUAFAI |
| 25.1.0  | MRPSIM |
| 25.1.0  | SHPOBB |
| 25.1.0  | CFGBB  |
| 25.1.0  | SALBB  |
| 25.1.0  | PURBB  |
| 25.1.0  | MPBINT |
| 25.1.0  | OPPLAN |
| 25.1.0  | LINAST |
| 25.1.0  | GISINT |
| 25.1.0  | ASDTCL |
| 25.1.0  | ASPCOM |
| 25.1.0  | ASINSI |
| 25.1.0  | MSCOM  |
| 25.1.0  | NATSTD |
| 25.1.0  | PCERT  |
| 25.1.0  | VIM    |
| 25.1.0  | VIMFCA |
| 25.1.0  | HMXCON |
| 25.1.0  | HMXWSL |
| 25.1.0  | CROMFG |
| 25.1.0  | MROMFG |
| 25.1.0  | SRVINV |
| 25.1.0  | SRVAGR |
| 25.1.0  | VIMMRO |
| 25.1.0  | WSCOPE |
| 25.1.0  | WOPS   |
| 25.1.0  | BOEXP  |
| 25.1.0  | EQUIP  |
| 25.1.0  | LOC    |
| 25.1.0  | PM     |
| 25.1.0  | PCMSTD |
| 25.1.0  | PERISO |
| 25.1.0  | PLIST  |
| 25.1.0  | SLA    |
| 25.1.0  | WO     |
| 25.1.0  | WOCFG  |
| 25.1.0  | MNTCM  |
| 25.1.0  | SIGOFF |
| 25.1.0  | CMPCFG |
| 25.1.0  | CMPUNT |
| 25.1.0  | PLADES |
| 25.1.0  | PLANAV |
| 25.1.0  | FMECA  |
| 25.1.0  | ASPRED |
| 25.1.0  | CFGMGR |
| 25.1.0  | ADMON  |
| 25.1.0  | MXCORE |
| 25.1.0  | MXTS   |
| 25.1.0  | LPSCH  |
| 25.1.0  | ADCOM  |
| 25.1.0  | FLMEXE |
| 25.1.0  | FLOPS  |
| 25.1.0  | MXWC   |
| 25.1.0  | MXCMS  |
| 25.1.0  | MXMP   |
| 25.1.0  | MXEM   |
| 25.1.0  | MXDIAG |
| 25.1.0  | MXMAT  |
| 25.1.0  | MXJM   |
| 25.1.0  | MXLP   |
| 25.1.0  | MXSC   |
| 25.1.0  | MXEL   |
| 25.1.0  | MXSP2K |
| 25.1.0  | MXEXSC |
| 25.1.0  | CFGVWR |
| 25.1.0  | ADCON  |
| 25.1.0  | DISCOP |
| 25.1.0  | FLM    |
| 25.1.0  | FNDREM |
| 25.1.0  | FSMAPP |
| 25.1.0  | DATSVC |
| 25.1.0  | FNDGPT |
| 25.1.0  | OPTI   |
| 25.1.0  | MLSRV  |
| 25.1.0  | FNDAGT |
| 25.1.0  | KPIMGT |
| 25.1.0  | SUSMGT |
| 25.1.0  | KPIBDR |
| 25.1.0  | EMSTD  |
| 25.1.0  | EMREP  |
| 25.1.0  | SUSBDR |
| 25.1.0  | ECILOB |
| 25.1.0  | INDLOB |
| 25.1.0  | SMLOB  |
| 25.1.0  | MFLOB  |
| 25.1.0  | EURLOB |
| 25.1.0  | ADLOB  |
| 25.1.0  | TCLOB  |

## component_per_sku

| sku_number    | code    | versions |
|---------------|---------|----------|
| IC10000       | ACCRUL  | 25.2.0   |
| IC10000       | APPSRV  | 25.2.0   |
| IC10000       | BIAXSV  | 25.2.0   |
| IC10000       | BIBASE  | 25.2.0   |
| IC10000       | BISERV  | 25.2.0   |
| IC10000       | ENTERP  | 25.2.0   |
| IC10000       | FNDADM  | 25.2.0   |
| IC10000       | FNDBAS  | 25.2.0   |
| IC10000       | FNDCOB  | 25.2.0   |
| IC10000       | FNDDEV  | 25.2.0   |
| IC10000       | FNDDSS  | 25.2.0   |
| IC10000       | FNDML   | 25.2.0   |
| IC10000       | FNDMOB  | 25.2.0   |
| IC10000       | FNDRRE  | 25.2.0   |
| IC10000       | FNDSCH  | 25.2.0   |
| IC10000       | FNDSCM  | 25.2.0   |
| IC10000       | FNDWF   | 25.2.0   |
| IC10000       | GENRES  | 25.2.0   |
| IC10000       | IOTCTR  | 25.2.0   |
| IC10000       | ISTOOL  | 25.2.0   |
| IC10000       | NTFYME  | 25.2.0   |
| IC10000       | PRIFS   | 25.2.0   |
| IC10000       | UCFONT  | 25.2.0   |
| IC10100       | BACLI   | 25.2.0   |
| IC10100       | BISERV  | 25.2.0   |
| IC10100       | BRBASE  | 25.2.0   |
| IC10126       | PBIES   | 25.2.0   |
| IC10127       | TMCAPL  | 25.2.0   |
| IC10127       | TMEAM   | 25.2.0   |
| IC10127       | TMEMPA  | 25.2.0   |
| IC10127       | TMINV   | 25.2.0   |
| IC10127       | TABMDL  | 25.2.0   |
| IC10127       | TABMFW  | 25.2.0   |
| IC10127       | TMCRM   | 25.2.0   |
| IC10127       | TMGC    | 25.2.0   |
| IC10127       | TMGL    | 25.2.0   |
| IC10127       | TMINMA  | 25.2.0   |
| IC10127       | TMPROC  | 25.2.0   |
| IC10127       | TMPROJ  | 25.2.0   |
| IC10127       | TMPRPE  | 25.2.0   |
| IC10127       | TMSALE  | 25.2.0   |
| IC10127       | TABMTM  | 25.2.0   |
| IC10127       | TMCONF  | 25.2.0   |
| IC10127       | TMCOBN  | 25.2.0   |
| IC10127       | BISERV  | 25.2.0   |
| IC10127       | TMRR    | 25.2.0   |
| IC10128       | AMFW    | 25.2.0   |
| IC10128       | TMCONF  | 25.2.0   |
| IC10128       | TABMTM  | 25.2.0   |
| IC10128       | DTSRC   | 25.2.0   |
| IC10129       | FNDBAS  | 25.2.0   |
| IC10129       | FNDADM  | 25.2.0   |
| IC10129       | FNDTPI  | 25.2.0   |
| IC10201       | FNDRPL  | 25.2.0   |
| IC10206       | DATMGT  | 25.2.0   |
| IC10206       | FNDCAT  | 25.2.0   |
| IC10206       | FNDMIG  | 25.2.0   |
| IC12000       | EREP    | 25.2.0   |
| IC12000       | GENLED  | 25.2.0   |
| IC12000       | INTLED  | 25.2.0   |
| IC12000       | INVOIC  | 25.2.0   |
| IC12000       | PERCOS  | 25.2.0   |
| IC12000       | TAXLED  | 25.2.0   |
| IC12001       | INVOIC  | 25.2.0   |
| IC12001       | JINSUI  | 25.2.0   |
| IC12001       | PAYLED  | 25.2.0   |
| IC12002       | DOCMAN  | 25.2.0   |
| IC12002       | INVOIC  | 25.2.0   |
| IC12002       | JINSUI  | 25.2.0   |
| IC12002       | PAYLED  | 25.2.0   |
| IC12002       | SINWOF  | 25.2.0   |
| IC12003       | FIXASS  | 25.2.0   |
| IC12004       | BUSPLN  | 25.2.0   |
| IC12005       | GROCON  | 25.2.0   |
| IC12006       | CSHPLN  | 25.2.0   |
| IC12200       | OSHA    | 25.2.0   |
| IC12201       | EMPSRV  | 25.2.0   |
| IC12201       | MATCCO  | 25.2.0   |
| IC12201       | NAINFE  | 25.2.0   |
| IC12201       | PERSON  | 25.2.0   |
| IC12201       | STRACO  | 25.2.0   |
| IC12201       | WRKSCH  | 25.2.0   |
| IC12202       | CAREER  | 25.2.0   |
| IC12202       | TRNADM  | 25.2.0   |
| IC12202       | TRNDEV  | 25.2.0   |
| IC12203       | RCRUIT  | 25.2.0   |
| IC12204       | EMPPAY  | 25.2.0   |
| IC12204       | TRVALL  | 25.2.0   |
| IC12204       | TRVEXP  | 25.2.0   |
| IC12205       | TIMCLO  | 25.2.0   |
| IC12205       | TIMMAN  | 25.2.0   |
| IC12205       | TIMREP  | 25.2.0   |
| IC12207       | COMPBE  | 25.2.0   |
| IC12301       | INVPLA  | 25.2.0   |
| IC12302       | SUPSCH  | 25.2.0   |
| IC12303       | DISCOM  | 25.2.0   |
| IC12303       | INVOIC  | 25.2.0   |
| IC12303       | ORDER   | 25.2.0   |
| IC12304       | CUSSCH  | 25.2.0   |
| IC12305       | DISORD  | 25.2.0   |
| IC12306       | RENTAL  | 25.2.0   |
| IC12307       | EXPCTR  | 25.2.0   |
| IC12308       | DEMAND  | 25.2.0   |
| IC12312       | DISCOM  | 25.2.0   |
| IC12312       | INVENT  | 25.2.0   |
| IC12312       | MPCCOM  | 25.2.0   |
| IC12312       | PARTCA  | 25.2.0   |
| IC12312       | RCEIPT  | 25.2.0   |
| IC12312       | SHIPOD  | 25.2.0   |
| IC12312       | SHPMNT  | 25.2.0   |
| IC12312       | WADACO  | 25.2.0   |
| IC12312       | RSVPCK  | 25.2.0   |
| IC12313       | TSPTAI  | 25.2.0   |
| IC12400       | PCMSCI  | 25.2.0   |
| IC12400       | SERCAT  | 25.2.0   |
| IC12400       | SRVCON  | 25.2.0   |
| IC12400       | SRVQUO  | 25.2.0   |
| IC12400       | METINV  | 25.2.0   |
| IC12400       | GENUAC  | 25.2.0   |
| IC12400       | SRVBAS  | 25.2.0   |
| IC12401       | CALLC   | 25.2.0   |
| IC12401       | ESCHND  | 25.2.0   |
| IC12401       | SUPKEY  | 25.2.0   |
| IC12403       | APPPAY  | 25.2.0   |
| IC12403       | CONMGT  | 25.2.0   |
| IC12404       | SUBCON  | 25.2.0   |
| IC12404       | SUBVAL  | 25.2.0   |
| IC12405       | CHANGE  | 25.2.0   |
| IC12406       | MWO     | 25.2.0   |
| IC12408       | RECSRV  | 25.2.0   |
| IC12408       | REQMGT  | 25.2.0   |
| IC12408       | REQQUO  | 25.2.0   |
| IC12408       | SERCAT  | 25.2.0   |
| IC12408       | SRVMOD  | 25.2.0   |
| IC12408       | SRVOBJ  | 25.2.0   |
| IC12408       | EVELOG  | 25.2.0   |
| IC12408       | SKLMGT  | 25.2.0   |
| IC12408       | GENUAC  | 25.2.0   |
| IC12408       | SRVBAS  | 25.2.0   |
| IC12408       | WRKCON  | 25.2.0   |
| IC12408       | SRVAI   | 25.2.0   |
| IC12408       | KBMGT   | 25.2.0   |
| IC12408       | SRVCOT  | 25.2.0   |
| IC12408       | SRVCMP  | 25.2.0   |
| IC12408       | WRKTSK  | 25.2.0   |
| IC12409       | SVCSCH  | 25.2.0   |
| IC12411       | SRVTRN  | 25.2.0   |
| IC12411       | WRKAGR  | 25.2.0   |
| IC12412       | DRBASE  | 25.2.0   |
| IC12505       | ESSPRO  | 25.2.0   |
| IC12506       | DISCOM  | 25.2.0   |
| IC12506       | PURCH   | 25.2.0   |
| IC12507       | INVOIC  | 25.2.0   |
| IC12507       | RMCOM   | 25.2.0   |
| IC12507       | SRM     | 25.2.0   |
| IC12600       | INDEMN  | 25.2.0   |
| IC12601       | CPMSCH  | 25.2.0   |
| IC12601       | PROJ    | 25.2.0   |
| IC12602       | PROJBF  | 25.2.0   |
| IC12603       | INVOIC  | 25.2.0   |
| IC12603       | PRJREP  | 25.2.0   |
| IC12604       | JOBRM   | 25.2.0   |
| IC12605       | PROOPG  | 25.2.0   |
| IC12606       | PRJDEL  | 25.2.0   |
| IC12607       | PMRP    | 25.2.0   |
| IC12608       | RISK    | 25.2.0   |
| IC12609       | PARTCA  | 25.2.0   |
| IC12609       | PDMCON  | 25.2.0   |
| IC12610       | SCHWRK  | 25.2.0   |
| IC12611       | PRJMSP  | 25.2.0   |
| IC12700       | CRM     | 25.2.0   |
| IC12700       | RMCOM   | 25.2.0   |
| IC12701       | RMPANL  | 25.2.0   |
| IC12801       | MFGVIZ  | 25.2.0   |
| IC12802       | DOP     | 25.2.0   |
| IC12805       | COST    | 25.2.0   |
| IC12806       | ECOMAN  | 25.2.0   |
| IC12807       | CBS     | 25.2.0   |
| IC12807       | CBSINT  | 25.2.0   |
| IC12808       | CRP     | 25.2.0   |
| IC12808       | MASSCH  | 25.2.0   |
| IC12808       | MRP     | 25.2.0   |
| IC12808       | RRP     | 25.2.0   |
| IC12810       | ESTMAN  | 25.2.0   |
| IC12810       | ESTPRD  | 25.2.0   |
| IC12812       | QUAMAN  | 25.2.0   |
| IC12812       | TOOLMF  | 25.2.0   |
| IC12812       | TOOLEQ  | 25.2.0   |
| IC12813       | CHMGMT  | 25.2.0   |
| IC12813       | FMEA    | 25.2.0   |
| IC12813       | QUAAUD  | 25.2.0   |
| IC12813       | QUANCR  | 25.2.0   |
| IC12814       | DEFORD  | 25.2.0   |
| IC12815       | DEFORD  | 25.2.0   |
| IC12816       | MSO     | 25.2.0   |
| IC12817       | MFGEXE  | 25.2.0   |
| IC12818       | MFGSTD  | 25.2.0   |
| IC12818       | ORDSTR  | 25.2.0   |
| IC12818       | SHPORD  | 25.2.0   |
| IC12818       | TOOLMF  | 25.2.0   |
| IC12818       | KANBAN  | 25.2.0   |
| IC12818       | PROSCH  | 25.2.0   |
| IC12818       | TOOLEQ  | 25.2.0   |
| IC12819       | CFGBKO  | 25.2.0   |
| IC12819       | CFGCHR  | 25.2.0   |
| IC12819       | CFGRUL  | 25.2.0   |
| IC12820       | QUAFAI  | 25.2.0   |
| IC12821       | MRPSIM  | 25.2.0   |
| IC12903       | CBS     | 25.2.0   |
| IC12903       | MPBINT  | 25.2.0   |
| IC12903       | OPPLAN  | 25.2.0   |
| IC12904       | LINAST  | 25.2.0   |
| IC12904       | MPCCOM  | 25.2.0   |
| IC12904       | PARTCA  | 25.2.0   |
| IC12904       | SVCSCH  | 25.2.0   |
| IC12906       | GISINT  | 25.2.0   |
| IC12908       | ASDTCL  | 25.2.0   |
| IC12908       | ASPCOM  | 25.2.0   |
| IC12908       | ASINSI  | 25.2.0   |
| IC12909       | MSCOM   | 25.2.0   |
| IC12909       | NATSTD  | 25.2.0   |
| IC12909       | PCERT   | 25.2.0   |
| IC12909       | VIM     | 25.2.0   |
| IC12909       | VIMFCA  | 25.2.0   |
| IC12910       | HMXCON  | 25.2.0   |
| IC12910       | MSCOM   | 25.2.0   |
| IC12910       | PCERT   | 25.2.0   |
| IC12910       | PCMSCI  | 25.2.0   |
| IC12910       | SRVCON  | 25.2.0   |
| IC12910       | SRVQUO  | 25.2.0   |
| IC12910       | VIM     | 25.2.0   |
| IC12910       | HMXWSL  | 25.2.0   |
| IC12911       | CROMFG  | 25.2.0   |
| IC12911       | MROMFG  | 25.2.0   |
| IC12911       | SRVINV  | 25.2.0   |
| IC12911       | PCMSCI  | 25.2.0   |
| IC12911       | SRVCON  | 25.2.0   |
| IC12912       | MROMFG  | 25.2.0   |
| IC12912       | MSCOM   | 25.2.0   |
| IC12912       | PCERT   | 25.2.0   |
| IC12912       | SRVAGR  | 25.2.0   |
| IC12912       | VIM     | 25.2.0   |
| IC12912       | VIMMRO  | 25.2.0   |
| IC12912       | WSCOPE  | 25.2.0   |
| IC12913       | DOCBB   | 25.2.0   |
| IC12913       | DOCMAN  | 25.2.0   |
| IC12914       | WOPS    | 25.2.0   |
| IC12914       | OPPLAN  | 25.2.0   |
| IC12916       | WOPS    | 25.2.0   |
| IC12916       | OPPLAN  | 25.2.0   |
| IC12917       | WOPS    | 25.2.0   |
| IC12917       | OPPLAN  | 25.2.0   |
| IC12920       | BOEXP   | 25.2.0   |
| IC12920       | EQUIP   | 25.2.0   |
| IC12920       | LOC     | 25.2.0   |
| IC12920       | MPCCOM  | 25.2.0   |
| IC12920       | MSCOM   | 25.2.0   |
| IC12920       | PARTCA  | 25.2.0   |
| IC12920       | TOOLEQ  | 25.2.0   |
| IC12920       | PM      | 25.2.0   |
| IC12920       | EMPSRV  | 25.2.0   |
| IC12920       | PCMSTD  | 25.2.0   |
| IC12920       | PERISO  | 25.2.0   |
| IC12920       | PERSON  | 25.2.0   |
| IC12920       | PLIST   | 25.2.0   |
| IC12920       | SLA     | 25.2.0   |
| IC12920       | WO      | 25.2.0   |
| IC12920       | WOCFG   | 25.2.0   |
| IC12920       | EVELOG  | 25.2.0   |
| IC12920       | WRKTSK  | 25.2.0   |
| IC12920       | MNTCM   | 25.2.0   |
| IC12920       | SIGOFF  | 25.2.0   |
| IC12921       | CFGBKO  | 25.2.0   |
| IC12921       | CFGCHR  | 25.2.0   |
| IC12921       | CMPCFG  | 25.2.0   |
| IC12921       | CMPUNT  | 25.2.0   |
| IC12921       | PMRP    | 25.2.0   |
| IC12921       | BOEXP   | 25.2.0   |
| IC12921       | PARTCA  | 25.2.0   |
| IC12921       | PDMCON  | 25.2.0   |
| IC12921       | PLADES  | 25.2.0   |
| IC12921       | PLANAV  | 25.2.0   |
| IC12921       | XDIV    | 25.2.0   |
| IC12924       | FMECA   | 25.2.0   |
| IC12924       | PM      | 25.2.0   |
| IC12924       | PCMSTD  | 25.2.0   |
| IC12924       | WO      | 25.2.0   |
| IC12924       | EQUIP   | 25.2.0   |
| IC12924       | MSCOM   | 25.2.0   |
| IC12924       | DOCMAN  | 25.2.0   |
| IC12924       | WRKTSK  | 25.2.0   |
| IC12925DEMO   | ASPRED  | 25.2.0   |
| IC13001       | CFGMGR  | 25.2.0   |
| IC13001       | MPCCOM  | 25.2.0   |
| IC13001       | PARTCA  | 25.2.0   |
| IC13002       | CFGMGR  | 25.2.0   |
| IC13002       | MPCCOM  | 25.2.0   |
| IC13002       | PARTCA  | 25.2.0   |
| IC13003       | CFGMGR  | 25.2.0   |
| IC13003       | MPCCOM  | 25.2.0   |
| IC13003       | PARTCA  | 25.2.0   |
| IC13004       | CFGMGR  | 25.2.0   |
| IC13004       | MPCCOM  | 25.2.0   |
| IC13004       | PARTCA  | 25.2.0   |
| IC13005       | CFGMGR  | 25.2.0   |
| IC13005       | MPCCOM  | 25.2.0   |
| IC13005       | PARTCA  | 25.2.0   |
| IC13006       | CFGMGR  | 25.2.0   |
| IC13006       | MPCCOM  | 25.2.0   |
| IC13006       | PARTCA  | 25.2.0   |
| IC13007       | CFGMGR  | 25.2.0   |
| IC13007       | MPCCOM  | 25.2.0   |
| IC13007       | PARTCA  | 25.2.0   |
| IC13008       | ADMON   | 25.2.0   |
| IC13008       | MXCORE  | 25.2.0   |
| IC13008       | MXTS    | 25.2.0   |
| IC13008       | CFGMGR  | 25.2.0   |
| IC13008       | LPSCH   | 25.2.0   |
| IC13010       | MPCCOM  | 25.2.0   |
| IC13010       | ADCOM   | 25.2.0   |
| IC13010       | FLMEXE  | 25.2.0   |
| IC13010       | FLOPS   | 25.2.0   |
| IC13010       | DOCMAN  | 25.2.0   |
| IC13010       | STRACO  | 25.2.0   |
| IC13010       | GENRES  | 25.2.0   |
| IC13010       | WRKTSK  | 25.2.0   |
| IC13010       | MXWC    | 25.2.0   |
| IC13010       | MXCMS   | 25.2.0   |
| IC13011       | MXMP    | 25.2.0   |
| IC13012       | MXEM    | 25.2.0   |
| IC13013       | MXDIAG  | 25.2.0   |
| IC13014       | MXCMS   | 25.2.0   |
| IC13015       | MXWC    | 25.2.0   |
| IC13016       | MXMAT   | 25.2.0   |
| IC13017       | MXJM    | 25.2.0   |
| IC13018       | MXLP    | 25.2.0   |
| IC13019       | MXSC    | 25.2.0   |
| IC13020       | MXEL    | 25.2.0   |
| IC13021       | MXSP2K  | 25.2.0   |
| IC13022       | MXEXSC  | 25.2.0   |
| IC13023       | CFGVWR  | 25.2.0   |
| IC13024       | ADCOM   | 25.2.0   |
| IC13024       | FLMEXE  | 25.2.0   |
| IC13024       | FLOPS   | 25.2.0   |
| IC13024       | MPCCOM  | 25.2.0   |
| IC13024       | STRACO  | 25.2.0   |
| IC13024       | GENRES  | 25.2.0   |
| IC13024       | WRKTSK  | 25.2.0   |
| IC13024       | MXWC    | 25.2.0   |
| IC13024       | MXCMS   | 25.2.0   |
| IC13024       | DOCMAN  | 25.2.0   |
| IC13024       | ENTERP  | 25.2.0   |
| IC13026       | MXEL    | 25.2.0   |
| IC13027       | ADCON   | 25.2.0   |
| IC13027       | HMXCON  | 25.2.0   |
| IC13027       | PDMCON  | 25.2.0   |
| IC13027       | VIM     | 25.2.0   |
| IC13027       | ORDER   | 25.2.0   |
| IC13027       | ADCOM   | 25.2.0   |
| IC13027       | INVOIC  | 25.2.0   |
| IC13200TRIAL  | ADCOM   | 25.2.0   |
| IC13200TRIAL  | ADMON   | 25.2.0   |
| IC13200TRIAL  | DISCOP  | 25.2.0   |
| IC13200TRIAL  | DOCMAN  | 25.2.0   |
| IC13200TRIAL  | MXCORE  | 25.2.0   |
| IC13200TRIAL  | MPCCOM  | 25.2.0   |
| IC13200TRIAL  | STRACO  | 25.2.0   |
| IC13200TRIAL  | PARTCA  | 25.2.0   |
| IC13200TRIAL  | PERSON  | 25.2.0   |
| IC14000       | SHPOBB  | 25.2.0   |
| IC14001       | EQUBB   | 25.2.0   |
| IC14001       | PCMBB   | 25.2.0   |
| IC14002       | SALBB   | 25.2.0   |
| IC14003       | PURBB   | 25.2.0   |
| IC14004       | CALCBB  | 25.2.0   |
| IC14004       | CALLC   | 25.2.0   |
| IC14004       | DOCBB   | 25.2.0   |
| IC14004       | DOCMAN  | 25.2.0   |
| IC14004       | EQUBB   | 25.2.0   |
| IC14004       | LINABB  | 25.2.0   |
| IC14004       | LINAST  | 25.2.0   |
| IC14004       | PCMBB   | 25.2.0   |
| IC14004       | SCBB    | 25.2.0   |
| IC14004       | SUPKEY  | 25.2.0   |
| IC14005       | CFGBB   | 25.2.0   |
| IC14005       | ORDSRV  | 25.2.0   |
| IC14006       | CHANBB  | 25.2.0   |
| IC14006       | SUBCBB  | 25.2.0   |
| IC15000       | PRJREP  | 25.2.0   |
| IC15102       | CHANBB  | 25.2.0   |
| IC15102       | SUBCBB  | 25.2.0   |
| IC15103       | SALBB   | 25.2.0   |
| IC16001       | FNDREM  | 25.2.0   |
| IC16004       | TRVEXP  | 25.2.0   |
| IC16008       | FLM     | 25.2.0   |
| IC16010       | FNDREM  | 25.2.0   |
| IC16011       | FNDREM  | 25.2.0   |
| IC17200       | FINCON  | 25.2.0   |
| IC17200       | INVOIC  | 25.2.0   |
| IC17202       | RMPANL  | 25.2.0   |
| IC17301       | PAYINT  | 25.2.0   |
| IC17303       | ORDSRV  | 25.2.0   |
| IC17305       | ITS     | 25.2.0   |
| IC17306       | FSMAPP  | 25.2.0   |
| IC17307       | KYRCON  | 25.2.0   |
| IC17308       | EMIPRO  | 25.2.0   |
| IC17308       | SUSINT  | 25.2.0   |
| IC18002       | KPIMGT  | 25.2.0   |
| IC18002       | SUSMGT  | 25.2.0   |
| IC18002       | KPIBDR  | 25.2.0   |
| IC18003       | KPIMGT  | 25.2.0   |
| IC18003       | SUSMGT  | 25.2.0   |
| IC18003       | KPIBDR  | 25.2.0   |
| IC18004       | KPIMGT  | 25.2.0   |
| IC18004       | SUSMGT  | 25.2.0   |
| IC18004       | KPIBDR  | 25.2.0   |
| IC18005       | KPIMGT  | 25.2.0   |
| IC18005       | SUSMGT  | 25.2.0   |
| IC18005       | KPIBDR  | 25.2.0   |
| IC18006       | SUSINT  | 25.2.0   |
| IC18006       | EMSTD   | 25.2.0   |
| IC18006       | EMREP   | 25.2.0   |
| IC18006       | SUSBDR  | 25.2.0   |
| IC19000       | DATSVC  | 25.2.0   |
| IC19000       | DTSRC   | 25.2.0   |
| IC19000       | FNDGPT  | 25.2.0   |
| IC19000       | OPTI    | 25.2.0   |
| IC19000       | MLSRV   | 25.2.0   |
| TRIAL-IC19000 | DATSVC  | 25.2.0   |
| TRIAL-IC19000 | DTSRC   | 25.2.0   |
| TRIAL-IC19000 | FNDGPT  | 25.2.0   |
| TRIAL-IC19000 | OPTI    | 25.2.0   |
| TRIAL-IC19000 | MLSRV   | 25.2.0   |
| IC19000EA     | DATSVC  | 25.2.0   |
| IC19000EA     | DTSRC   | 25.2.0   |
| IC19000EA     | FNDGPT  | 25.2.0   |
| IC19000EA     | OPTI    | 25.2.0   |
| IC19000EA     | MLSRV   | 25.2.0   |
| IC19002       | FNDAGT  | 25.2.0   |
| IC20000       | ECILOB  | 25.2.0   |
| IC20000       | INDLOB  | 25.2.0   |
| IC20000       | KPIMGT  | 25.2.0   |
| IC20001       | INDLOB  | 25.2.0   |
| IC20001       | SMLOB   | 25.2.0   |
| IC20001       | KPIMGT  | 25.2.0   |
| IC20002       | INDLOB  | 25.2.0   |
| IC20002       | MFLOB   | 25.2.0   |
| IC20002       | KPIMGT  | 25.2.0   |
| IC20003       | EURLOB  | 25.2.0   |
| IC20003       | INDLOB  | 25.2.0   |
| IC20003       | KPIMGT  | 25.2.0   |
| IC20004       | ADLOB   | 25.2.0   |
| IC20004       | INDLOB  | 25.2.0   |
| IC20004       | KPIMGT  | 25.2.0   |
| IC20005       | TCLOB   | 25.2.0   |
| IC20005       | INDLOB  | 25.2.0   |
| IC20005       | KPIMGT  | 25.2.0   |
| IC10000       | ACCRUL  | 25.1.0   |
| IC10000       | APPSRV  | 25.1.0   |
| IC10000       | BIAXSV  | 25.1.0   |
| IC10000       | BIBASE  | 25.1.0   |
| IC10000       | BISERV  | 25.1.0   |
| IC10000       | ENTERP  | 25.1.0   |
| IC10000       | FNDADM  | 25.1.0   |
| IC10000       | FNDBAS  | 25.1.0   |
| IC10000       | FNDCOB  | 25.1.0   |
| IC10000       | FNDDEV  | 25.1.0   |
| IC10000       | FNDDSS  | 25.1.0   |
| IC10000       | FNDML   | 25.1.0   |
| IC10000       | FNDMOB  | 25.1.0   |
| IC10000       | FNDRRE  | 25.1.0   |
| IC10000       | FNDSCH  | 25.1.0   |
| IC10000       | FNDSCM  | 25.1.0   |
| IC10000       | FNDWF   | 25.1.0   |
| IC10000       | GENRES  | 25.1.0   |
| IC10000       | IOTCTR  | 25.1.0   |
| IC10000       | ISTOOL  | 25.1.0   |
| IC10000       | NTFYME  | 25.1.0   |
| IC10000       | PRIFS   | 25.1.0   |
| IC10000       | UCFONT  | 25.1.0   |
| IC10100       | BACLI   | 25.1.0   |
| IC10100       | BISERV  | 25.1.0   |
| IC10100       | BRBASE  | 25.1.0   |
| IC10126       | PBIES   | 25.1.0   |
| IC10127       | TMCAPL  | 25.1.0   |
| IC10127       | TMEAM   | 25.1.0   |
| IC10127       | TMEMPA  | 25.1.0   |
| IC10127       | TMINV   | 25.1.0   |
| IC10127       | TABMDL  | 25.1.0   |
| IC10127       | TABMFW  | 25.1.0   |
| IC10127       | TMCRM   | 25.1.0   |
| IC10127       | TMGC    | 25.1.0   |
| IC10127       | TMGL    | 25.1.0   |
| IC10127       | TMINMA  | 25.1.0   |
| IC10127       | TMPROC  | 25.1.0   |
| IC10127       | TMPROJ  | 25.1.0   |
| IC10127       | TMPRPE  | 25.1.0   |
| IC10127       | TMSALE  | 25.1.0   |
| IC10127       | TABMTM  | 25.1.0   |
| IC10127       | TMCONF  | 25.1.0   |
| IC10127       | TMCOBN  | 25.1.0   |
| IC10127       | BISERV  | 25.1.0   |
| IC10127       | TMRR    | 25.1.0   |
| IC10128       | AMFW    | 25.1.0   |
| IC10128       | TMCONF  | 25.1.0   |
| IC10128       | TABMTM  | 25.1.0   |
| IC10128       | DTSRC   | 25.1.0   |
| IC10129       | FNDBAS  | 25.1.0   |
| IC10129       | FNDADM  | 25.1.0   |
| IC10129       | FNDTPI  | 25.1.0   |
| IC10201       | FNDRPL  | 25.1.0   |
| IC10206       | DATMGT  | 25.1.0   |
| IC10206       | FNDCAT  | 25.1.0   |
| IC10206       | FNDMIG  | 25.1.0   |
| IC12000       | EREP    | 25.1.0   |
| IC12000       | GENLED  | 25.1.0   |
| IC12000       | INTLED  | 25.1.0   |
| IC12000       | INVOIC  | 25.1.0   |
| IC12000       | PERCOS  | 25.1.0   |
| IC12000       | TAXLED  | 25.1.0   |
| IC12001       | INVOIC  | 25.1.0   |
| IC12001       | JINSUI  | 25.1.0   |
| IC12001       | PAYLED  | 25.1.0   |
| IC12002       | DOCMAN  | 25.1.0   |
| IC12002       | INVOIC  | 25.1.0   |
| IC12002       | JINSUI  | 25.1.0   |
| IC12002       | PAYLED  | 25.1.0   |
| IC12002       | SINWOF  | 25.1.0   |
| IC12003       | FIXASS  | 25.1.0   |
| IC12004       | BUSPLN  | 25.1.0   |
| IC12005       | GROCON  | 25.1.0   |
| IC12006       | CSHPLN  | 25.1.0   |
| IC12200       | OSHA    | 25.1.0   |
| IC12201       | EMPSRV  | 25.1.0   |
| IC12201       | MATCCO  | 25.1.0   |
| IC12201       | NAINFE  | 25.1.0   |
| IC12201       | PERSON  | 25.1.0   |
| IC12201       | STRACO  | 25.1.0   |
| IC12201       | WRKSCH  | 25.1.0   |
| IC12202       | CAREER  | 25.1.0   |
| IC12202       | TRNADM  | 25.1.0   |
| IC12202       | TRNDEV  | 25.1.0   |
| IC12203       | RCRUIT  | 25.1.0   |
| IC12204       | EMPPAY  | 25.1.0   |
| IC12204       | TRVALL  | 25.1.0   |
| IC12204       | TRVEXP  | 25.1.0   |
| IC12205       | TIMCLO  | 25.1.0   |
| IC12205       | TIMMAN  | 25.1.0   |
| IC12205       | TIMREP  | 25.1.0   |
| IC12207       | COMPBE  | 25.1.0   |
| IC12301       | INVPLA  | 25.1.0   |
| IC12302       | SUPSCH  | 25.1.0   |
| IC12303       | DISCOM  | 25.1.0   |
| IC12303       | INVOIC  | 25.1.0   |
| IC12303       | ORDER   | 25.1.0   |
| IC12304       | CUSSCH  | 25.1.0   |
| IC12305       | DISORD  | 25.1.0   |
| IC12306       | RENTAL  | 25.1.0   |
| IC12307       | EXPCTR  | 25.1.0   |
| IC12308       | DEMAND  | 25.1.0   |
| IC12312       | DISCOM  | 25.1.0   |
| IC12312       | INVENT  | 25.1.0   |
| IC12312       | MPCCOM  | 25.1.0   |
| IC12312       | PARTCA  | 25.1.0   |
| IC12312       | RCEIPT  | 25.1.0   |
| IC12312       | SHIPOD  | 25.1.0   |
| IC12312       | SHPMNT  | 25.1.0   |
| IC12312       | WADACO  | 25.1.0   |
| IC12312       | RSVPCK  | 25.1.0   |
| IC12313       | TSPTAI  | 25.1.0   |
| IC12400       | PCMSCI  | 25.1.0   |
| IC12400       | SERCAT  | 25.1.0   |
| IC12400       | SRVCON  | 25.1.0   |
| IC12400       | SRVQUO  | 25.1.0   |
| IC12400       | METINV  | 25.1.0   |
| IC12400       | GENUAC  | 25.1.0   |
| IC12400       | SRVBAS  | 25.1.0   |
| IC12401       | CALLC   | 25.1.0   |
| IC12401       | ESCHND  | 25.1.0   |
| IC12401       | SUPKEY  | 25.1.0   |
| IC12403       | APPPAY  | 25.1.0   |
| IC12403       | CONMGT  | 25.1.0   |
| IC12404       | SUBCON  | 25.1.0   |
| IC12404       | SUBVAL  | 25.1.0   |
| IC12405       | CHANGE  | 25.1.0   |
| IC12406       | MWO     | 25.1.0   |
| IC12408       | RECSRV  | 25.1.0   |
| IC12408       | REQMGT  | 25.1.0   |
| IC12408       | REQQUO  | 25.1.0   |
| IC12408       | SERCAT  | 25.1.0   |
| IC12408       | SRVMOD  | 25.1.0   |
| IC12408       | SRVOBJ  | 25.1.0   |
| IC12408       | EVELOG  | 25.1.0   |
| IC12408       | SKLMGT  | 25.1.0   |
| IC12408       | GENUAC  | 25.1.0   |
| IC12408       | SRVBAS  | 25.1.0   |
| IC12408       | WRKCON  | 25.1.0   |
| IC12408       | SRVAI   | 25.1.0   |
| IC12408       | KBMGT   | 25.1.0   |
| IC12408       | SRVCOT  | 25.1.0   |
| IC12408       | SRVCMP  | 25.1.0   |
| IC12408       | WRKTSK  | 25.1.0   |
| IC12409       | SVCSCH  | 25.1.0   |
| IC12411       | SRVTRN  | 25.1.0   |
| IC12411       | WRKAGR  | 25.1.0   |
| IC12412       | DRBASE  | 25.1.0   |
| IC12505       | ESSPRO  | 25.1.0   |
| IC12506       | DISCOM  | 25.1.0   |
| IC12506       | PURCH   | 25.1.0   |
| IC12507       | INVOIC  | 25.1.0   |
| IC12507       | RMCOM   | 25.1.0   |
| IC12507       | SRM     | 25.1.0   |
| IC12600       | INDEMN  | 25.1.0   |
| IC12601       | CPMSCH  | 25.1.0   |
| IC12601       | PROJ    | 25.1.0   |
| IC12602       | PROJBF  | 25.1.0   |
| IC12603       | INVOIC  | 25.1.0   |
| IC12603       | PRJREP  | 25.1.0   |
| IC12604       | JOBRM   | 25.1.0   |
| IC12605       | PROOPG  | 25.1.0   |
| IC12606       | PRJDEL  | 25.1.0   |
| IC12607       | PMRP    | 25.1.0   |
| IC12608       | RISK    | 25.1.0   |
| IC12609       | PARTCA  | 25.1.0   |
| IC12609       | PDMCON  | 25.1.0   |
| IC12610       | SCHWRK  | 25.1.0   |
| IC12611       | PRJMSP  | 25.1.0   |
| IC12700       | CRM     | 25.1.0   |
| IC12700       | RMCOM   | 25.1.0   |
| IC12701       | RMPANL  | 25.1.0   |
| IC12801       | MFGVIZ  | 25.1.0   |
| IC12802       | DOP     | 25.1.0   |
| IC12805       | COST    | 25.1.0   |
| IC12806       | ECOMAN  | 25.1.0   |
| IC12807       | CBS     | 25.1.0   |
| IC12807       | CBSINT  | 25.1.0   |
| IC12808       | CRP     | 25.1.0   |
| IC12808       | MASSCH  | 25.1.0   |
| IC12808       | MRP     | 25.1.0   |
| IC12808       | RRP     | 25.1.0   |
| IC12810       | ESTMAN  | 25.1.0   |
| IC12810       | ESTPRD  | 25.1.0   |
| IC12812       | QUAMAN  | 25.1.0   |
| IC12812       | TOOLMF  | 25.1.0   |
| IC12812       | TOOLEQ  | 25.1.0   |
| IC12813       | CHMGMT  | 25.1.0   |
| IC12813       | FMEA    | 25.1.0   |
| IC12813       | QUAAUD  | 25.1.0   |
| IC12813       | QUANCR  | 25.1.0   |
| IC12814       | DEFORD  | 25.1.0   |
| IC12815       | DEFORD  | 25.1.0   |
| IC12816       | MSO     | 25.1.0   |
| IC12817       | MFGEXE  | 25.1.0   |
| IC12818       | MFGSTD  | 25.1.0   |
| IC12818       | ORDSTR  | 25.1.0   |
| IC12818       | SHPORD  | 25.1.0   |
| IC12818       | TOOLMF  | 25.1.0   |
| IC12818       | KANBAN  | 25.1.0   |
| IC12818       | PROSCH  | 25.1.0   |
| IC12818       | TOOLEQ  | 25.1.0   |
| IC12819       | CFGBKO  | 25.1.0   |
| IC12819       | CFGCHR  | 25.1.0   |
| IC12819       | CFGRUL  | 25.1.0   |
| IC12820       | QUAFAI  | 25.1.0   |
| IC12821       | MRPSIM  | 25.1.0   |
| IC12903       | CBS     | 25.1.0   |
| IC12903       | MPBINT  | 25.1.0   |
| IC12903       | OPPLAN  | 25.1.0   |
| IC12904       | LINAST  | 25.1.0   |
| IC12904       | MPCCOM  | 25.1.0   |
| IC12904       | PARTCA  | 25.1.0   |
| IC12904       | SVCSCH  | 25.1.0   |
| IC12906       | GISINT  | 25.1.0   |
| IC12908       | ASDTCL  | 25.1.0   |
| IC12908       | ASPCOM  | 25.1.0   |
| IC12908       | ASINSI  | 25.1.0   |
| IC12909       | MSCOM   | 25.1.0   |
| IC12909       | NATSTD  | 25.1.0   |
| IC12909       | PCERT   | 25.1.0   |
| IC12909       | VIM     | 25.1.0   |
| IC12909       | VIMFCA  | 25.1.0   |
| IC12910       | HMXCON  | 25.1.0   |
| IC12910       | MSCOM   | 25.1.0   |
| IC12910       | PCERT   | 25.1.0   |
| IC12910       | PCMSCI  | 25.1.0   |
| IC12910       | SRVCON  | 25.1.0   |
| IC12910       | SRVQUO  | 25.1.0   |
| IC12910       | VIM     | 25.1.0   |
| IC12910       | HMXWSL  | 25.1.0   |
| IC12911       | CROMFG  | 25.1.0   |
| IC12911       | MROMFG  | 25.1.0   |
| IC12911       | SRVINV  | 25.1.0   |
| IC12911       | PCMSCI  | 25.1.0   |
| IC12911       | SRVCON  | 25.1.0   |
| IC12912       | MROMFG  | 25.1.0   |
| IC12912       | MSCOM   | 25.1.0   |
| IC12912       | PCERT   | 25.1.0   |
| IC12912       | SRVAGR  | 25.1.0   |
| IC12912       | VIM     | 25.1.0   |
| IC12912       | VIMMRO  | 25.1.0   |
| IC12912       | WSCOPE  | 25.1.0   |
| IC12913       | DOCBB   | 25.1.0   |
| IC12913       | DOCMAN  | 25.1.0   |
| IC12914       | WOPS    | 25.1.0   |
| IC12914       | OPPLAN  | 25.1.0   |
| IC12916       | WOPS    | 25.1.0   |
| IC12916       | OPPLAN  | 25.1.0   |
| IC12917       | WOPS    | 25.1.0   |
| IC12917       | OPPLAN  | 25.1.0   |
| IC12920       | BOEXP   | 25.1.0   |
| IC12920       | EQUIP   | 25.1.0   |
| IC12920       | LOC     | 25.1.0   |
| IC12920       | MPCCOM  | 25.1.0   |
| IC12920       | MSCOM   | 25.1.0   |
| IC12920       | PARTCA  | 25.1.0   |
| IC12920       | TOOLEQ  | 25.1.0   |
| IC12920       | PM      | 25.1.0   |
| IC12920       | EMPSRV  | 25.1.0   |
| IC12920       | PCMSTD  | 25.1.0   |
| IC12920       | PERISO  | 25.1.0   |
| IC12920       | PERSON  | 25.1.0   |
| IC12920       | PLIST   | 25.1.0   |
| IC12920       | SLA     | 25.1.0   |
| IC12920       | WO      | 25.1.0   |
| IC12920       | WOCFG   | 25.1.0   |
| IC12920       | EVELOG  | 25.1.0   |
| IC12920       | WRKTSK  | 25.1.0   |
| IC12920       | MNTCM   | 25.1.0   |
| IC12920       | SIGOFF  | 25.1.0   |
| IC12921       | CFGBKO  | 25.1.0   |
| IC12921       | CFGCHR  | 25.1.0   |
| IC12921       | CMPCFG  | 25.1.0   |
| IC12921       | CMPUNT  | 25.1.0   |
| IC12921       | PMRP    | 25.1.0   |
| IC12921       | BOEXP   | 25.1.0   |
| IC12921       | PARTCA  | 25.1.0   |
| IC12921       | PDMCON  | 25.1.0   |
| IC12921       | PLADES  | 25.1.0   |
| IC12921       | PLANAV  | 25.1.0   |
| IC12921       | XDIV    | 25.1.0   |
| IC12924       | FMECA   | 25.1.0   |
| IC12924       | PM      | 25.1.0   |
| IC12924       | PCMSTD  | 25.1.0   |
| IC12924       | WO      | 25.1.0   |
| IC12924       | EQUIP   | 25.1.0   |
| IC12924       | MSCOM   | 25.1.0   |
| IC12924       | DOCMAN  | 25.1.0   |
| IC12924       | WRKTSK  | 25.1.0   |
| IC12925DEMO   | ASPRED  | 25.1.0   |
| IC13001       | CFGMGR  | 25.1.0   |
| IC13001       | MPCCOM  | 25.1.0   |
| IC13001       | PARTCA  | 25.1.0   |
| IC13002       | CFGMGR  | 25.1.0   |
| IC13002       | MPCCOM  | 25.1.0   |
| IC13002       | PARTCA  | 25.1.0   |
| IC13003       | CFGMGR  | 25.1.0   |
| IC13003       | MPCCOM  | 25.1.0   |
| IC13003       | PARTCA  | 25.1.0   |
| IC13004       | CFGMGR  | 25.1.0   |
| IC13004       | MPCCOM  | 25.1.0   |
| IC13004       | PARTCA  | 25.1.0   |
| IC13005       | CFGMGR  | 25.1.0   |
| IC13005       | MPCCOM  | 25.1.0   |
| IC13005       | PARTCA  | 25.1.0   |
| IC13006       | CFGMGR  | 25.1.0   |
| IC13006       | MPCCOM  | 25.1.0   |
| IC13006       | PARTCA  | 25.1.0   |
| IC13007       | CFGMGR  | 25.1.0   |
| IC13007       | MPCCOM  | 25.1.0   |
| IC13007       | PARTCA  | 25.1.0   |
| IC13008       | ADMON   | 25.1.0   |
| IC13008       | MXCORE  | 25.1.0   |
| IC13008       | MXTS    | 25.1.0   |
| IC13008       | CFGMGR  | 25.1.0   |
| IC13008       | LPSCH   | 25.1.0   |
| IC13010       | MPCCOM  | 25.1.0   |
| IC13010       | ADCOM   | 25.1.0   |
| IC13010       | FLMEXE  | 25.1.0   |
| IC13010       | FLOPS   | 25.1.0   |
| IC13010       | DOCMAN  | 25.1.0   |
| IC13010       | STRACO  | 25.1.0   |
| IC13010       | GENRES  | 25.1.0   |
| IC13010       | WRKTSK  | 25.1.0   |
| IC13010       | MXWC    | 25.1.0   |
| IC13010       | MXCMS   | 25.1.0   |
| IC13011       | MXMP    | 25.1.0   |
| IC13012       | MXEM    | 25.1.0   |
| IC13013       | MXDIAG  | 25.1.0   |
| IC13014       | MXCMS   | 25.1.0   |
| IC13015       | MXWC    | 25.1.0   |
| IC13016       | MXMAT   | 25.1.0   |
| IC13017       | MXJM    | 25.1.0   |
| IC13018       | MXLP    | 25.1.0   |
| IC13019       | MXSC    | 25.1.0   |
| IC13020       | MXEL    | 25.1.0   |
| IC13021       | MXSP2K  | 25.1.0   |
| IC13022       | MXEXSC  | 25.1.0   |
| IC13023       | CFGVWR  | 25.1.0   |
| IC13024       | ADCOM   | 25.1.0   |
| IC13024       | FLMEXE  | 25.1.0   |
| IC13024       | FLOPS   | 25.1.0   |
| IC13024       | MPCCOM  | 25.1.0   |
| IC13024       | STRACO  | 25.1.0   |
| IC13024       | GENRES  | 25.1.0   |
| IC13024       | WRKTSK  | 25.1.0   |
| IC13024       | MXWC    | 25.1.0   |
| IC13024       | MXCMS   | 25.1.0   |
| IC13024       | DOCMAN  | 25.1.0   |
| IC13024       | ENTERP  | 25.1.0   |
| IC13026       | MXEL    | 25.1.0   |
| IC13027       | ADCON   | 25.1.0   |
| IC13027       | HMXCON  | 25.1.0   |
| IC13027       | PDMCON  | 25.1.0   |
| IC13027       | VIM     | 25.1.0   |
| IC13027       | ORDER   | 25.1.0   |
| IC13027       | ADCOM   | 25.1.0   |
| IC13027       | INVOIC  | 25.1.0   |
| IC13200TRIAL  | ADCOM   | 25.1.0   |
| IC13200TRIAL  | ADMON   | 25.1.0   |
| IC13200TRIAL  | DISCOP  | 25.1.0   |
| IC13200TRIAL  | DOCMAN  | 25.1.0   |
| IC13200TRIAL  | MXCORE  | 25.1.0   |
| IC13200TRIAL  | MPCCOM  | 25.1.0   |
| IC13200TRIAL  | STRACO  | 25.1.0   |
| IC13200TRIAL  | PARTCA  | 25.1.0   |
| IC13200TRIAL  | PERSON  | 25.1.0   |
| IC14000       | SHPOBB  | 25.1.0   |
| IC14001       | EQUBB   | 25.1.0   |
| IC14001       | PCMBB   | 25.1.0   |
| IC14002       | SALBB   | 25.1.0   |
| IC14003       | PURBB   | 25.1.0   |
| IC14004       | CALCBB  | 25.1.0   |
| IC14004       | CALLC   | 25.1.0   |
| IC14004       | DOCBB   | 25.1.0   |
| IC14004       | DOCMAN  | 25.1.0   |
| IC14004       | EQUBB   | 25.1.0   |
| IC14004       | LINABB  | 25.1.0   |
| IC14004       | LINAST  | 25.1.0   |
| IC14004       | PCMBB   | 25.1.0   |
| IC14004       | SCBB    | 25.1.0   |
| IC14004       | SUPKEY  | 25.1.0   |
| IC14005       | CFGBB   | 25.1.0   |
| IC14005       | ORDSRV  | 25.1.0   |
| IC14006       | CHANBB  | 25.1.0   |
| IC14006       | SUBCBB  | 25.1.0   |
| IC15000       | PRJREP  | 25.1.0   |
| IC15102       | CHANBB  | 25.1.0   |
| IC15102       | SUBCBB  | 25.1.0   |
| IC15103       | SALBB   | 25.1.0   |
| IC16001       | FNDREM  | 25.1.0   |
| IC16004       | TRVEXP  | 25.1.0   |
| IC16008       | FLM     | 25.1.0   |
| IC16010       | FNDREM  | 25.1.0   |
| IC16011       | FNDREM  | 25.1.0   |
| IC17200       | FINCON  | 25.1.0   |
| IC17200       | INVOIC  | 25.1.0   |
| IC17202       | RMPANL  | 25.1.0   |
| IC17301       | PAYINT  | 25.1.0   |
| IC17303       | ORDSRV  | 25.1.0   |
| IC17305       | ITS     | 25.1.0   |
| IC17306       | FSMAPP  | 25.1.0   |
| IC17307       | KYRCON  | 25.1.0   |
| IC17308       | EMIPRO  | 25.1.0   |
| IC17308       | SUSINT  | 25.1.0   |
| IC18002       | KPIMGT  | 25.1.0   |
| IC18002       | SUSMGT  | 25.1.0   |
| IC18002       | KPIBDR  | 25.1.0   |
| IC18003       | KPIMGT  | 25.1.0   |
| IC18003       | SUSMGT  | 25.1.0   |
| IC18003       | KPIBDR  | 25.1.0   |
| IC18004       | KPIMGT  | 25.1.0   |
| IC18004       | SUSMGT  | 25.1.0   |
| IC18004       | KPIBDR  | 25.1.0   |
| IC18005       | KPIMGT  | 25.1.0   |
| IC18005       | SUSMGT  | 25.1.0   |
| IC18005       | KPIBDR  | 25.1.0   |
| IC18006       | SUSINT  | 25.1.0   |
| IC18006       | EMSTD   | 25.1.0   |
| IC18006       | EMREP   | 25.1.0   |
| IC18006       | SUSBDR  | 25.1.0   |
| IC19000       | DATSVC  | 25.1.0   |
| IC19000       | DTSRC   | 25.1.0   |
| IC19000       | FNDGPT  | 25.1.0   |
| IC19000       | OPTI    | 25.1.0   |
| IC19000       | MLSRV   | 25.1.0   |
| TRIAL-IC19000 | DATSVC  | 25.1.0   |
| TRIAL-IC19000 | DTSRC   | 25.1.0   |
| TRIAL-IC19000 | FNDGPT  | 25.1.0   |
| TRIAL-IC19000 | OPTI    | 25.1.0   |
| TRIAL-IC19000 | MLSRV   | 25.1.0   |
| IC19000EA     | DATSVC  | 25.1.0   |
| IC19000EA     | DTSRC   | 25.1.0   |
| IC19000EA     | FNDGPT  | 25.1.0   |
| IC19000EA     | OPTI    | 25.1.0   |
| IC19000EA     | MLSRV   | 25.1.0   |
| IC19002       | FNDAGT  | 25.1.0   |
| IC20000       | ECILOB  | 25.1.0   |
| IC20000       | INDLOB  | 25.1.0   |
| IC20000       | KPIMGT  | 25.1.0   |
| IC20001       | INDLOB  | 25.1.0   |
| IC20001       | SMLOB   | 25.1.0   |
| IC20001       | KPIMGT  | 25.1.0   |
| IC20002       | INDLOB  | 25.1.0   |
| IC20002       | MFLOB   | 25.1.0   |
| IC20002       | KPIMGT  | 25.1.0   |
| IC20003       | EURLOB  | 25.1.0   |
| IC20003       | INDLOB  | 25.1.0   |
| IC20003       | KPIMGT  | 25.1.0   |
| IC20004       | ADLOB   | 25.1.0   |
| IC20004       | INDLOB  | 25.1.0   |
| IC20004       | KPIMGT  | 25.1.0   |
| IC20005       | TCLOB   | 25.1.0   |
| IC20005       | INDLOB  | 25.1.0   |
| IC20005       | KPIMGT  | 25.1.0   |
