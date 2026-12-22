# Central brands API, contract v1

**Owner**: PayHub Central (this repo). Every PayHub deployment follows this file.
**Version**: v1, written 2026-12-21.
**Spec**: `docs/specs/0014-central-owned-brands/index.md`
**Sample reply**: `docs/central-brands-sample.json`

Brands (name, logo, colors, website) are managed in PayHub Central. When a brand changes, Central sends each PayHub a small ping (`POST {base_url}/api/central/v1/brands/changed`, no body, same token) and that PayHub pulls the full list at once. Each PayHub also pulls every hour as a safety net, and keeps its own saved copy, so client payment pages keep working when Central is down.

If the reply must change in a way that breaks a deployment, the version becomes v2 with a new path, and v1 keeps working until every deployment has moved.

## Request

```
GET https://<central host>/api/payhub/v1/brands
Authorization: Bearer <token>
Accept: application/json
```

- HTTPS only.
- The token is the same one Central already holds for that deployment (the one PayHub accepts for `/api/central/v1/summary`). In PayHub it goes in `CENTRAL_BRANDS_TOKEN`.
- A paused deployment is accepted. A removed deployment is not.

## Reply (200)

```json
{
  "contract_version": "v1",
  "generated_at": "2026-12-21T10:00:00+05:00",
  "brands": [ { "slug": "acme", "name": "Acme", "...": "..." } ]
}
```

| Field | Type | Meaning |
|---|---|---|
| `contract_version` | string | Always `"v1"`. Accept only this value. |
| `generated_at` | string | When the reply was built, ISO 8601 with offset. |
| `brands` | array | Every brand, archived ones included, sorted by `name`. A brand never leaves the list. An empty list is a valid 200. |

Each brand:

| Field | Type | Meaning |
|---|---|---|
| `slug` | string | The shared key. Lowercase letters, digits and `-`, unique, never changes. Match brands by it. |
| `name` | string | Display name, up to 255 characters. |
| `website_url` | string or null | A full `http` or `https` URL. |
| `primary_color` | string | `#RRGGBB`, uppercase. |
| `secondary_color` | string or null | `#RRGGBB`, uppercase. |
| `logo_url` | string or null | Public absolute URL of the logo. Null when there is no logo. |
| `logo_hash` | string or null | SHA 256 (64 hex characters) of the logo file. Null when there is no logo. Download the logo only when this differs from your saved copy. |
| `archived` | boolean | `true` means hide it from pickers for new work. Keep it for old payments. Central's screens call this state Inactive; the field name stays `archived`. |
| `updated_at` | string | When the brand last changed, ISO 8601 with offset. |

- The list is a full snapshot with no paging on purpose: a deployment needs the whole list to stay consistent.
- Adding a field is allowed in v1. Removing or renaming one needs v2. **Ignore unknown keys.**
- A brand that is missing from a later reply was not deleted (Central has no delete). Never delete a local brand because of it; log it instead.

## Logo route

```
GET https://<central host>/brands/<slug>/logo
```

- Public, no token. Limit 60 per minute per IP.
- Sends `ETag` (the same value as `logo_hash`, in quotes), so `If-None-Match` gets `304`.
- 404 when the brand has no logo. Archived brands keep their logo.
- The type is jpeg, png, webp or svg. An SVG is served so that scripts cannot run.
- `logo_url` is built from Central's `APP_URL`, which must be the public HTTPS address.

## Errors

| Status | Body | Meaning |
|---|---|---|
| 401 | `{"error":"unauthenticated"}` | Missing or wrong token, or the deployment was removed. |
| 403 | `{"error":"https_required"}` | The request was not HTTPS. |
| 429 | `{"error":"rate_limited"}` with `Retry-After` | Too many calls. Wait that many seconds. |
| 503 | `{"error":"brands_unavailable"}` | Central could not build the list. Try again later. |

Treat any non 200 reply as "unavailable": change nothing, keep your saved copy, and log one fixed line. A 401 should be logged loudly, because a token change in Central stops the sync until `CENTRAL_BRANDS_TOKEN` is updated.

## Limits and logging

- 6 calls per minute per token, and 30 per minute per IP address (counted before the token check, so wrong tokens count too).
- Central writes one audit line per call (result, deployment slug, IP, time taken). The token is never logged.
- The brands are not secret (clients see them on payment pages), and no cardholder or personal data is involved.

## What PayHub does with it

See the PayHub handoff list in the spec: a job (run on Central's ping and every hour) upserts brands by slug in one transaction, downloads a logo only when `logo_hash` differs, never deletes a local brand, and hides archived brands from pickers for new work.
