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
  description: "Common governed interface for network-awai/app-watashi-runtime under ADR-2608130100 and ADR-0093.",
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

export const objWatashiHostProcess = defineObject({
  apiName: "WatashiHostProcess",
  displayName: "Watashi Host Process",
  pluralDisplayName: "Watashi Host Processes",
  description: "A running instance of the native Watashi host binary that orchestrates edge discovery, networking, and UI rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processId: int(),
    hostVersion: str(),
    isRunning: bool(),
    startedAt: ts(),
    platform: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeModule = defineObject({
  apiName: "EdgeModule",
  displayName: "Edge Module",
  pluralDisplayName: "Edge Modules",
  description: "A WASM-based edge module (etzhayyim) deployed to the Watashi runtime for actor-side computation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    kotodamaVersion: str(),
    entryPoint: str(),
    isActive: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkDiscoveryRecord = defineObject({
  apiName: "NetworkDiscoveryRecord",
  displayName: "Network Discovery Record",
  pluralDisplayName: "Network Discovery Records",
  description: "A record of peer discovery events on the local network managed by the watashi-host discovery subsystem.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    peerAddress: str(),
    discoveryProtocol: str(),
    signalStrength: dbl(),
    discoveredAt: ts(),
    isReachable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentArtifact = defineObject({
  apiName: "DeploymentArtifact",
  displayName: "Deployment Artifact",
  pluralDisplayName: "Deployment Artifacts",
  description: "A build artifact produced by the release workflow for distribution to target environments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    artifactType: str(),
    buildCommit: str(),
    builtAt: ts(),
    isSigned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeConnection = defineObject({
  apiName: "EdgeConnection",
  displayName: "Edge Connection",
  pluralDisplayName: "Edge Connections",
  description: "An active network connection between the Watashi host and a deployed edge module or remote peer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    connectionProtocol: str(),
    bytesSent: int(),
    bytesReceived: int(),
    latencyMs: dbl(),
    openedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReleasePipeline = defineObject({
  apiName: "ReleasePipeline",
  displayName: "Release Pipeline",
  pluralDisplayName: "Release Pipelines",
  description: "A GitHub Actions release workflow run that produces and publishes deployment artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowName: str(),
    runNumber: int(),
    triggerBranch: str(),
    startedAt: ts(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostedEdgeModules = defineLink({
  apiName: "hostedEdgeModules",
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
      apiName: "edgeModules",
      displayName: "edgeModules",
      pluralDisplayName: "edgeModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiscoveredPeers = defineLink({
  apiName: "discoveredPeers",
  one: {
    object: objWatashiHostProcess,
    metadata: {
      apiName: "hostProcessesViaDiscoveredPeers",
      displayName: "hostProcessesViaDiscoveredPeers",
      pluralDisplayName: "hostProcessesViaDiscoveredPeers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkDiscoveryRecord,
    metadata: {
      apiName: "discoveryRecords",
      displayName: "discoveryRecords",
      pluralDisplayName: "discoveryRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActiveConnections = defineLink({
  apiName: "activeConnections",
  one: {
    object: objEdgeModule,
    metadata: {
      apiName: "edgeModules",
      displayName: "edgeModules",
      pluralDisplayName: "edgeModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeConnection,
    metadata: {
      apiName: "connections",
      displayName: "connections",
      pluralDisplayName: "connections",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedArtifacts = defineLink({
  apiName: "producedArtifacts",
  one: {
    object: objReleasePipeline,
    metadata: {
      apiName: "releasePipelines",
      displayName: "releasePipelines",
      pluralDisplayName: "releasePipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentArtifact,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeployedToHost = defineLink({
  apiName: "deployedToHost",
  one: {
    object: objDeploymentArtifact,
    metadata: {
      apiName: "deploymentArtifacts",
      displayName: "deploymentArtifacts",
      pluralDisplayName: "deploymentArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWatashiHostProcess,
    metadata: {
      apiName: "hostProcesses",
      displayName: "hostProcesses",
      pluralDisplayName: "hostProcesses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionStartHostProcess = defineCreateObjectAction({
  objectType: objWatashiHostProcess,
  apiName: "start-host-process",
  displayName: "Start Host Process",
  description: "Launches a new Watashi host process instance and records its startup metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processId: reqInt(),
    hostVersion: reqStr(),
    isRunning: reqBool(),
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
  description: "Deploys a WASM edge module to the Watashi runtime and marks it as active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    kotodamaVersion: reqStr(),
    entryPoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDiscoveryPeer = defineCreateObjectAction({
  objectType: objNetworkDiscoveryRecord,
  apiName: "register-discovery-peer",
  displayName: "Register Discovery Peer",
  description: "Registers a newly discovered network peer with its protocol and signal metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    peerAddress: reqStr(),
    discoveryProtocol: reqStr(),
    signalStrength: reqDbl(),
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
  description: "Promotes a built artifact to a target environment and updates its signed status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    artifactType: reqStr(),
    buildCommit: reqStr(),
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
  description: "Gracefully terminates an active edge connection and records final metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    connectionProtocol: reqStr(),
    bytesSent: reqInt(),
    bytesReceived: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
