import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitOfferingItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentState: {
      displayName: 'CurrentState';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isDisposed: {
      displayName: 'IsDisposed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemName: {
      displayName: 'ItemName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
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
   * Register a new item into the state machine, transitioning it to registered state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentState?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDisposed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly itemName: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new item into the state machine, transitioning it to registered state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitOfferingItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitOfferingItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new item into the state machine, transitioning it to registered state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentState]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDisposed]
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"string">} itemName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitOfferingItem extends ActionDefinition<submitOfferingItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitOfferingItem';
    description: 'Register a new item into the state machine, transitioning it to registered state.';
    displayName: 'Submit Offering Item';
    modifiedEntities: {
      OfferingItem: {
        created: true;
        modified: false;
      };
    };
    parameters: submitOfferingItem.ParamsDefinition;
    rid: 'ri.action.submit-offering-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-offering-item';

    signatures: submitOfferingItem.Signatures;
  };
  apiName: 'submitOfferingItem';
  type: 'action';
  unsanitizedApiName: 'submit-offering-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitOfferingItem: submitOfferingItem = {
  apiName: 'submitOfferingItem',
  type: 'action',
  unsanitizedApiName: 'submit-offering-item',
  osdkMetadata: $osdkMetadata,
};
