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

export const objBuildManifest = defineObject({
  apiName: "BuildManifest",
  displayName: "Build Manifest",
  pluralDisplayName: "Build Manifests",
  description: "Declarative manifest describing a Web4 MCP component build target, its dependencies, and compilation constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestDigest: str(),
    targetPlatform: str(),
    buildTimestamp: ts(),
    validationPassed: bool(),
    dependencyCount: int(),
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

export const objKotobaState = defineObject({
  apiName: "KotobaState",
  displayName: "Kotoba State",
  pluralDisplayName: "Kotoba States",
  description: "Compiled Kotoba S-form state machine definition used by the Web4 WASM runtime for UI and desktop state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateDigest: str(),
    stateCount: int(),
    transitionCount: int(),
    compiledAt: ts(),
    wasmReady: bool(),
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

export const objMcpComponent = defineObject({
  apiName: "McpComponent",
  displayName: "MCP Component",
  pluralDisplayName: "MCP Components",
  description: "A Model Context Protocol component registered in the Web4 registry, exposing tool and resource capabilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    toolCount: int(),
    resourceCount: int(),
    activatedAt: ts(),
    isActive: bool(),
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

export const objTokenContract = defineObject({
  apiName: "TokenContract",
  displayName: "Token Contract",
  pluralDisplayName: "Token Contracts",
  description: "Ethereum Solidity smart contract artifact for USDC test token minting and Safe deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractAddress: str(),
    chainId: int(),
    deployedAt: ts(),
    minterEnabled: bool(),
    safeThreshold: dbl(),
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

export const objModelAsset = defineObject({
  apiName: "ModelAsset",
  displayName: "Model Asset",
  pluralDisplayName: "Model Assets",
  description: "AI model artifact (e.g., Wan2.2 TI2V-5B) tracked through the promotion pipeline from staging to production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelFamily: str(),
    parameterCount: int(),
    promotedAt: ts(),
    isPromoted: bool(),
    storageSizeGb: dbl(),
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

export const objDeploymentPipeline = defineObject({
  apiName: "DeploymentPipeline",
  displayName: "Deployment Pipeline",
  pluralDisplayName: "Deployment Pipelines",
  description: "Orchestrated deployment pipeline instance tracking the lifecycle of a Web4 component release.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStatus: str(),
    triggeredBy: str(),
    startedAt: ts(),
    completedAt: ts(),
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

export const linkBuildManifestForComponent = defineLink({
  apiName: "buildManifestForComponent",
  one: {
    object: objBuildManifest,
    metadata: {
      apiName: "componentRecords",
      displayName: "componentRecords",
      pluralDisplayName: "componentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpComponent,
    metadata: {
      apiName: "manifestRecord",
      displayName: "manifestRecord",
      pluralDisplayName: "manifestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaStateForComponent = defineLink({
  apiName: "kotobaStateForComponent",
  one: {
    object: objKotobaState,
    metadata: {
      apiName: "componentRecords",
      displayName: "componentRecords",
      pluralDisplayName: "componentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpComponent,
    metadata: {
      apiName: "stateRecord",
      displayName: "stateRecord",
      pluralDisplayName: "stateRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineDeploysToken = defineLink({
  apiName: "pipelineDeploysToken",
  one: {
    object: objDeploymentPipeline,
    metadata: {
      apiName: "tokenRecords",
      displayName: "tokenRecords",
      pluralDisplayName: "tokenRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTokenContract,
    metadata: {
      apiName: "pipelineRecord",
      displayName: "pipelineRecord",
      pluralDisplayName: "pipelineRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelinePromotesModel = defineLink({
  apiName: "pipelinePromotesModel",
  one: {
    object: objDeploymentPipeline,
    metadata: {
      apiName: "modelRecords",
      displayName: "modelRecords",
      pluralDisplayName: "modelRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelAsset,
    metadata: {
      apiName: "pipelineRecord",
      displayName: "pipelineRecord",
      pluralDisplayName: "pipelineRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestTriggersPipeline = defineLink({
  apiName: "manifestTriggersPipeline",
  one: {
    object: objBuildManifest,
    metadata: {
      apiName: "pipelineRecords",
      displayName: "pipelineRecords",
      pluralDisplayName: "pipelineRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentPipeline,
    metadata: {
      apiName: "manifestRecord",
      displayName: "manifestRecord",
      pluralDisplayName: "manifestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "web4OtonamiPipelineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "web4OtonamiPipelineGovernedRecords",
      displayName: "web4OtonamiPipelineGovernedRecords",
      pluralDisplayName: "web4OtonamiPipelineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildManifest,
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
  apiName: "web4OtonamiPipelineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "web4OtonamiPipelineDomainItems",
      displayName: "web4OtonamiPipelineDomainItems",
      pluralDisplayName: "web4OtonamiPipelineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildManifest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateMcpComponent = defineCreateObjectAction({
  objectType: objMcpComponent,
  apiName: "activate-mcp-component",
  displayName: "Activate MCP Component",
  description: "Activates a registered MCP component, making its tools and resources available to the Web4 runtime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    toolCount: reqInt(),
    resourceCount: reqInt(),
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
  description: "Compiles a .kotoba S-form source into WASM binary and updates the state digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stateDigest: reqStr(),
    stateCount: reqInt(),
    transitionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployTokenContract = defineCreateObjectAction({
  objectType: objTokenContract,
  apiName: "deploy-token-contract",
  displayName: "Deploy Token Contract",
  description: "Initiates on-chain deployment of the Solidity token contract via Foundry scripts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractAddress: reqStr(),
    chainId: reqInt(),
    deployedAt: reqTs(),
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
  description: "Promotes a model asset from staging to production, updating promotion status and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelFamily: reqStr(),
    parameterCount: reqInt(),
    promotedAt: reqTs(),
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
  description: "Creates and starts a new deployment pipeline run for a Web4 component release.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineStatus: reqStr(),
    triggeredBy: reqStr(),
    startedAt: reqTs(),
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
  description: "Runs structural and dependency validation against the build manifest and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDigest: reqStr(),
    targetPlatform: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
