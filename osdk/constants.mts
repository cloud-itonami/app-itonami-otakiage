export const REPO_FULL_NAME = "cloud-itonami/app-itonami-otakiage" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-otakiage-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiotakiage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOtakiage" as const;
export const ONTOLOGY_DISPLAY_NAME = "Otakiage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Otakiage (お焚き上げ) ritual-item lifecycle, covering item registration, reuse requests, ritual requests, certificates, matsuri scheduling, and agent consultations." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiOtakiageToRepositoryAnchor",
    "fromObject": "OfferingItem",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiOtakiageToCanonicalParent",
    "fromObject": "OfferingItem",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-otakiage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OfferingItem": "entityId",
  "ReuseRequest": "entityId",
  "RitualRequest": "entityId",
  "Certificate": "entityId",
  "MatsuriSchedule": "entityId",
  "AgentChatRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-offering-item": {
    "objectType": "OfferingItem",
    "primaryKey": "entityId"
  },
  "request-item-reuse": {
    "objectType": "ReuseRequest",
    "primaryKey": "entityId"
  },
  "request-item-ritual": {
    "objectType": "RitualRequest",
    "primaryKey": "entityId"
  },
  "issue-item-certificate": {
    "objectType": "Certificate",
    "primaryKey": "entityId"
  },
  "schedule-matsuri-event": {
    "objectType": "MatsuriSchedule",
    "primaryKey": "entityId"
  },
  "record-agent-consultation": {
    "objectType": "AgentChatRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
