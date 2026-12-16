export const REPO_FULL_NAME = "cloud-itonami/app-itonami-web4" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-web4-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.web4otonamipipeline" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWeb4" as const;
export const ONTOLOGY_DISPLAY_NAME = "Web4 OaC Pipeline Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Web4 MCP component build, Kotoba state compilation, token contract deployment, and model asset promotion pipeline." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "web4OtonamiPipelineToRepositoryAnchor",
    "fromObject": "BuildManifest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "web4OtonamiPipelineToCanonicalParent",
    "fromObject": "BuildManifest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/web4-otonami-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BuildManifest": "entityId",
  "KotobaState": "entityId",
  "McpComponent": "entityId",
  "TokenContract": "entityId",
  "ModelAsset": "entityId",
  "DeploymentPipeline": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-mcp-component": {
    "objectType": "McpComponent",
    "primaryKey": "entityId"
  },
  "compile-kotoba-state": {
    "objectType": "KotobaState",
    "primaryKey": "entityId"
  },
  "deploy-token-contract": {
    "objectType": "TokenContract",
    "primaryKey": "entityId"
  },
  "promote-model-asset": {
    "objectType": "ModelAsset",
    "primaryKey": "entityId"
  },
  "trigger-deployment-pipeline": {
    "objectType": "DeploymentPipeline",
    "primaryKey": "entityId"
  },
  "validate-build-manifest": {
    "objectType": "BuildManifest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
