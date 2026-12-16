import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GraphResolution } from './GraphResolution.js';
import type { WorkerShellEntry } from './WorkerShellEntry.js';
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

export namespace QuerySurface {
  export type PropertyKeys =
    | 'active'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'dialectName'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'pathSurface'
    | 'registeredAt'
    | 'repositoryAnchorId'
    | 'resolutionId'
    | 'surfaceId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fedSurfaces: $SingleLinkAccessor<GraphResolution>;
    readonly routedSurfaces: $SingleLinkAccessor<WorkerShellEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Active'
     */
    readonly active: $PropType['boolean'] | undefined;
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
     *   display name: 'DialectName'
     */
    readonly dialectName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PathSurface'
     */
    readonly pathSurface: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolutionId'
     */
    readonly resolutionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurfaceId'
     */
    readonly surfaceId: $PropType['string'];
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<QuerySurface, QuerySurface.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuerySurface.Props = keyof QuerySurface.Props,
  > = $Osdk.Instance<QuerySurface, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuerySurface.Props = keyof QuerySurface.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QuerySurface extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QuerySurface';
  primaryKeyApiName: 'surfaceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QuerySurface.ObjectSet;
    props: QuerySurface.Props;
    linksType: QuerySurface.Links;
    strictProps: QuerySurface.StrictProps;
    requiredProps: 'surfaceId';
    apiName: 'QuerySurface';
    description: 'A registered query-dialect surface (SPARQL 1.1, openCypher, Gremlin, or GraphQL) composed onto the Worker shell.';
    displayName: 'Query Surface';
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
      fedSurfaces: $ObjectMetadata.Link<GraphResolution, false>;
      routedSurfaces: $ObjectMetadata.Link<WorkerShellEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'surfaceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Active'
       */
      active: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'DialectName'
       */
      dialectName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathSurface'
       */
      pathSurface: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolutionId'
       */
      resolutionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceId'
       */
      surfaceId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    };
    rid: 'ri.QuerySurface';
    status: 'ACTIVE';
    titleProperty: 'surfaceId';
    type: 'object';
    visibility: undefined;
  };
}

export const QuerySurface = {
  type: 'object',
  apiName: 'QuerySurface',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'surfaceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QuerySurface',
  },
} satisfies QuerySurface & { internalDoNotUseMetadata: { rid: string } } as QuerySurface;
