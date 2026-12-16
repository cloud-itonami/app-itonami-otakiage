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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    expirationTimestamp: {
      displayName: 'ExpirationTimestamp';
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
    handoverTimestamp: {
      displayName: 'HandoverTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isExpired: {
      displayName: 'IsExpired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isHandoverCompleted: {
      displayName: 'IsHandoverCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Create a reuse request for an offering item, transitioning the item to reuse_open state.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expirationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoverTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isExpired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isHandoverCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requesterName: ActionParam.PrimitiveType<'string'>;

    readonly requestTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a reuse request for an offering item, transitioning the item to reuse_open state.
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
 * Create a reuse request for an offering item, transitioning the item to reuse_open state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expirationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} handoverTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isExpired]
 * @param {ActionParam.PrimitiveType<"boolean">} [isHandoverCompleted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} requesterName
 * @param {ActionParam.PrimitiveType<"timestamp">} requestTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestItemReuse extends ActionDefinition<requestItemReuse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestItemReuse';
    description: 'Create a reuse request for an offering item, transitioning the item to reuse_open state.';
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
