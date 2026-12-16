<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-otakiage — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-otakiage-v1`
- **Display Name**: Otakiage Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiOtakiageToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiOtakiageToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `OfferingItem` (PK: `entityId`) — A physical item registered for the otakiage lifecycle, tracked through a state machine from registration through reuse or ritualization.
- `ReuseRequest` (PK: `entityId`) — A request to reuse an offering item, including handover tracking and expiration.
- `RitualRequest` (PK: `entityId`) — A request to perform a ritual (供養) on an offering item, tracking the ritualization process.
- `Certificate` (PK: `entityId`) — An issued certificate documenting the completion of an otakiage process for an item.
- `MatsuriSchedule` (PK: `entityId`) — A scheduled matsuri (festival) event associated with the completion of ritualized items.
- `AgentChatRecord` (PK: `entityId`) — A record of a consultation session with the domain agent, capturing guidance on otakiage processes.
