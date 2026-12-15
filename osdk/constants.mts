export const REPO_FULL_NAME = "cloud-itonami/app-itonami-otakiage" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-otakiage-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.otakiageritualregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOtakiage" as const;
export const ONTOLOGY_DISPLAY_NAME = "Otakiage Ritual Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking items through their lifecycle from registration through reuse, expiry, and ritual disposal, with certificates and festival scheduling." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/otakiage-ritual-registry-osdk/1" as const;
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
