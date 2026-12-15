import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestItemReuse {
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requesterName: {
      displayName: 'RequesterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestTimestamp: {
      displayName: 'RequestTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Create a reuse request for an item currently in reuse_open state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled: ActionParam.PrimitiveType<'boolean'>;

    readonly requesterName: ActionParam.PrimitiveType<'string'>;

    readonly requestTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a reuse request for an item currently in reuse_open state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestItemReuse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestItemReuse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a reuse request for an item currently in reuse_open state.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isFulfilled
 * @param {ActionParam.PrimitiveType<"string">} requesterName
 * @param {ActionParam.PrimitiveType<"timestamp">} requestTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestItemReuse extends ActionDefinition<requestItemReuse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestItemReuse';
    description: 'Create a reuse request for an item currently in reuse_open state.';
    displayName: 'Request Item Reuse';
    modifiedEntities: {
      ReuseRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: requestItemReuse.ParamsDefinition;
    rid: 'ri.action.request-item-reuse';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-item-reuse';

    signatures: requestItemReuse.Signatures;
  };
  apiName: 'requestItemReuse';
  type: 'action';
  unsanitizedApiName: 'request-item-reuse';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestItemReuse: requestItemReuse = {
  apiName: 'requestItemReuse',
  type: 'action',
  unsanitizedApiName: 'request-item-reuse',
  osdkMetadata: $osdkMetadata,
};
