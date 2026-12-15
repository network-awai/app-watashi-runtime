export const REPO_FULL_NAME = "network-awai/app-watashi-runtime" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-watashi-runtime-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.watashiruntime" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWatashiRuntime" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watashi Runtime Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Watashi runtime platform covering native host processes, WASM edge modules, network discovery, and deployment artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/watashi-runtime-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WatashiHostProcess": "entityId",
  "EdgeModule": "entityId",
  "NetworkDiscoveryRecord": "entityId",
  "DeploymentArtifact": "entityId",
  "EdgeConnection": "entityId",
  "ReleasePipeline": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "start-host-process": {
    "objectType": "WatashiHostProcess",
    "primaryKey": "entityId"
  },
  "deploy-edge-module": {
    "objectType": "EdgeModule",
    "primaryKey": "entityId"
  },
  "register-discovery-peer": {
    "objectType": "NetworkDiscoveryRecord",
    "primaryKey": "entityId"
  },
  "promote-release-artifact": {
    "objectType": "DeploymentArtifact",
    "primaryKey": "entityId"
  },
  "close-edge-connection": {
    "objectType": "EdgeConnection",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
