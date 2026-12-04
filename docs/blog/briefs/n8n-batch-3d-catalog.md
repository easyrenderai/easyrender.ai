# n8n-batch-3d-catalog

## Intent and goals

- Proposed publication: 2026-12-09, subject to editorial approval, creatives and a successful production release. This is not a scheduled live post.
- English: `n8n batch 3d product catalog`. Spanish: `automatizar catalogo 3d n8n`. SV/KD: **ND, not measured for these exact queries**. Selected for product fit and publicly observable workflow intent, not a claimed keyword volume.
- Goal: Process product rows with stable identifiers, bounded work and recovery after interruptions.
- Measure: completed reviewed outputs per source SKU, manual interventions, duplicate jobs and credits per accepted deliverable. No claimed uplift or execution time.

## Methods

- Workflow: Catalog row → validate and lock SKU/version → resume or preview → approve → build → deliver → reconcile.
- Use the current public OpenAPI contract and save IDs before polling. Prefer HTTP Request to avoid assuming community-node marketplace approval.
- Input: one HTTPS JPEG/PNG/WebP or authenticated file upload, maximum 4 MiB. Source version and stable idempotency key are separate from generated job IDs.
- Compare per-SKU reviewed processing with catalog submission only where approval/privacy differs.
- Read quote and balance, bind approval to the job and ceiling, then call the paid action. Bounded GET polling never becomes a blind paid retry.

## Errors

At least six topic-specific symptom/cause/fix rows in the draft: duplicate submission, invalid source image, missing approval, private URL used as public media, polling deadline, incomplete result, plus relevant batch/MCP issues.

## First-hand data

- Read-only production `GET /api/openapi.json`, 17 November 2026: version 1.0.0, 24 paths. Checked schemas and required scopes for renders, product views and catalog.
- Read-only production MCP `tools/list`, same date: 16 tools including create_render, get_render, render_3d, get_credits, create_product_views and build_from_product_views. No tool execution, paid generation or customer data used.
- `docs/api.md`, route handlers and `integrations/n8n/README.md`: preview/build separation, 4 MiB inputs, create idempotency, ready + hasModel, private downloads. Native community node source does not start paid builds; marketplace availability is not asserted.
- No authenticated end-to-end n8n run has been performed. Examples are configuration recipes, not results from a completed store workflow.

## Sources

Reviewed 17 November 2026. Facts are paraphrased; links are authoritative references, not endorsements.

- https://easyrender.ai/api/openapi.json — deployed paths, schemas and scopes.
- https://github.com/easyrenderai/easyrender.ai/blob/main/docs/api.md — lifecycle, key ceilings, idempotency and private downloads.
- https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/ — credential, response and file configuration.
- https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/ — timed wait and authenticated resumption.
- https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/ — loop output and batch size.
- https://docs.n8n.io/integrations/builtin/handle-rate-limits.md — 429 and pacing; Retry-After is not automatically honored.
- https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/ — credentials and selected tools.
- https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools.md — tool approval and denial.
- https://modelcontextprotocol.io/specification/2025-06-18/basic/transports — Streamable HTTP and legacy transport distinction.
- https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media — upload, process and attach media as separate steps.
- https://www.khronos.org/gltf/ — glTF/GLB is a model delivery format.

## SERP gaps

Focused search review, not an exhaustive top-ten ranking audit or authenticated volume study. Relevant primary marketplace examples reviewed:

- https://n8n.io/workflows/11695-generate-product-descriptions-from-images-and-publish-to-shopify-using-ai/ — image-to-copy/listing recipe.
- https://n8n.io/workflows/12452-generate-3d-models-from-images-using-hunyuan3d-v2-and-google-sheets/ — image row, 3D submission, polling and result cell.
- https://n8n.io/workflows/3894-convert-images-to-3d-models-with-fal-ai-trellis-and-store-in-google-drive/ — image-to-3D with storage.

Our distinct coverage: Blank output is not a queue; track ambiguous operations separately; approval budget spans concurrent jobs; batch API sharing is explicit.

## Creatives

1. Hero path reserved: `/blog/illustrations/n8n-batch-3d-catalog/hero.webp`, 1280×720 or larger. Higgsfield generation intentionally pending the user's login. Prompt: A tidy grid of small product cards feeds a narrow single-file queue into an archive containing image cards and wireframe models. No words or logos. Dark editorial technical style, generous negative space, one restrained material accent, readable at small size. An illustration, never a screenshot or a claimed product result.
2. Original EN/ES flow diagram in `docs/blog/drafts/assets/n8n-batch-3d-catalog-{locale}.svg`, clearly captioned as an architecture diagram. Register it only when promoting the draft to live content.
3. Unique real screenshot planned: the relevant n8n node settings and response, with credentials and customer information absent. Do not fabricate it.
4. Decision/configuration table, output schema table, six-row troubleshooting table and measurable acceptance checks; each specific to this post.

## Outline and FAQ

The complete EN and ES drafts are stored in `docs/blog/drafts/`, outside the live loader because required media is pending. Sections follow the flow above; FAQ separates cost, authentication and completion questions.

## Depth gate

Verdict: **BACK TO STAGE 2** (publication gate not passed).
Date and reviewer: 2026-11-17; independent Codex editorial reviewer `/root/editorial_review`, which did not author the drafts. Role separation follows the pipeline; this is not a Claude session or a human/native sign-off.

**Text readiness:** Textually ready as an operations architecture guide, subject to the publication gates below.

| #   | Criterion         | Assessment                                                                                                                                                                                                                                                                           |
| --- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Methods           | ✓ Per-SKU and catalog routes have distinct review/sharing boundaries; IDs, recovery, concurrency reservations and file delivery are concrete. The draft does not claim to supply an importable n8n template.                                                                         |
| 2   | Goals             | ✓ Observable outcomes and acceptance checks are named; no conversion or speed claim is invented.                                                                                                                                                                                     |
| 3   | Errors            | ✓ Seven specific symptom/cause/recovery rows; uncertain paid outcomes are separated from safe GET retries.                                                                                                                                                                           |
| 4   | Own point of view | ✓ Uses current repository/API constraints and applies them to concrete workflow decisions. Does not present fixtures, discovery or schema reads as an executed store workflow.                                                                                                       |
| 5   | Sourced data      | ✓ Technical claims checked against `docs/api.md`, route/core code and the saved production OpenAPI/MCP snapshots. Independently opened HTTP Request, human-review and Shopify media docs and confirmed response shape, approval/denial and upload/readiness/attachment respectively. |
| 6   | No padding        | ✓ Answer first, workflow-specific tables and short practical sections; minor editorial note below where relevant.                                                                                                                                                                    |
| 7   | Originality       | ✗ The brief explicitly reports a focused template review, not the required top-five SERP audit for this exact query. Distinct coverage exists (approval-bound spending plus job/file recovery), but a complete ranking-based comparison is not evidenced.                            |
| 8   | Comparisons       | ✓ Route choices state a use case and boundary; there is no unsupported winner or competitor result claim.                                                                                                                                                                            |
| 9   | Tone              | ✓ Direct developer-facing prose. Title ≤60, description ≤155, introduction 40–60 words, four FAQ answers of 40–60 words; no prose paragraph over 60 words in this review. Current user preference authorizes selective bold.                                                         |
| 10  | Claims            | ✓ No dimensional-accuracy, sales uplift or free downloadable-model claim. Paid steps and deliberate publication are explicit.                                                                                                                                                        |
| 11  | Creatives         | ✗ “ILLUSTRATION PENDING” and “IMAGE PENDING” are placeholders. No approved Higgsfield hero or unique real screenshot is present. Do not treat tables alone as the required real media.                                                                                               |
| 12  | Own output        | ✓ No quality defect of an easyrender model/export is asserted. Interface availability and authentication are described accurately so readers do not follow nonexistent routes.                                                                                                       |

### Items to fix before publication

- No correctness fix required. A worked row transition example would improve implementation speed, but is not a blocker for this architecture-focused draft.
- Complete the focused exact-query SERP comparison or have the editorial owner explicitly accept the limited research scope. Keyword SV/KD remain ND, not zero.
- Produce the hero after the user resumes Higgsfield access; capture real explanatory screenshots without secrets/customer data, register assets and run the live content checks.
- Walk one authenticated n8n flow for each materially different path before presenting it as tested. No paid run was executed in this review; do not add a measured outcome without evidence.
- Obtain the relevant language review and Jorge/Ale's publication approval. Draft dates are proposed slots, not active scheduled posts.

### Technical checks made by this reviewer

- Read-only review of the four English drafts, matching briefs, API contract, product-view creation/reuse, build request parsing and catalog submission code.
- Confirmed production schema snapshots contain the documented endpoints/tool inputs; no secrets or authenticated customer responses were used.
- Confirmed titles/descriptions, first-paragraph and FAQ word counts, and paragraph lengths with a local read-only script.
- No runtime code edited, no generation or purchase triggered, no GitHub comment or publication performed.


## Review (es-ES native language reviewer, 2026-12-02)

File: `apps/web/content/blog/es/automatizar-catalogo-3d-n8n.md`, plus the `es` block of `diagrams/n8n-batch-3d-catalog.tsx`. Rubric `07-native-review.md` + QA list of `06-translation.md`.

- API facts checked against `docs/api.md` and `packages/core`: 4 MiB image limit, 409 `idempotency_conflict`, scopes `write`/`spend`/`share` for catalog submission, up to 100 items, key `creditLimit` as a lifetime ceiling with refunds to the wallet, daily preview allowance that grows with a paid balance (`renders-draft.ts`). All match.
- Sources spot-checked: n8n rate-limit guide (HTTP Request does not honour `Retry-After`; Retry On Fail max 5 tries, 5 s apart). Supported.
- Changed: the English «build / builds» in prose replaced by «generar / generación» (the product's own verb, «Generar 3D»); the reviewer sentence that read as two comparisons made unambiguous (preview = angle sheet); queue states without accents in identifiers (`en_revision`, `en_previsualizacion`); «## FAQ» to «## Preguntas frecuentes» like the other Spanish guides; `share` in code format.
- `bunx vitest run lib/blog lib/seo`: 2976 passed.

Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

File: `apps/web/content/blog/en/n8n-batch-3d-catalog.md`. Rubric `03-depth-gate.md`.

1 Methods ✓ claim, resume, create, review, build and deliver as steps with endpoints, headers and node settings.
2 Goals ✓ four numbers per batch from the row table, and a three-row test before the first batch.
3 Errors ✓ eight rows.
4 Own point of view ✓ API contract from `docs/api.md` and `packages/core`, real source photo and angle sheet.
5 Sourced data ✓ opened n8n concurrency control (`N8N_CONCURRENCY_PRODUCTION_LIMIT`, manual runs excluded), Data tables (200 MiB per instance) and rate-limit guide (no `Retry-After`, five tries, 5 s). All supported.
6 No padding ✓
7 Originality ✓ top results are templates (Hunyuan3D sheets, Zvid videos); none covers idempotency keys, claim-before-call, credit reservation for unknown builds or `productSet` replacing the media list.
8 Comparisons ✓ route table with a verdict per case.
9 Tone ✓
10 Claims ✓
11 Creatives ✓
12 Own output ✓

Fixed (repo facts):
- «each render returns `pending_credits`» is MCP only; the REST render returns `renderCredits` and `credits`, and the pending debit is their difference (`docs/api.md`, Quotes and spending). Rewritten.
- «429 `preview_limit` until the next day»: the allowance is a rolling 24 hours (`packages/core/src/renders-draft.ts`). Rewritten.
  The ES file likely carries both sentences too; it should get the same two corrections.

Verdict: PASS
