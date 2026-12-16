<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/kotobase-worker-shell — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-kotobase-worker-shell-v1`
- **Display Name**: Kotobase Worker Shell Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaseWorkerShellToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaseWorkerShellToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RequestPolicy` (PK: `policyId`) — Pure request policy governing write authorization, effective surface resolution, and header normalization for a kotobase protocol Worker request.
- `CacaoVerification` (PK: `verificationId`) — Edge-level CACAO (Capability-based Authorization) verification record using WebCrypto for a kotobase Worker request.
- `R2StoreMaterialization` (PK: `materializationId`) — Per-request in-memory materialization hydrated from and diffed back to the R2 object store (ADR-2607177500).
- `GraphResolution` (PK: `resolutionId`) — Pure graph resolution determining which R2 head/chain a request targets (ADR-2607178000).
- `QuerySurface` (PK: `surfaceId`) — A registered query-dialect surface (SPARQL 1.1, openCypher, Gremlin, or GraphQL) composed onto the Worker shell.
- `WorkerShellEntry` (PK: `entryId`) — The Cloudflare Worker fetch entry point handling request/ring bridging for a kotobase protocol Worker.
