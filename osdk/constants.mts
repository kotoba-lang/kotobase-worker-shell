export const REPO_FULL_NAME = "kotoba-lang/kotobase-worker-shell" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-kotobase-worker-shell-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.kotobaseworkershell" as const;
export const ONTOLOGY_API_NAME = "kotobaLangKotobaseWorkerShell" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotobase Worker Shell Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the shared Cloudflare Worker shell machinery that governs request policy, CACAO verification, R2-backed store materialization, graph resolution, and query-dialect surfaces across kotobase" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaseWorkerShellToRepositoryAnchor",
    "fromObject": "RequestPolicy",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaseWorkerShellToCanonicalParent",
    "fromObject": "RequestPolicy",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotobase-worker-shell-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RequestPolicy": "policyId",
  "CacaoVerification": "verificationId",
  "R2StoreMaterialization": "materializationId",
  "GraphResolution": "resolutionId",
  "QuerySurface": "surfaceId",
  "WorkerShellEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "authorize-request-policy": {
    "objectType": "RequestPolicy",
    "primaryKey": "policyId"
  },
  "verify-cacao-biscuit": {
    "objectType": "CacaoVerification",
    "primaryKey": "verificationId"
  },
  "hydrate-r2-materialization": {
    "objectType": "R2StoreMaterialization",
    "primaryKey": "materializationId"
  },
  "resolve-graph-chain": {
    "objectType": "GraphResolution",
    "primaryKey": "resolutionId"
  },
  "register-query-surface": {
    "objectType": "QuerySurface",
    "primaryKey": "surfaceId"
  },
  "invoke-worker-shell": {
    "objectType": "WorkerShellEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
