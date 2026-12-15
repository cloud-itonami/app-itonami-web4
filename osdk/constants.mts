export const REPO_FULL_NAME = "cloud-itonami/app-itonami-web4" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-web4-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiweb4ontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWeb4" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Web4 Product Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami Web4 application platform covering token contracts, MCP components, Kotoba S-form state machines, and deployment pipelines." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-web4-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TokenContract": "entityId",
  "McpComponent": "entityId",
  "KotobaState": "entityId",
  "DeploymentPipeline": "entityId",
  "ModelAsset": "entityId",
  "BuildManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "deploy-token-contract": {
    "objectType": "TokenContract",
    "primaryKey": "entityId"
  },
  "activate-mcp-component": {
    "objectType": "McpComponent",
    "primaryKey": "entityId"
  },
  "compile-kotoba-state": {
    "objectType": "KotobaState",
    "primaryKey": "entityId"
  },
  "promote-model-asset": {
    "objectType": "ModelAsset",
    "primaryKey": "entityId"
  },
  "validate-build-manifest": {
    "objectType": "BuildManifest",
    "primaryKey": "entityId"
  },
  "trigger-deployment-pipeline": {
    "objectType": "DeploymentPipeline",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
