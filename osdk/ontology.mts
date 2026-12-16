import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOfferingItem = defineObject({
  apiName: "OfferingItem",
  displayName: "Offering Item",
  pluralDisplayName: "Offering Items",
  description: "A physical item registered for the otakiage lifecycle, tracked through a state machine from registration through reuse or ritualization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    itemDescription: str(),
    registrationTimestamp: ts(),
    currentLifecycleState: str(),
    isRitualized: bool(),
    estimatedValue: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReuseRequest = defineObject({
  apiName: "ReuseRequest",
  displayName: "Reuse Request",
  pluralDisplayName: "Reuse Requests",
  description: "A request to reuse an offering item, including handover tracking and expiration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterName: str(),
    requestTimestamp: ts(),
    handoverTimestamp: ts(),
    expirationTimestamp: ts(),
    isHandoverCompleted: bool(),
    isExpired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRitualRequest = defineObject({
  apiName: "RitualRequest",
  displayName: "Ritual Request",
  pluralDisplayName: "Ritual Requests",
  description: "A request to perform a ritual (供養) on an offering item, tracking the ritualization process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterName: str(),
    requestTimestamp: ts(),
    ritualTimestamp: ts(),
    ritualType: str(),
    isRitualCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificate = defineObject({
  apiName: "Certificate",
  displayName: "Certificate",
  pluralDisplayName: "Certificates",
  description: "An issued certificate documenting the completion of an otakiage process for an item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedTimestamp: ts(),
    anchoredTimestamp: ts(),
    isAnchored: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatsuriSchedule = defineObject({
  apiName: "MatsuriSchedule",
  displayName: "Matsuri Schedule",
  pluralDisplayName: "Matsuri Schedules",
  description: "A scheduled matsuri (festival) event associated with the completion of ritualized items.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    eventDate: ts(),
    location: str(),
    expectedAttendees: int(),
    isConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentChatRecord = defineObject({
  apiName: "AgentChatRecord",
  displayName: "Agent Chat Record",
  pluralDisplayName: "Agent Chat Records",
  description: "A record of a consultation session with the domain agent, capturing guidance on otakiage processes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTimestamp: ts(),
    topicCategory: str(),
    resolutionSummary: str(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkItemHasReuseRequest = defineLink({
  apiName: "itemHasReuseRequest",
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

export const linkItemHasRitualRequest = defineLink({
  apiName: "itemHasRitualRequest",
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

export const linkRitualRequestYieldsCertificate = defineLink({
  apiName: "ritualRequestYieldsCertificate",
  one: {
    object: objRitualRequest,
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
      apiName: "ritualRequest",
      displayName: "ritualRequest",
      pluralDisplayName: "ritualRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCertificateIncludedInMatsuri = defineLink({
  apiName: "certificateIncludedInMatsuri",
  one: {
    object: objCertificate,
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
      apiName: "certificate",
      displayName: "certificate",
      pluralDisplayName: "certificate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemHasAgentConsultation = defineLink({
  apiName: "itemHasAgentConsultation",
  one: {
    object: objOfferingItem,
    metadata: {
      apiName: "agentChatRecords",
      displayName: "agentChatRecords",
      pluralDisplayName: "agentChatRecords",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiOtakiageToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiOtakiageGovernedRecords",
      displayName: "itonamiOtakiageGovernedRecords",
      pluralDisplayName: "itonamiOtakiageGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOfferingItem,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiOtakiageToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiOtakiageDomainItems",
      displayName: "itonamiOtakiageDomainItems",
      pluralDisplayName: "itonamiOtakiageDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOfferingItem,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitOfferingItem = defineCreateObjectAction({
  objectType: objOfferingItem,
  apiName: "submit-offering-item",
  displayName: "Submit Offering Item",
  description: "Register a new item into the otakiage lifecycle, transitioning it to the registered state.",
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
  description: "Create a reuse request for an offering item, transitioning the item to reuse_open state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterName: reqStr(),
    requestTimestamp: reqTs(),
    handoverTimestamp: reqTs(),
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
  description: "Create a ritual request for an offering item, transitioning the item to ritual_pending state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterName: reqStr(),
    requestTimestamp: reqTs(),
    ritualTimestamp: reqTs(),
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
  description: "Issue a certificate documenting the completion of the otakiage process for an item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedTimestamp: reqTs(),
    anchoredTimestamp: reqTs(),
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
  description: "Schedule a matsuri event to honor ritualized items and their certificates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    eventDate: reqTs(),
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
  description: "Record a consultation session with the domain agent regarding otakiage processes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTimestamp: reqTs(),
    topicCategory: reqStr(),
    resolutionSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
