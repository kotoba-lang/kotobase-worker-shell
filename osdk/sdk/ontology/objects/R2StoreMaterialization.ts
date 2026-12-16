import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CacaoVerification } from './CacaoVerification.js';
import type { GraphResolution } from './GraphResolution.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace R2StoreMaterialization {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'diffApplied'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'headChainId'
    | 'hydrated'
    | 'materializationId'
    | 'materializedAt'
    | 'ontologyVerificationState'
    | 'r2BucketName'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId';

  export interface Links {
    readonly authorizedMaterializations: $SingleLinkAccessor<CacaoVerification>;
    readonly targetingMaterializations: GraphResolution.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiffApplied'
     */
    readonly diffApplied: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeadChainId'
     */
    readonly headChainId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Hydrated'
     */
    readonly hydrated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterializationId'
     */
    readonly materializationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MaterializedAt'
     */
    readonly materializedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'R2BucketName'
     */
    readonly r2BucketName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationId'
     */
    readonly verificationId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<R2StoreMaterialization, R2StoreMaterialization.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof R2StoreMaterialization.Props = keyof R2StoreMaterialization.Props,
  > = $Osdk.Instance<R2StoreMaterialization, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof R2StoreMaterialization.Props = keyof R2StoreMaterialization.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface R2StoreMaterialization extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'R2StoreMaterialization';
  primaryKeyApiName: 'materializationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: R2StoreMaterialization.ObjectSet;
    props: R2StoreMaterialization.Props;
    linksType: R2StoreMaterialization.Links;
    strictProps: R2StoreMaterialization.StrictProps;
    requiredProps: 'materializationId';
    apiName: 'R2StoreMaterialization';
    description: 'Per-request in-memory materialization hydrated from and diffed back to the R2 object store (ADR-2607177500).';
    displayName: 'R2 Store Materialization';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      authorizedMaterializations: $ObjectMetadata.Link<CacaoVerification, false>;
      targetingMaterializations: $ObjectMetadata.Link<GraphResolution, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'materializationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiffApplied'
       */
      diffApplied: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeadChainId'
       */
      headChainId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Hydrated'
       */
      hydrated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterializationId'
       */
      materializationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterializedAt'
       */
      materializedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'R2BucketName'
       */
      r2BucketName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationId'
       */
      verificationId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.R2StoreMaterialization';
    status: 'ACTIVE';
    titleProperty: 'materializationId';
    type: 'object';
    visibility: undefined;
  };
}

export const R2StoreMaterialization = {
  type: 'object',
  apiName: 'R2StoreMaterialization',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'materializationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.R2StoreMaterialization',
  },
} satisfies R2StoreMaterialization & { internalDoNotUseMetadata: { rid: string } } as R2StoreMaterialization;
