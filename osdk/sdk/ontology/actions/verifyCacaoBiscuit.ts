import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCacaoBiscuit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    biscuitId: {
      displayName: 'BiscuitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryTimestamp: {
      displayName: 'ExpiryTimestamp';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    policyId: {
      displayName: 'PolicyId';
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
    signatureAlgorithm: {
      displayName: 'SignatureAlgorithm';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Perform edge-level CACAO verification of a presented biscuit using WebCrypto, recording the verification result and expiry.
   */
  export interface Params {
    readonly biscuitId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signatureAlgorithm: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly verified: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform edge-level CACAO verification of a presented biscuit using WebCrypto, recording the verification result and expiry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCacaoBiscuit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCacaoBiscuit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Perform edge-level CACAO verification of a presented biscuit using WebCrypto, recording the verification result and expiry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} biscuitId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} signatureAlgorithm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} verified
 */
export interface verifyCacaoBiscuit extends ActionDefinition<verifyCacaoBiscuit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCacaoBiscuit';
    description: 'Perform edge-level CACAO verification of a presented biscuit using WebCrypto, recording the verification result and expiry.';
    displayName: 'Verify CACAO Biscuit';
    modifiedEntities: {
      CacaoVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCacaoBiscuit.ParamsDefinition;
    rid: 'ri.action.verify-cacao-biscuit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-cacao-biscuit';

    signatures: verifyCacaoBiscuit.Signatures;
  };
  apiName: 'verifyCacaoBiscuit';
  type: 'action';
  unsanitizedApiName: 'verify-cacao-biscuit';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCacaoBiscuit: verifyCacaoBiscuit = {
  apiName: 'verifyCacaoBiscuit',
  type: 'action',
  unsanitizedApiName: 'verify-cacao-biscuit',
  osdkMetadata: $osdkMetadata,
};
