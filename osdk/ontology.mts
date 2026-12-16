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

export const objDeploymentArtifact = defineObject({
  apiName: "DeploymentArtifact",
  displayName: "Deployment Artifact",
  pluralDisplayName: "Deployment Artifacts",
  description: "A versioned, signed build artifact eligible for promotion through the release pipeline to edge hosts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactVersion: str(),
    buildDigest: str(),
    buildTimestamp: ts(),
    artifactSizeBytes: int(),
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

export const objEdgeConnection = defineObject({
  apiName: "EdgeConnection",
  displayName: "Edge Connection",
  pluralDisplayName: "Edge Connections",
  description: "A network connection record between a Watashi host and a remote peer node in the mesh.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    connectionState: str(),
    latencyMs: dbl(),
    bandwidthKbps: dbl(),
    lastHeartbeat: ts(),
    tlsVersion: str(),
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

export const objEdgeModule = defineObject({
  apiName: "EdgeModule",
  displayName: "Edge Module",
  pluralDisplayName: "Edge Modules",
  description: "A deployable WASM or native module that extends Watashi host capabilities at the edge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    moduleType: str(),
    moduleDigest: str(),
    deployed: bool(),
    moduleSizeBytes: int(),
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

export const objNetworkDiscoveryRecord = defineObject({
  apiName: "NetworkDiscoveryRecord",
  displayName: "Network Discovery Record",
  pluralDisplayName: "Network Discovery Records",
  description: "A record of a peer discovered on the local or WAN network during mDNS or manual registration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    peerHostname: str(),
    peerPort: int(),
    discoveryMethod: str(),
    discoveryTimestamp: ts(),
    trusted: bool(),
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

export const objReleasePipeline = defineObject({
  apiName: "ReleasePipeline",
  displayName: "Release Pipeline",
  pluralDisplayName: "Release Pipelines",
  description: "A CI/CD pipeline record tracking artifact promotion stages from build through deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStage: str(),
    pipelineStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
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

export const objWatashiHostProcess = defineObject({
  apiName: "WatashiHostProcess",
  displayName: "Watashi Host Process",
  pluralDisplayName: "Watashi Host Processes",
  description: "A running Watashi native host process instance on a target machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processId: int(),
    hostVersion: str(),
    cpuUsagePercent: dbl(),
    memoryResidentKb: int(),
    startedAt: ts(),
    healthy: bool(),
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

export const linkHostProcessCarriesModule = defineLink({
  apiName: "hostProcessCarriesModule",
  one: {
    object: objWatashiHostProcess,
    metadata: {
      apiName: "hostProcesses",
      displayName: "hostProcesses",
      pluralDisplayName: "hostProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeModule,
    metadata: {
      apiName: "deployedModules",
      displayName: "deployedModules",
      pluralDisplayName: "deployedModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeConnectionLinksPeer = defineLink({
  apiName: "edgeConnectionLinksPeer",
  one: {
    object: objEdgeConnection,
    metadata: {
      apiName: "connections",
      displayName: "connections",
      pluralDisplayName: "connections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkDiscoveryRecord,
    metadata: {
      apiName: "discoveryRecord",
      displayName: "discoveryRecord",
      pluralDisplayName: "discoveryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReleasePipelinePromotesArtifact = defineLink({
  apiName: "releasePipelinePromotesArtifact",
  one: {
    object: objReleasePipeline,
    metadata: {
      apiName: "pipelines",
      displayName: "pipelines",
      pluralDisplayName: "pipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentArtifact,
    metadata: {
      apiName: "promotedArtifacts",
      displayName: "promotedArtifacts",
      pluralDisplayName: "promotedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentArtifactContainsModule = defineLink({
  apiName: "deploymentArtifactContainsModule",
  one: {
    object: objDeploymentArtifact,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeModule,
    metadata: {
      apiName: "bundledModules",
      displayName: "bundledModules",
      pluralDisplayName: "bundledModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNetworkDiscoveryRecordEstablishesConnection = defineLink({
  apiName: "networkDiscoveryRecordEstablishesConnection",
  one: {
    object: objNetworkDiscoveryRecord,
    metadata: {
      apiName: "discoveryRecords",
      displayName: "discoveryRecords",
      pluralDisplayName: "discoveryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeConnection,
    metadata: {
      apiName: "establishedConnections",
      displayName: "establishedConnections",
      pluralDisplayName: "establishedConnections",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "watashiRuntimeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "watashiRuntimeGovernedRecords",
      displayName: "watashiRuntimeGovernedRecords",
      pluralDisplayName: "watashiRuntimeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentArtifact,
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
  apiName: "watashiRuntimeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "watashiRuntimeDomainItems",
      displayName: "watashiRuntimeDomainItems",
      pluralDisplayName: "watashiRuntimeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDiscoveryPeer = defineCreateObjectAction({
  objectType: objNetworkDiscoveryRecord,
  apiName: "register-discovery-peer",
  displayName: "Register Discovery Peer",
  description: "Registers a new peer node into the discovery record set, validating hostname format and port range before admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    peerHostname: reqStr(),
    peerPort: reqInt(),
    discoveryMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployEdgeModule = defineCreateObjectAction({
  objectType: objEdgeModule,
  apiName: "deploy-edge-module",
  displayName: "Deploy Edge Module",
  description: "Deploys a validated edge module onto a target Watashi host process, verifying digest integrity and egress policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    moduleType: reqStr(),
    moduleDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteReleaseArtifact = defineCreateObjectAction({
  objectType: objDeploymentArtifact,
  apiName: "promote-release-artifact",
  displayName: "Promote Release Artifact",
  description: "Promotes a deployment artifact from VALIDATE_ONLY to VALIDATE_AND_EXECUTE, advancing the release pipeline stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactVersion: reqStr(),
    buildDigest: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartHostProcess = defineCreateObjectAction({
  objectType: objWatashiHostProcess,
  apiName: "start-host-process",
  displayName: "Start Host Process",
  description: "Launches a new Watashi native host process instance with the specified configuration and records the process lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processId: reqInt(),
    hostVersion: reqStr(),
    cpuUsagePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseEdgeConnection = defineCreateObjectAction({
  objectType: objEdgeConnection,
  apiName: "close-edge-connection",
  displayName: "Close Edge Connection",
  description: "Gracefully terminates an active edge connection, updating state to CLOSED and recording the teardown timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    connectionState: reqStr(),
    latencyMs: reqDbl(),
    bandwidthKbps: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
