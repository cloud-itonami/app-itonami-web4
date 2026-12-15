import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerDeploymentPipeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pipelineId: {
      displayName: 'PipelineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetEnvironment: {
      displayName: 'TargetEnvironment';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerType: {
      displayName: 'TriggerType';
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
   * Manually triggers a deployment pipeline run and records the lastRunAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pipelineId: ActionParam.PrimitiveType<'string'>;

    readonly targetEnvironment: ActionParam.PrimitiveType<'string'>;

    readonly triggerType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Manually triggers a deployment pipeline run and records the lastRunAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerDeploymentPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerDeploymentPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Manually triggers a deployment pipeline run and records the lastRunAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} pipelineId
 * @param {ActionParam.PrimitiveType<"string">} targetEnvironment
 * @param {ActionParam.PrimitiveType<"string">} triggerType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerDeploymentPipeline extends ActionDefinition<triggerDeploymentPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerDeploymentPipeline';
    description: 'Manually triggers a deployment pipeline run and records the lastRunAt timestamp.';
    displayName: 'Trigger Deployment Pipeline';
    modifiedEntities: {
      DeploymentPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerDeploymentPipeline.ParamsDefinition;
    rid: 'ri.action.trigger-deployment-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-deployment-pipeline';

    signatures: triggerDeploymentPipeline.Signatures;
  };
  apiName: 'triggerDeploymentPipeline';
  type: 'action';
  unsanitizedApiName: 'trigger-deployment-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerDeploymentPipeline: triggerDeploymentPipeline = {
  apiName: 'triggerDeploymentPipeline',
  type: 'action',
  unsanitizedApiName: 'trigger-deployment-pipeline',
  osdkMetadata: $osdkMetadata,
};
