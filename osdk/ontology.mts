import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-otakiage under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOfferingItem = defineObject({
  apiName: "OfferingItem",
  displayName: "Offering Item",
  pluralDisplayName: "Offering Items",
  description: "An item registered for reuse or ritual disposal (お焚き上げ), tracked through a state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    itemDescription: str(),
    registrationTimestamp: ts(),
    currentState: str(),
    isDisposed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReuseRequest = defineObject({
  apiName: "ReuseRequest",
  displayName: "Reuse Request",
  pluralDisplayName: "Reuse Requests",
  description: "A request to reuse an offering item, linking a requester to a specific item in reuse_open state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterName: str(),
    requestTimestamp: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRitualRequest = defineObject({
  apiName: "RitualRequest",
  displayName: "Ritual Request",
  pluralDisplayName: "Ritual Requests",
  description: "A request to perform a ritual (供養) on an item, transitioning it to ritual_pending state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterName: str(),
    requestTimestamp: ts(),
    ritualType: str(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificate = defineObject({
  apiName: "Certificate",
  displayName: "Certificate",
  pluralDisplayName: "Certificates",
  description: "A certificate issued or anchored for an item's disposal or reuse completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateType: str(),
    issuedTimestamp: ts(),
    anchorTxHash: str(),
    isAnchored: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatsuriSchedule = defineObject({
  apiName: "MatsuriSchedule",
  displayName: "Matsuri Schedule",
  pluralDisplayName: "Matsuri Schedules",
  description: "A scheduled festival (お祭り) event associated with completed rituals or reuse handovers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    scheduledDate: ts(),
    location: str(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentChatRecord = defineObject({
  apiName: "AgentChatRecord",
  displayName: "Agent Chat Record",
  pluralDisplayName: "Agent Chat Records",
  description: "A recorded consultation message (相談) related to item lifecycle decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageContent: str(),
    messageTimestamp: ts(),
    chatRole: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkItemReuseRequests = defineLink({
  apiName: "itemReuseRequests",
  one: {
    object: objOfferingItem,
    metadata: {
      apiName: "reuseRequests",
      displayName: "reuseRequests",
      pluralDisplayName: "reuseRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReuseRequest,
    metadata: {
      apiName: "offeringItem",
      displayName: "offeringItem",
      pluralDisplayName: "offeringItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemRitualRequests = defineLink({
  apiName: "itemRitualRequests",
  one: {
    object: objOfferingItem,
    metadata: {
      apiName: "ritualRequests",
      displayName: "ritualRequests",
      pluralDisplayName: "ritualRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRitualRequest,
    metadata: {
      apiName: "offeringItem",
      displayName: "offeringItem",
      pluralDisplayName: "offeringItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemCertificates = defineLink({
  apiName: "itemCertificates",
  one: {
    object: objOfferingItem,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificate,
    metadata: {
      apiName: "offeringItem",
      displayName: "offeringItem",
      pluralDisplayName: "offeringItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRitualRequestMatsuri = defineLink({
  apiName: "ritualRequestMatsuri",
  one: {
    object: objRitualRequest,
    metadata: {
      apiName: "matsuriSchedules",
      displayName: "matsuriSchedules",
      pluralDisplayName: "matsuriSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatsuriSchedule,
    metadata: {
      apiName: "ritualRequest",
      displayName: "ritualRequest",
      pluralDisplayName: "ritualRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemAgentChats = defineLink({
  apiName: "itemAgentChats",
  one: {
    object: objOfferingItem,
    metadata: {
      apiName: "agentChats",
      displayName: "agentChats",
      pluralDisplayName: "agentChats",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentChatRecord,
    metadata: {
      apiName: "offeringItem",
      displayName: "offeringItem",
      pluralDisplayName: "offeringItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitOfferingItem = defineCreateObjectAction({
  objectType: objOfferingItem,
  apiName: "submit-offering-item",
  displayName: "Submit Offering Item",
  description: "Register a new item into the state machine, transitioning it to registered state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    itemDescription: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestItemReuse = defineCreateObjectAction({
  objectType: objReuseRequest,
  apiName: "request-item-reuse",
  displayName: "Request Item Reuse",
  description: "Create a reuse request for an item currently in reuse_open state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterName: reqStr(),
    requestTimestamp: reqTs(),
    isFulfilled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestItemRitual = defineCreateObjectAction({
  objectType: objRitualRequest,
  apiName: "request-item-ritual",
  displayName: "Request Item Ritual",
  description: "Request a ritual (供養) for an item, transitioning it to ritual_pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterName: reqStr(),
    requestTimestamp: reqTs(),
    ritualType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueItemCertificate = defineCreateObjectAction({
  objectType: objCertificate,
  apiName: "issue-item-certificate",
  displayName: "Issue Item Certificate",
  description: "Issue a certificate for a completed item lifecycle (handover or ritualized).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateType: reqStr(),
    issuedTimestamp: reqTs(),
    anchorTxHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMatsuriEvent = defineCreateObjectAction({
  objectType: objMatsuriSchedule,
  apiName: "schedule-matsuri-event",
  displayName: "Schedule Matsuri Event",
  description: "Schedule a festival event associated with a completed ritual or handover.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    scheduledDate: reqTs(),
    location: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAgentConsultation = defineCreateObjectAction({
  objectType: objAgentChatRecord,
  apiName: "record-agent-consultation",
  displayName: "Record Agent Consultation",
  description: "Record a consultation message related to item lifecycle decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    messageContent: reqStr(),
    messageTimestamp: reqTs(),
    chatRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
