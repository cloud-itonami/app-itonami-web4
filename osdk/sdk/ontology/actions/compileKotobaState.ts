import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileKotobaState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isTerminal: {
      displayName: 'IsTerminal';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    stateName: {
      displayName: 'StateName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transitionCount: {
      displayName: 'TransitionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Compiles a Kotoba S-form state definition to WASM and updates the compiledAt timestamp.
   */
  export interface Params {
    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTerminal: ActionParam.PrimitiveType<'boolean'>;

    readonly stateName: ActionParam.PrimitiveType<'string'>;

    readonly transitionCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compiles a Kotoba S-form state definition to WASM and updates the compiledAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileKotobaState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileKotobaState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compiles a Kotoba S-form state definition to WASM and updates the compiledAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isTerminal
 * @param {ActionParam.PrimitiveType<"string">} stateName
 * @param {ActionParam.PrimitiveType<"integer">} transitionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileKotobaState extends ActionDefinition<compileKotobaState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileKotobaState';
    description: 'Compiles a Kotoba S-form state definition to WASM and updates the compiledAt timestamp.';
    displayName: 'Compile Kotoba State';
    modifiedEntities: {
      KotobaState: {
        created: true;
        modified: false;
      };
    };
    parameters: compileKotobaState.ParamsDefinition;
    rid: 'ri.action.compile-kotoba-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-kotoba-state';

    signatures: compileKotobaState.Signatures;
  };
  apiName: 'compileKotobaState';
  type: 'action';
  unsanitizedApiName: 'compile-kotoba-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileKotobaState: compileKotobaState = {
  apiName: 'compileKotobaState',
  type: 'action',
  unsanitizedApiName: 'compile-kotoba-state',
  osdkMetadata: $osdkMetadata,
};
