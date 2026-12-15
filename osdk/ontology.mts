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
  description: "Common governed interface for cloud-itonami/app-itonami-web4 under ADR-2608130100 and ADR-0093.",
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

export const objTokenContract = defineObject({
  apiName: "TokenContract",
  displayName: "Token Contract",
  pluralDisplayName: "Token Contracts",
  description: "A Solidity smart contract deployed on-chain for token minting or transfer operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractAddress: str(),
    tokenSymbol: str(),
    chainId: int(),
    isMinter: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpComponent = defineObject({
  apiName: "McpComponent",
  displayName: "MCP Component",
  pluralDisplayName: "MCP Components",
  description: "A Model Context Protocol component providing tooling or state integration for the Web4 application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentId: str(),
    displayName: str(),
    runtime: str(),
    isActive: bool(),
    lastBuildAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaState = defineObject({
  apiName: "KotobaState",
  displayName: "Kotoba State Definition",
  pluralDisplayName: "Kotoba State Definitions",
  description: "A Kotoba S-form state machine definition governing application lifecycle transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateName: str(),
    transitionCount: int(),
    isTerminal: bool(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentPipeline = defineObject({
  apiName: "DeploymentPipeline",
  displayName: "Deployment Pipeline",
  pluralDisplayName: "Deployment Pipelines",
  description: "A CI/CD pipeline definition for deploying contracts or components to target environments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineId: str(),
    targetEnvironment: str(),
    triggerType: str(),
    lastRunAt: ts(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelAsset = defineObject({
  apiName: "ModelAsset",
  displayName: "Model Asset",
  pluralDisplayName: "Model Assets",
  description: "An AI model asset stored in the data layer for generation or inference tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelId: str(),
    modelFamily: str(),
    parameterCount: int(),
    storagePath: str(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildManifest = defineObject({
  apiName: "BuildManifest",
  displayName: "Build Manifest",
  pluralDisplayName: "Build Manifests",
  description: "A manifest artifact produced by build tooling to track component or model build state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestId: str(),
    sourceArtifact: str(),
    buildTool: str(),
    generatedAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTokenContractDeployedVia = defineLink({
  apiName: "tokenContractDeployedVia",
  one: {
    object: objTokenContract,
    metadata: {
      apiName: "deployments",
      displayName: "deployments",
      pluralDisplayName: "deployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentPipeline,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMcpComponentUsesState = defineLink({
  apiName: "mcpComponentUsesState",
  one: {
    object: objMcpComponent,
    metadata: {
      apiName: "stateDefinitions",
      displayName: "stateDefinitions",
      pluralDisplayName: "stateDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaState,
    metadata: {
      apiName: "component",
      displayName: "component",
      pluralDisplayName: "component",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelAssetReferencedBy = defineLink({
  apiName: "modelAssetReferencedBy",
  one: {
    object: objModelAsset,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildManifest,
    metadata: {
      apiName: "modelAsset",
      displayName: "modelAsset",
      pluralDisplayName: "modelAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentPipelineTracks = defineLink({
  apiName: "deploymentPipelineTracks",
  one: {
    object: objDeploymentPipeline,
    metadata: {
      apiName: "trackedComponents",
      displayName: "trackedComponents",
      pluralDisplayName: "trackedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpComponent,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildManifestValidates = defineLink({
  apiName: "buildManifestValidates",
  one: {
    object: objBuildManifest,
    metadata: {
      apiName: "validatedContracts",
      displayName: "validatedContracts",
      pluralDisplayName: "validatedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTokenContract,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDeployTokenContract = defineCreateObjectAction({
  objectType: objTokenContract,
  apiName: "deploy-token-contract",
  displayName: "Deploy Token Contract",
  description: "Initiates an on-chain deployment of a Solidity token contract via the associated deployment pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractAddress: reqStr(),
    tokenSymbol: reqStr(),
    chainId: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMcpComponent = defineCreateObjectAction({
  objectType: objMcpComponent,
  apiName: "activate-mcp-component",
  displayName: "Activate MCP Component",
  description: "Marks an MCP component as active and triggers a build verification check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentId: reqStr(),
    displayName: reqStr(),
    runtime: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileKotobaState = defineCreateObjectAction({
  objectType: objKotobaState,
  apiName: "compile-kotoba-state",
  displayName: "Compile Kotoba State",
  description: "Compiles a Kotoba S-form state definition to WASM and updates the compiledAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stateName: reqStr(),
    transitionCount: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteModelAsset = defineCreateObjectAction({
  objectType: objModelAsset,
  apiName: "promote-model-asset",
  displayName: "Promote Model Asset",
  description: "Promotes a model asset from development to available status for inference use.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelId: reqStr(),
    modelFamily: reqStr(),
    parameterCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateBuildManifest = defineCreateObjectAction({
  objectType: objBuildManifest,
  apiName: "validate-build-manifest",
  displayName: "Validate Build Manifest",
  description: "Runs validation checks on a build manifest and updates the isValid flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestId: reqStr(),
    sourceArtifact: reqStr(),
    buildTool: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerDeploymentPipeline = defineCreateObjectAction({
  objectType: objDeploymentPipeline,
  apiName: "trigger-deployment-pipeline",
  displayName: "Trigger Deployment Pipeline",
  description: "Manually triggers a deployment pipeline run and records the lastRunAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineId: reqStr(),
    targetEnvironment: reqStr(),
    triggerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
