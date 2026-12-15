import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAgentConsultation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chatRole: {
      displayName: 'ChatRole';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    messageContent: {
      displayName: 'MessageContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    messageTimestamp: {
      displayName: 'MessageTimestamp';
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
   * Record a consultation message related to item lifecycle decisions.
   */
  export interface Params {
    readonly chatRole: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly messageContent: ActionParam.PrimitiveType<'string'>;

    readonly messageTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a consultation message related to item lifecycle decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAgentConsultation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAgentConsultation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a consultation message related to item lifecycle decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chatRole
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} messageContent
 * @param {ActionParam.PrimitiveType<"timestamp">} messageTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAgentConsultation extends ActionDefinition<recordAgentConsultation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAgentConsultation';
    description: 'Record a consultation message related to item lifecycle decisions.';
    displayName: 'Record Agent Consultation';
    modifiedEntities: {
      AgentChatRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAgentConsultation.ParamsDefinition;
    rid: 'ri.action.record-agent-consultation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-agent-consultation';

    signatures: recordAgentConsultation.Signatures;
  };
  apiName: 'recordAgentConsultation';
  type: 'action';
  unsanitizedApiName: 'record-agent-consultation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAgentConsultation: recordAgentConsultation = {
  apiName: 'recordAgentConsultation',
  type: 'action',
  unsanitizedApiName: 'record-agent-consultation',
  osdkMetadata: $osdkMetadata,
};
