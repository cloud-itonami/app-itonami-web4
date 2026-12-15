import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateBuildManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTool: {
      displayName: 'BuildTool';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceArtifact: {
      displayName: 'SourceArtifact';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs validation checks on a build manifest and updates the isValid flag.
   */
  export interface Params {
    readonly buildTool: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly sourceArtifact: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs validation checks on a build manifest and updates the isValid flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateBuildManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateBuildManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs validation checks on a build manifest and updates the isValid flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildTool
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"string">} sourceArtifact
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateBuildManifest extends ActionDefinition<validateBuildManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateBuildManifest';
    description: 'Runs validation checks on a build manifest and updates the isValid flag.';
    displayName: 'Validate Build Manifest';
    modifiedEntities: {
      BuildManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: validateBuildManifest.ParamsDefinition;
    rid: 'ri.action.validate-build-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-build-manifest';

    signatures: validateBuildManifest.Signatures;
  };
  apiName: 'validateBuildManifest';
  type: 'action';
  unsanitizedApiName: 'validate-build-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateBuildManifest: validateBuildManifest = {
  apiName: 'validateBuildManifest',
  type: 'action',
  unsanitizedApiName: 'validate-build-manifest',
  osdkMetadata: $osdkMetadata,
};
