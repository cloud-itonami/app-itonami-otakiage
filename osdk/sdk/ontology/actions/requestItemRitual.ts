import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestItemRitual {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRitualCompleted: {
      displayName: 'IsRitualCompleted';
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
    ritualTimestamp: {
      displayName: 'RitualTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ritualType: {
      displayName: 'RitualType';
      multiplicity: false;
      nullable: true;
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
   * Create a ritual request for an offering item, transitioning the item to ritual_pending state.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRitualCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requesterName: ActionParam.PrimitiveType<'string'>;

    readonly requestTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly ritualTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly ritualType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a ritual request for an offering item, transitioning the item to ritual_pending state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestItemRitual.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestItemRitual.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a ritual request for an offering item, transitioning the item to ritual_pending state.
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
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRitualCompleted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} requesterName
 * @param {ActionParam.PrimitiveType<"timestamp">} requestTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} ritualTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [ritualType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestItemRitual extends ActionDefinition<requestItemRitual.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestItemRitual';
    description: 'Create a ritual request for an offering item, transitioning the item to ritual_pending state.';
    displayName: 'Request Item Ritual';
    modifiedEntities: {
      RitualRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: requestItemRitual.ParamsDefinition;
    rid: 'ri.action.request-item-ritual';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-item-ritual';

    signatures: requestItemRitual.Signatures;
  };
  apiName: 'requestItemRitual';
  type: 'action';
  unsanitizedApiName: 'request-item-ritual';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestItemRitual: requestItemRitual = {
  apiName: 'requestItemRitual',
  type: 'action',
  unsanitizedApiName: 'request-item-ritual',
  osdkMetadata: $osdkMetadata,
};
