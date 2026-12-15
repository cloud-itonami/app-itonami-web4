import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployTokenContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chainId: {
      displayName: 'ChainId';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    contractAddress: {
      displayName: 'ContractAddress';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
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
    isMinter: {
      displayName: 'IsMinter';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    tokenSymbol: {
      displayName: 'TokenSymbol';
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
   * Initiates an on-chain deployment of a Solidity token contract via the associated deployment pipeline.
   */
  export interface Params {
    readonly chainId: ActionParam.PrimitiveType<'integer'>;

    readonly contractAddress: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMinter?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly tokenSymbol: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates an on-chain deployment of a Solidity token contract via the associated deployment pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployTokenContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployTokenContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates an on-chain deployment of a Solidity token contract via the associated deployment pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} chainId
 * @param {ActionParam.PrimitiveType<"string">} contractAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMinter]
 * @param {ActionParam.PrimitiveType<"string">} tokenSymbol
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployTokenContract extends ActionDefinition<deployTokenContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployTokenContract';
    description: 'Initiates an on-chain deployment of a Solidity token contract via the associated deployment pipeline.';
    displayName: 'Deploy Token Contract';
    modifiedEntities: {
      TokenContract: {
        created: true;
        modified: false;
      };
    };
    parameters: deployTokenContract.ParamsDefinition;
    rid: 'ri.action.deploy-token-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-token-contract';

    signatures: deployTokenContract.Signatures;
  };
  apiName: 'deployTokenContract';
  type: 'action';
  unsanitizedApiName: 'deploy-token-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployTokenContract: deployTokenContract = {
  apiName: 'deployTokenContract',
  type: 'action',
  unsanitizedApiName: 'deploy-token-contract',
  osdkMetadata: $osdkMetadata,
};
