export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-sdn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sdnmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Sdn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sudan Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Sudan (SDN) public-sector market-entry and procurement compliance service, modelling the six-check Governor pipeline, append-only audit ledger, and jurisdictional fact catalog." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sdn-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JurisdictionDossier": "entityId",
  "GovernorCheck": "entityId",
  "MarketEntryOperation": "entityId",
  "AuditLedgerEntry": "entityId",
  "RegulatoryFact": "entityId",
  "AdvisorAssessment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-jurisdiction-compliance": {
    "objectType": "MarketEntryOperation",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "catalog-regulatory-fact": {
    "objectType": "RegulatoryFact",
    "primaryKey": "entityId"
  },
  "generate-advisor-assessment": {
    "objectType": "AdvisorAssessment",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
