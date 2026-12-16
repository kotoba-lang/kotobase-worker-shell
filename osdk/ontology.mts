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

export const objRequestPolicy = defineObject({
  apiName: "RequestPolicy",
  displayName: "Request Policy",
  pluralDisplayName: "Request Policys",
  description: "Pure request policy governing write authorization, effective surface resolution, and header normalization for a kotobase protocol Worker request.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    writeAllowed: bool(),
    authorizedWriteAllowed: bool(),
    readAuthRequired: bool(),
    effectiveSurface: str(),
    normalizedHeaders: str(),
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

export const objCacaoVerification = defineObject({
  apiName: "CacaoVerification",
  displayName: "CACAO Verification",
  pluralDisplayName: "CACAO Verifications",
  description: "Edge-level CACAO (Capability-based Authorization) verification record using WebCrypto for a kotobase Worker request.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    biscuitId: str(),
    verified: bool(),
    signatureAlgorithm: str(),
    verificationTimestamp: ts(),
    expiryTimestamp: ts(),
    policyId: str(),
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

export const objR2StoreMaterialization = defineObject({
  apiName: "R2StoreMaterialization",
  displayName: "R2 Store Materialization",
  pluralDisplayName: "R2 Store Materializations",
  description: "Per-request in-memory materialization hydrated from and diffed back to the R2 object store (ADR-2607177500).",
  primaryKeyPropertyApiName: "materializationId",
  titlePropertyApiName: "materializationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    materializationId: str(),
    r2BucketName: str(),
    headChainId: str(),
    hydrated: bool(),
    diffApplied: bool(),
    materializedAt: ts(),
    verificationId: str(),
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

export const objGraphResolution = defineObject({
  apiName: "GraphResolution",
  displayName: "Graph Resolution",
  pluralDisplayName: "Graph Resolutions",
  description: "Pure graph resolution determining which R2 head/chain a request targets (ADR-2607178000).",
  primaryKeyPropertyApiName: "resolutionId",
  titlePropertyApiName: "resolutionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    resolutionId: str(),
    targetChainId: str(),
    targetHeadId: str(),
    resolved: bool(),
    resolvedAt: ts(),
    materializationId: str(),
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

export const objQuerySurface = defineObject({
  apiName: "QuerySurface",
  displayName: "Query Surface",
  pluralDisplayName: "Query Surfaces",
  description: "A registered query-dialect surface (SPARQL 1.1, openCypher, Gremlin, or GraphQL) composed onto the Worker shell.",
  primaryKeyPropertyApiName: "surfaceId",
  titlePropertyApiName: "surfaceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    surfaceId: str(),
    dialectName: str(),
    pathSurface: str(),
    active: bool(),
    registeredAt: ts(),
    resolutionId: str(),
    entryId: str(),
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

export const objWorkerShellEntry = defineObject({
  apiName: "WorkerShellEntry",
  displayName: "Worker Shell Entry",
  pluralDisplayName: "Worker Shell Entrys",
  description: "The Cloudflare Worker fetch entry point handling request/ring bridging for a kotobase protocol Worker.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    workerName: str(),
    ringBridged: bool(),
    requestCount: int(),
    lastInvokedAt: ts(),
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

export const linkPolicyGovernsVerification = defineLink({
  apiName: "policyGovernsVerification",
  one: {
    object: objRequestPolicy,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCacaoVerification,
    metadata: {
      apiName: "governedVerifications",
      displayName: "governedVerifications",
      pluralDisplayName: "governedVerifications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkVerificationAuthorizesMaterialization = defineLink({
  apiName: "verificationAuthorizesMaterialization",
  one: {
    object: objCacaoVerification,
    metadata: {
      apiName: "authorizingVerifications",
      displayName: "authorizingVerifications",
      pluralDisplayName: "authorizingVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objR2StoreMaterialization,
    metadata: {
      apiName: "authorizedMaterializations",
      displayName: "authorizedMaterializations",
      pluralDisplayName: "authorizedMaterializations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const linkMaterializationTargetsResolution = defineLink({
  apiName: "materializationTargetsResolution",
  one: {
    object: objR2StoreMaterialization,
    metadata: {
      apiName: "targetingMaterializations",
      displayName: "targetingMaterializations",
      pluralDisplayName: "targetingMaterializations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphResolution,
    metadata: {
      apiName: "targetedResolutions",
      displayName: "targetedResolutions",
      pluralDisplayName: "targetedResolutions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "materializationId",
});

export const linkResolutionFeedsSurface = defineLink({
  apiName: "resolutionFeedsSurface",
  one: {
    object: objGraphResolution,
    metadata: {
      apiName: "feedingResolutions",
      displayName: "feedingResolutions",
      pluralDisplayName: "feedingResolutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuerySurface,
    metadata: {
      apiName: "fedSurfaces",
      displayName: "fedSurfaces",
      pluralDisplayName: "fedSurfaces",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "resolutionId",
});

export const linkSurfaceRoutedByEntry = defineLink({
  apiName: "surfaceRoutedByEntry",
  one: {
    object: objWorkerShellEntry,
    metadata: {
      apiName: "routingEntries",
      displayName: "routingEntries",
      pluralDisplayName: "routingEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuerySurface,
    metadata: {
      apiName: "routedSurfaces",
      displayName: "routedSurfaces",
      pluralDisplayName: "routedSurfaces",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaseWorkerShellToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaseWorkerShellGovernedRecords",
      displayName: "kotobaseWorkerShellGovernedRecords",
      pluralDisplayName: "kotobaseWorkerShellGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRequestPolicy,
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
  apiName: "kotobaseWorkerShellToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaseWorkerShellDomainItems",
      displayName: "kotobaseWorkerShellDomainItems",
      pluralDisplayName: "kotobaseWorkerShellDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRequestPolicy,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAuthorizeRequestPolicy = defineCreateObjectAction({
  objectType: objRequestPolicy,
  apiName: "authorize-request-policy",
  displayName: "Authorize Request Policy",
  description: "Evaluate and set the write authorization state for a request policy, determining whether write and authorized-write operations are permitted.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    writeAllowed: reqBool(),
    authorizedWriteAllowed: reqBool(),
    readAuthRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCacaoBiscuit = defineCreateObjectAction({
  objectType: objCacaoVerification,
  apiName: "verify-cacao-biscuit",
  displayName: "Verify CACAO Biscuit",
  description: "Perform edge-level CACAO verification of a presented biscuit using WebCrypto, recording the verification result and expiry.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    biscuitId: reqStr(),
    verified: reqBool(),
    signatureAlgorithm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHydrateR2Materialization = defineCreateObjectAction({
  objectType: objR2StoreMaterialization,
  apiName: "hydrate-r2-materialization",
  displayName: "Hydrate R2 Materialization",
  description: "Hydrate a per-request in-memory materialization from the R2 object store and prepare for diff-back on completion.",
  status: "active",
  parameterConfiguration: {
    materializationId: reqStr(),
    r2BucketName: reqStr(),
    headChainId: reqStr(),
    hydrated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveGraphChain = defineCreateObjectAction({
  objectType: objGraphResolution,
  apiName: "resolve-graph-chain",
  displayName: "Resolve Graph Chain",
  description: "Resolve which R2 head/chain a request targets according to the graph resolution rules (ADR-2607178000).",
  status: "active",
  parameterConfiguration: {
    resolutionId: reqStr(),
    targetChainId: reqStr(),
    targetHeadId: reqStr(),
    resolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterQuerySurface = defineCreateObjectAction({
  objectType: objQuerySurface,
  apiName: "register-query-surface",
  displayName: "Register Query Surface",
  description: "Register a new query-dialect surface (SPARQL, openCypher, Gremlin, or GraphQL) onto the Worker shell surfaces registry.",
  status: "active",
  parameterConfiguration: {
    surfaceId: reqStr(),
    dialectName: reqStr(),
    pathSurface: reqStr(),
    active: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInvokeWorkerShell = defineCreateObjectAction({
  objectType: objWorkerShellEntry,
  apiName: "invoke-worker-shell",
  displayName: "Invoke Worker Shell",
  description: "Invoke the Worker fetch entry point, bridging the incoming request to the appropriate ring and query surface.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    workerName: reqStr(),
    ringBridged: reqBool(),
    requestCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
