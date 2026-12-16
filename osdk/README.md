<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-web4 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-web4-v1`
- **Display Name**: Web4 OaC Pipeline Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `web4OtonamiPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `web4OtonamiPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BuildManifest` (PK: `entityId`) — Declarative manifest describing a Web4 MCP component build target, its dependencies, and compilation constraints.
- `KotobaState` (PK: `entityId`) — Compiled Kotoba S-form state machine definition used by the Web4 WASM runtime for UI and desktop state transitions.
- `McpComponent` (PK: `entityId`) — A Model Context Protocol component registered in the Web4 registry, exposing tool and resource capabilities.
- `TokenContract` (PK: `entityId`) — Ethereum Solidity smart contract artifact for USDC test token minting and Safe deployment.
- `ModelAsset` (PK: `entityId`) — AI model artifact (e.g., Wan2.2 TI2V-5B) tracked through the promotion pipeline from staging to production.
- `DeploymentPipeline` (PK: `entityId`) — Orchestrated deployment pipeline instance tracking the lifecycle of a Web4 component release.
