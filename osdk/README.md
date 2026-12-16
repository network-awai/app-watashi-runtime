<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-watashi-runtime — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-watashi-runtime-v1`
- **Display Name**: Watashi Runtime Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `watashiRuntimeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `watashiRuntimeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DeploymentArtifact` (PK: `entityId`) — A versioned, signed build artifact eligible for promotion through the release pipeline to edge hosts.
- `EdgeConnection` (PK: `entityId`) — A network connection record between a Watashi host and a remote peer node in the mesh.
- `EdgeModule` (PK: `entityId`) — A deployable WASM or native module that extends Watashi host capabilities at the edge.
- `NetworkDiscoveryRecord` (PK: `entityId`) — A record of a peer discovered on the local or WAN network during mDNS or manual registration.
- `ReleasePipeline` (PK: `entityId`) — A CI/CD pipeline record tracking artifact promotion stages from build through deployment.
- `WatashiHostProcess` (PK: `entityId`) — A running Watashi native host process instance on a target machine.
