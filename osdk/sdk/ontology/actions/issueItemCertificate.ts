import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueItemCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorTxHash: {
      displayName: 'AnchorTxHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificateType: {
      displayName: 'CertificateType';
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
    isAnchored: {
      displayName: 'IsAnchored';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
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
   * Issue a certificate for a completed item lifecycle (handover or ritualized).
   */
  export interface Params {
    readonly anchorTxHash: ActionParam.PrimitiveType<'string'>;

    readonly certificateType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnchored?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a certificate for a completed item lifecycle (handover or ritualized).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueItemCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueItemCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a certificate for a completed item lifecycle (handover or ritualized).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} anchorTxHash
 * @param {ActionParam.PrimitiveType<"string">} certificateType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnchored]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueItemCertificate extends ActionDefinition<issueItemCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueItemCertificate';
    description: 'Issue a certificate for a completed item lifecycle (handover or ritualized).';
    displayName: 'Issue Item Certificate';
    modifiedEntities: {
      Certificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issueItemCertificate.ParamsDefinition;
    rid: 'ri.action.issue-item-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-item-certificate';

    signatures: issueItemCertificate.Signatures;
  };
  apiName: 'issueItemCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-item-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueItemCertificate: issueItemCertificate = {
  apiName: 'issueItemCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-item-certificate',
  osdkMetadata: $osdkMetadata,
};
