export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-est" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166estmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Est" as const;
export const ONTOLOGY_DISPLAY_NAME = "Estonia Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering Estonia (ISO 3166 EST), its MarketEntry-LLM advisor, the seven-check Compliance Governor, procurement registration, a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-est-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JurisdictionAssessment": "assessmentId",
  "MarketEntryEngagement": "engagementId",
  "ComplianceCheck": "checkId",
  "ProcurementFiling": "filingId",
  "StatuteProvision": "provisionId",
  "GovernorDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-market-entry-engagement": {
    "objectType": "MarketEntryEngagement",
    "primaryKey": "engagementId"
  },
  "advance-engagement-phase": {
    "objectType": "MarketEntryEngagement",
    "primaryKey": "engagementId"
  },
  "evaluate-compliance-check": {
    "objectType": "ComplianceCheck",
    "primaryKey": "checkId"
  },
  "submit-procurement-filing": {
    "objectType": "ProcurementFiling",
    "primaryKey": "filingId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
