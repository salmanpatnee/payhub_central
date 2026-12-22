# 0014. Central owned brands

**Date**: 2026-12-21
**Status**: Accepted

## Summary

Brands (name, logo, colors, website) move out of every PayHub and into PayHub Central. Staff manage one shared list in Central. When a brand changes, Central pings each PayHub, and that PayHub pulls the list at once (an hourly pull is the safety net). Each PayHub keeps its own saved copy, so client payment pages keep working even when Central is down. Archiving replaces deleting, so old payments never lose their brand.

## Requirements

**User stories**:
- As a staff member, I want one place to add, edit and archive brands so that every deployment shows the same brand name, logo and colors.
- As a staff member, I want to see a preview of the client payment page while I fill the brand form so that I know how the colors and logo will look.
- As a PayHub deployment, I want to fetch the full brand list from Central with my existing token so that I can keep a local copy.
- As a staff member, I want the brands that already exist in each PayHub copied into Central once so that nothing has to be typed again.

**Acceptance criteria** (the contract, each one IDed and independently checkable):
- **AC-1**: A signed in user opens Brands from the sidebar and sees every brand, active and archived, 15 per page, sorted by name, with logo, name, website, colors and an Active or Archived badge. A search box filters by name.
- **AC-2**: A user adds a brand with a name, website URL (optional), logo (optional), primary color (required) and secondary color (optional). The slug is made from the name, is unique across active and archived brands, and is never changed afterwards. Bad input is refused with a message on the field.
- **AC-3**: A user edits name, website URL, logo and colors. The slug does not change. A new logo replaces the old file and the old file is deleted.
- **AC-4**: A user archives and restores a brand. There is no delete button, route or code path. An archived brand stays in the list marked Archived and is still returned to deployments.
- **AC-5**: The add and edit forms open a payment page preview, the same one PayHub shows, built from the unsaved name, colors and chosen logo.
- **AC-6**: `GET /api/payhub/v1/brands` with a valid deployment token returns 200 with `contract_version` `v1` and every brand, archived ones included, with the fields in the contract below. A paused deployment is accepted. An empty list is a valid 200.
- **AC-7**: A missing or wrong token, or the token of a removed deployment, gets 401. A non HTTPS call gets 403 `https_required`. Over the limit gets 429 with `Retry-After`. A database failure gets 503 `brands_unavailable`. The token never appears in a reply, a log line or the audit log.
- **AC-8**: `GET /brands/{slug}/logo` serves the logo without a login, with `ETag` set to `logo_hash`, and 404 when the brand has no logo. The `logo_hash` in the API reply equals the SHA 256 of the file served. An SVG is served so that scripts cannot run.
- **AC-9**: `php artisan brands:import {key}` reads one deployment's brands, keeps each slug as it is, and saves name, website, colors and logo into Central. A slug already in Central is skipped, and a skipped brand whose name, website or colors differ (colors compared ignoring case, URL trimmed) is printed as a clash. Every row is checked before anything is saved and the brands are saved in one transaction, so a non 200, a bad reply, an empty slug or any invalid row imports nothing. Logos are downloaded only from the deployment's own host, port included. A failed logo imports that brand without a logo and prints a warning.
- **AC-10**: `docs/central-brands-api.md` and `docs/central-brands-sample.json` describe the real reply, and the PayHub handoff list is written down in this spec.
- **AC-11**: The Brands pages work on a phone (375 px wide) and by keyboard alone, and follow `ui-registry.md`.

## Decision

**Chosen option**: Option 1: Central owns the brands, each deployment pulls the list on a schedule into a local synced copy.

Staff manage brands only in Central. Deployments fetch `GET /api/payhub/v1/brands` with the token Central already holds for them, match brands by slug, and keep their `brands` table, `payments.brand_id` and `brand_user` as they are.

Details settled with the engineer: one shared list for all deployments, archive instead of delete, a deployment keeps working from its last copy when Central is down, a one time import merges existing brands by slug (first deployment wins and clashes are listed), logos are served by a public Central route and copied into each deployment, and the preview is the same as PayHub's.

Details I decided (runner up in `rationale.md`): the slug is the shared key (no id in the reply), the reply is a full snapshot with no pagination, the token is matched against each deployment's stored token, and the limits are 6 a minute per token (the same as PayHub's contract) plus 30 a minute per IP (new for the brands call).

## Feature design

**Data model sketch**:

New table `brands` in Central. No other table changes (the `deployments` token is reused). No relation to deployments, because the list is shared.

| Column | Type | Rules |
|---|---|---|
| `id` | bigint, primary key | |
| `name` | string 255 | required |
| `slug` | string 255 | unique (a unique index, archived rows included), set once, never changes. 255 so every PayHub slug fits the import |
| `website_url` | string 255, null | a valid URL |
| `logo_path` | string, null | file on the private disk, random file name under `brands/` |
| `logo_hash` | char 64, null | SHA 256 of the logo file, set with `logo_path` |
| `primary_color` | char 7 | required, `#RRGGBB`, saved in uppercase |
| `secondary_color` | char 7, null | `#RRGGBB`, saved in uppercase |
| `archived_at` | datetime, null | null means active |
| `created_at`, `updated_at` | datetime | |

Model: `App\Models\Brand`, `#[Fillable]`, `archived_at` cast to datetime. No soft deletes: archiving is the only way a brand leaves the pickers.

**State transitions**: `active` to `archived` (archive) and back (restore). Nothing else.

**API surface**:

| Endpoint | Method | Key inputs | Key outputs | Auth | Key errors |
|---|---|---|---|---|---|
| `/api/payhub/v1/brands` | GET | `Authorization: Bearer <deployment token>` | `contract_version`, `generated_at`, `brands[]` | deployment token | 401 `unauthenticated`, 403 `https_required`, 429 + `Retry-After`, 503 `brands_unavailable` |
| `/brands/{slug}/logo` | GET | slug (`[a-z0-9-]+`), optional `If-None-Match` | image bytes, `ETag` | none, 60 a minute per IP | 404, 304 |
| `/brands` | GET | `search`, `page` | Inertia page `brands/Index` | session | |
| `/brands/create`, `/brands` | GET, POST | name (req), website_url, primary_color (req), secondary_color, logo | redirect to the list with a toast | session | 422 |
| `/brands/{brand}/edit`, `/brands/{brand}` | GET, PUT | same fields. A file upload is sent as POST with `_method=PUT` | redirect to the list | session | 404, 422 |
| `/brands/{brand}/archived` | PATCH | `archived`: boolean (the wanted state, not a flip) | redirect to the list | session | 404, 422 |
| `php artisan brands:import {key}` | command | deployment key | printed counts and clashes | server shell | exit 1 on a refused or failed import |

Brand ids in routes are numbers (`[0-9]+`). Every logged in user is an admin (AGENTS.md), so no extra role check.

**The reply** (contract v1, also written to `docs/central-brands-api.md`):

```json
{
  "contract_version": "v1",
  "generated_at": "2026-12-21T10:00:00+05:00",
  "brands": [
    {
      "slug": "acme",
      "name": "Acme",
      "website_url": "https://acme.example",
      "primary_color": "#1D4ED8",
      "secondary_color": null,
      "logo_url": "https://central.example/brands/acme/logo",
      "logo_hash": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
      "archived": false,
      "updated_at": "2026-12-20T09:30:00+05:00"
    }
  ]
}
```

- `logo_url` and `logo_hash` are null when the brand has no logo.
- The list holds every brand, archived ones included, sorted by `name`. A brand never leaves the reply.
- No pagination on purpose: a deployment needs the whole list to stay consistent, and the list is tens of rows. The `generated_at` and `contract_version` rules follow `docs/central-dashboard-api.md`.
- Adding a field is allowed in v1. Removing or renaming one needs v2. Deployments must ignore unknown keys.

**API rules** (how the call is checked, in this order):
1. Routing: `bootstrap/app.php` gets `api: __DIR__.'/../routes/api.php'`, which adds the `api/` prefix and the stateless group. The route is `payhub/v1/brands`, named `api.payhub.brands`. Because `shouldRenderJsonWhen` already covers `api/*`, 404 and 500 come back as JSON. The 503 below is a fixed body, never an exception message.
2. HTTPS: refuse with 403 `https_required` unless `$request->secure()` is true. Hostinger sits behind a proxy, so `bootstrap/app.php` also trusts the proxy headers (`trustProxies`), or the check would refuse every call.
3. Per IP limit: 30 a minute, counted first, so 401 calls count too. A 429 carries `Retry-After`.
4. Token check: load deployments that are not removed and have a token (`whereNotNull('token')`, removed rows are left out by soft delete), read the raw `token` column with `Crypt::decryptString`, and compare with `hash_equals` over all of them with no early exit. A row that cannot be decrypted (for example after an `APP_KEY` change) counts as no match, never a 500. No match gives 401.
5. Per token limit: 6 a minute, keyed on `sha256('brands-limit|'.token)`, never the raw token. A 429 carries `Retry-After`.
6. Any `QueryException` in step 4 or while building the reply gives 503 `brands_unavailable` and the audit result `db_error`.
7. Audit: one line per call on the `brands_audit` channel with `endpoint`, `result` (`ok`, `unauthenticated`, `https_required`, `rate_limited`, `db_error`), `deployment_slug` (or null), `ip`, `duration_ms`, `status`. The channel is a daily file that keeps 14 days, like `central_audit` in PayHub.

**Value sourcing** (where every produced or displayed value comes from):

| Action | Value produced / displayed | Source |
|---|---|---|
| Create brand | `slug` | `Str::slug(name)`, empty result becomes `brand`, then `-1`, `-2` until no row (archived too) has it. A race on the unique index retries up to 3 times |
| Create or edit | `logo_path`, `logo_hash` | the uploaded file, stored with a random name; the hash is `hash_file('sha256')` of the stored file |
| API reply | `slug`, `name`, `website_url`, colors | `brands` columns |
| API reply | `logo_url` | `route('brands.logo', slug)` built on `APP_URL`, null when `logo_path` is null |
| API reply | `logo_hash` | `brands.logo_hash` |
| API reply | `archived` | `archived_at` is not null |
| API reply | `updated_at`, `generated_at` | `brands.updated_at`, now, ISO 8601 with the app timezone offset |
| Token check | which deployment called | the bearer matched with `hash_equals` against every non removed deployment that has a token, decrypted from the raw column (paused ones included). The first match wins; the slug goes to the audit log. See API rules |
| Logo route | `ETag` | `brands.logo_hash` |
| Logo route | content type | detected from the stored bytes with `finfo`, limited to jpeg, png, webp and svg, never from the upload name |
| Logo storage | file path | the `local` disk (`storage/app/private`), `brands/{Str::random(40)}.{ext}` |
| Colors | stored value | the input uppercased, on create, edit and import |
| Preview | name, colors, logo | the unsaved form values; the logo is a browser object URL |
| Preview | the sample amount text | `formatMoney(9999, 'usd')` from `resources/js/lib/formatMoney.ts` |
| Import | slug, name, website, colors, logo | the deployment's reply, slug kept as is. The logo URL host must equal the deployment's `base_url` host |
| Import | a clash | a slug already in Central whose name, website or colors differ from the deployment's |

**Key invariants**:
- A slug is unique, set once, and never changed, even when the name changes. Archived brands keep their slug reserved.
- There is no delete: no route, no controller method, no action.
- `logo_hash` always equals the SHA 256 of the file at `logo_path`; both change together, and a failed save leaves no orphan file.
- The API reply is a full snapshot and never omits a brand.
- The bearer token is never logged, never put in a reply, and is compared in constant time against every candidate with no early exit.
- Importing never overwrites a brand that already exists in Central.
- Central never calls a PayHub to write brands. PayHub pulls; Central only answers (the dashboard stays a reader of PayHub).

**Security model**:
- Staff pages: the existing login (`auth`, `verified`). Everyone logged in is an admin.
- Brands API: deployment token only. It can read the brand list and nothing else. Brand names, colors and logos are shown to clients on payment pages, so they are not secret. No cardholder data or personal data is involved, so no extra compliance scope applies.
- Logo route: public by design, named `brands.logo`, outside the login group. It serves only logo files, including the logos of archived brands (old payments still need them). It sends `Cache-Control: public, max-age=300`, `Content-Disposition: inline`, `ETag` and `X-Content-Type-Options: nosniff`. An SVG also gets `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; sandbox`.
- Logo save order: store the new file, hash it, save the row in a transaction, then delete the old file. If the save fails, delete the new file.
- Uploads: types `jpg`, `jpeg`, `png`, `webp`, `svg`, up to 2 MB (the same as PayHub, so existing logos import). The stored name is random, the original name is never used.
- Import call: `GET {base_url}/api/central/v1/brands` with the bearer decrypted from the raw `token` column and passed as a `#[SensitiveParameter]`, like `FetchSummary`. HTTPS only, 10 second timeout, no redirects, no retry. A removed deployment or a null token is refused (exit 1, fixed message). A paused deployment is allowed. Every failure prints a fixed line per code, never the reply body.
- Import checks, before saving anything: slug matches `[a-z0-9-]+` and is not empty, name 1 to 255 characters, colors `#RRGGBB`, website a valid URL or null. Any invalid row stops the import with a printed line, and the fix is made in PayHub first, because changing a slug would change the shared key.
- Import logos: HTTPS only, the same host and port as the deployment's `base_url`, no redirects, 10 second timeout, 2 MB cap enforced while streaming, type checked from the bytes (jpeg, png, webp, svg), hash taken after storing. A logo difference between deployments is not a clash.
- Rate limits and audit log: see API rules. Staff changes are not audited here (the audit log of admin actions is deferred in the scope).

**Configuration required**:
- No new env var in Central. Logo URLs use the existing `APP_URL`, which must be the public HTTPS address.
- A new `brands_audit` daily channel (14 days) in `config/logging.php`.
- `trustProxies` in `bootstrap/app.php`, so the HTTPS check works behind Hostinger's proxy.
- `APP_URL` must be the public HTTPS address, because `logo_url` is built from it. Note it in the contract doc.
- PayHub side (handoff): `CENTRAL_BRANDS_URL` (Central's public base URL) and `CENTRAL_BRANDS_TOKEN` (the same plain token Central holds for that deployment).

**Critical test scenarios** (each maps to an acceptance criterion; they are for `/test` later, this project writes no tests until asked):
- Happy path: add a brand, archive it, fetch the API with a valid token and see it with `archived: true`, verifies **AC-2**, **AC-4**, **AC-6**
- Happy path: a logo upload gives a `logo_hash` that matches the SHA 256 of the bytes served by `/brands/{slug}/logo`, verifies **AC-8**
- Slug: "Acme" then "Acme" again gives `acme` and `acme-1`; renaming does not change the slug; a name with no letters gives `brand`, verifies **AC-2**, **AC-3**
- Failure case: missing token, wrong token, removed deployment token, non HTTPS call, and the 7th call in a minute give 401, 401, 401, 403, 429, verifies **AC-7**
- Failure case: an import reply that is not 200, or a logo URL on another host, imports nothing and downloads nothing, verifies **AC-9**
- Failure case: a database error on the API gives 503 and no brand data, verifies **AC-7**
- Auth/permission: a signed out visitor is sent to login for every `/brands` page except the logo route; a paused deployment is still accepted by the API, verifies **AC-1**, **AC-6**
- No delete: there is no route that deletes a brand (a route list check), verifies **AC-4**
- Import clash: the second deployment with slug `acme` but a different color is skipped and printed, the first values stay, verifies **AC-9**

## Build plan

Build approach is Tracer Bullet, so slice 1 is a thin working thread and each later slice thickens one strand. One migration, created in slice 1, because the table is small and every strand needs it.

1. Thin thread: migration for `brands`, `Brand` model, `BrandController@index`, `BuildBrandList` (plain arrays, 15 a page, name sorted, search), a plain `brands/Index.vue` table and the Brands sidebar item next to Deployments, satisfies **AC-1**
2. Add a brand without a logo: `BrandRules` concern, `StoreBrandRequest`, `CreateBrand` (slug rules and retry), `Create.vue` using a shared `BrandForm.vue`, toast and redirect, satisfies **AC-2**
3. API thin thread: register `routes/api.php` in `bootstrap/app.php`, `AuthenticateDeploymentToken` (token match only, per API rules step 4), `BrandsApiController`, `BuildBrandsReply`, satisfies **AC-6**
4. Logos: `StoreBrandLogo` (store on the `local` disk, hash, save the row, then delete the old file, in the save order above), the upload field, `BrandLogoController` named `brands.logo` with `ETag`, 304, the headers above and the SVG sandbox header, satisfies **AC-2**, **AC-8**
5. Edit, archive and restore: `UpdateBrand`, `UpdateBrandRequest`, `SetBrandArchived` (takes the wanted state), `Edit.vue`, row actions with a confirm dialog for Archive, satisfies **AC-3**, **AC-4**
6. Harden the API: `trustProxies` and the HTTPS check, the per IP limit then the per token limit with `Retry-After`, 503 on a database error, the `brands_audit` channel and its fields, a decrypt error counted as no match, paused accepted and removed refused, satisfies **AC-7**
7. Preview: copy PayHub's `BrandPaymentPreview.vue` and `PaymentLayout.vue` as Central parts, swap the amount text for `formatMoney`, add the Preview button to the form, satisfies **AC-5**
8. Import: `FetchPayHubBrands` (one call, 10 s, no redirects), `ImportBrands` (checks every row first, one transaction, merge by slug, clash list with case insensitive colors, host and port checked logo download with a size cap and a warning on a failed logo), `ImportBrandsCommand`, satisfies **AC-9**
9. Contract doc and sample: `docs/central-brands-api.md`, `docs/central-brands-sample.json`, satisfies **AC-10**
10. Phone, keyboard and focus pass on the three pages and dialog, a leak check of logs and audit lines for the token, satisfies **AC-11**, **AC-7**

## PayHub handoff

The PayHub repo is built separately. This list is what it must do. Build it in the PayHub repo with its own spec.

1. Migration on `brands`: add `archived_at` (nullable) and `logo_hash` (nullable char 64). `slug` is already unique and stays the shared key.
2. Config: `CENTRAL_BRANDS_URL` and `CENTRAL_BRANDS_TOKEN` in `.env` and `config/central.php`. The token is the plain token Central holds for this deployment (PayHub keeps only its hash for incoming calls, so the plain value must be pasted here).
3. A job `SyncBrandsFromCentral`, run when Central's ping arrives and again every hour as a safety net: `GET {CENTRAL_BRANDS_URL}/api/payhub/v1/brands`. Accept only 200 with `contract_version` `v1`. In one transaction, upsert by slug (name, website, colors, `archived_at`). A local `logo_hash` that is empty counts as different, so existing logos are downloaded once. Download a logo only when the hash differs. Logos live on the `public` disk under `brands/` (PayHub pages build their URL with `asset('storage/'.logo_path)`), so write the new file first, update the row, and delete the old file only after the commit; a live page must never point at a missing file. A logo failure keeps the old logo and does not stop the other brands. Any non 200 or bad reply changes nothing and writes one fixed log line. A 401 is logged loudly, because a token change in Central stops the sync until `CENTRAL_BRANDS_TOKEN` is updated. A 429 waits for `Retry-After`. Ignore unknown keys.
4. Never delete a local brand that is missing from the reply. Log its slug once per run.
5. Archived brands in PayHub: the pickers for new links and the agent mapping lists hide them, and the server also refuses an archived brand on a new payment (`StorePaymentRequest`) and on `brand_ids` in `StoreUserRequest` and `UpdateUserRequest`. Editing an old payment whose brand is archived still passes (`UpdatePaymentRequest`). An archived `PAYMENT_DEFAULT_BRAND` gives no default. Payment lists and filters still show archived brands, so old payments keep their brand.
6. Remove the Admin Brands pages: `Admin/BrandController`, its requests, `admin/brands/*` pages, the routes and the sidebar item. Replace `Brand::create` in seeders and tests with a sync fixture. `brand_user`, `payments.brand_id` and `PAYMENT_DEFAULT_BRAND` (a slug) stay.
7. A temporary read only endpoint `GET /api/central/v1/brands` behind the existing Central token, for the one time import. Reply: `contract_version`, `brands[]` with `slug`, `name`, `website_url`, `primary_color`, `secondary_color`, `logo_url` (public absolute URL or null). Remove it after every deployment is imported.

**Rollout order**: (1) build and deploy Central, (2) deploy the PayHub import endpoint and hide the PayHub brand admin pages (stop all brand creating and editing there from now on), (3) run `brands:import {key}` for each deployment and check the Central list, (4) staff review the printed clashes, because the first sync makes a deployment's local brand match Central's values (for example deployment B's `acme` takes deployment A's colors, which changes how B's live pages look), and fix them in Central first, (5) deploy the PayHub sync, set the env on one deployment, and wait for one good sync before the next, (6) remove the PayHub admin pages for good and the import endpoint. Hiding the admin pages in step 2 means no brand edit can be lost between the import and the first sync.

## Rationale

Reasoning and options: see [rationale.md](rationale.md).

## Consequences

**Positive**:
- One place to manage brands, and every deployment shows the same name, logo and colors.
- Payment pages keep working when Central is down, because each deployment keeps its own copy and its logo files.
- PayHub payments data does not change: `payments.brand_id` and `brand_user` stay as they are.
- No `storage:link` needed on Hostinger, because logos are served by a route.

**Negative / tradeoffs**:
- Central gets its first inbound API. It needs auth, rate limits, logging and uptime care, and it is now a dependency of PayHub for brand changes.
- A brand change reaches payment pages within about a minute when the ping arrives, and within an hour if a ping is lost (a new logo one sync later).
- Central now also pushes: after a brand is added, edited, archived or restored, `NotifyBrandsChangedJob` waits 5 seconds (one round for a burst of edits) and queues one `PingDeploymentBrandsJob` per active deployment. Each sends `POST {base_url}/api/central/v1/brands/changed` with the deployment's token, HTTPS only, no redirects, 3 tries (10 s then 60 s). A lost ping is only logged, because the hourly pull catches up.
- The plain token now also lives in each PayHub's env. That is an accepted exception to "tokens are never sent anywhere", to be recorded in `AGENTS.md`. Replacing a token in Central means updating `CENTRAL_BRANDS_TOKEN` in PayHub, or brand sync stops with 401 (PayHub rotates with current and next slots, Central holds one token). The deferred "token replacement without a gap" feature must cover this.
- Slugs are reserved forever and archived brands never go away.
- Nothing records who changed a brand (the admin audit log is deferred), and two people editing at once means last write wins.
- During the cutover there are two places that can create brands. The rollout order above closes that gap.

**Neutral**:
- Central never links brands to deployments or payments, so per brand numbers stay deferred. A future summary version could carry the brand slug.
- AGENTS.md and the scope call the app read only. After this, it only reads from PayHub but also writes and serves its own brand data. `/sync` should reword that.
- `routes/api.php` is new in Central, and `bootstrap/app.php` gets an `api` route line.

## Follow-up

- [ ] Enroll this as feature 15 in `docs/scope/scope.md` and link this spec (offered after confirmation).
- [ ] After the build, `/sync` should reword "read only" in `AGENTS.md` and the scope header, record the token in PayHub's env as an accepted exception to the token rules, and add the new files to `app/AGENTS.md`.
- [ ] Write the matching spec in the PayHub repo from the handoff list.
- [ ] Remove the PayHub import endpoint after every deployment is imported.
- [ ] The deferred "token replacement without a gap" feature must say what happens to `CENTRAL_BRANDS_TOKEN`.
- [ ] If the list ever passes a few hundred brands, add paging or a `since` filter in a v2.
- [ ] If staff need to know who changed a brand, build the deferred audit log of admin actions.
