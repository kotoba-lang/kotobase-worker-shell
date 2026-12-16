import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace hydrateR2Materialization {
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
    diffApplied: {
      displayName: 'DiffApplied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    headChainId: {
      displayName: 'HeadChainId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hydrated: {
      displayName: 'Hydrated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    materializationId: {
      displayName: 'MaterializationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materializedAt: {
      displayName: 'MaterializedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    r2BucketName: {
      displayName: 'R2BucketName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Hydrate a per-request in-memory materialization from the R2 object store and prepare for diff-back on completion.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diffApplied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headChainId: ActionParam.PrimitiveType<'string'>;

    readonly hydrated: ActionParam.PrimitiveType<'boolean'>;

    readonly materializationId: ActionParam.PrimitiveType<'string'>;

    readonly materializedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly r2BucketName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Hydrate a per-request in-memory materialization from the R2 object store and prepare for diff-back on completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: hydrateR2Materialization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<hydrateR2Materialization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Hydrate a per-request in-memory materialization from the R2 object store and prepare for diff-back on completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [diffApplied]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} headChainId
 * @param {ActionParam.PrimitiveType<"boolean">} hydrated
 * @param {ActionParam.PrimitiveType<"string">} materializationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [materializedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} r2BucketName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationId]
 */
export interface hydrateR2Materialization extends ActionDefinition<hydrateR2Materialization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'hydrateR2Materialization';
    description: 'Hydrate a per-request in-memory materialization from the R2 object store and prepare for diff-back on completion.';
    displayName: 'Hydrate R2 Materialization';
    modifiedEntities: {
      R2StoreMaterialization: {
        created: true;
        modified: false;
      };
    };
    parameters: hydrateR2Materialization.ParamsDefinition;
    rid: 'ri.action.hydrate-r2-materialization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'hydrate-r2-materialization';

    signatures: hydrateR2Materialization.Signatures;
  };
  apiName: 'hydrateR2Materialization';
  type: 'action';
  unsanitizedApiName: 'hydrate-r2-materialization';
  osdkMetadata: typeof $osdkMetadata;
}

export const hydrateR2Materialization: hydrateR2Materialization = {
  apiName: 'hydrateR2Materialization',
  type: 'action',
  unsanitizedApiName: 'hydrate-r2-materialization',
  osdkMetadata: $osdkMetadata,
};
