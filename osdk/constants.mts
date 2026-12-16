export const REPO_FULL_NAME = "network-awai/app-watashi-runtime" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-watashi-runtime-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.watashiruntime" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWatashiRuntime" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watashi Runtime Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Watashi edge-host runtime covering peer discovery, module deployment, release promotion, and host process lifecycle management." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "watashiRuntimeToRepositoryAnchor",
    "fromObject": "DeploymentArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "watashiRuntimeToCanonicalParent",
    "fromObject": "DeploymentArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/watashi-runtime-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeploymentArtifact": "entityId",
  "EdgeConnection": "entityId",
  "EdgeModule": "entityId",
  "NetworkDiscoveryRecord": "entityId",
  "ReleasePipeline": "entityId",
  "WatashiHostProcess": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-discovery-peer": {
    "objectType": "NetworkDiscoveryRecord",
    "primaryKey": "entityId"
  },
  "deploy-edge-module": {
    "objectType": "EdgeModule",
    "primaryKey": "entityId"
  },
  "promote-release-artifact": {
    "objectType": "DeploymentArtifact",
    "primaryKey": "entityId"
  },
  "start-host-process": {
    "objectType": "WatashiHostProcess",
    "primaryKey": "entityId"
  },
  "close-edge-connection": {
    "objectType": "EdgeConnection",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
