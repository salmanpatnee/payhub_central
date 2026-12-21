# 0014. Central owned brands: rationale

## Context

> ⚠️ Premise note: Central started as a reader. It calls PayHub and PayHub never calls it. This spec reverses one direction: deployments now call Central. That makes Central a dependency of PayHub for brand changes, and a Central outage must never break a live payment page. The design answers this by keeping a full local copy (and the logo files) inside every deployment, so an outage only delays brand edits.

Today each PayHub deployment has its own `brands` table. Staff create brands in each deployment's admin pages. A brand holds a name, a slug, a website URL, a logo file and two colors, and it is used on the client payment pages and by Viva checkout. Payments point at a brand with `payments.brand_id`, and agents are mapped to brands through `brand_user`. The same brand has to be typed again in every deployment, and the copies drift (different colors, missing logos). PayHub's own config comment notes that slugs match across environments but ids do not.

Central already knows every deployment and holds a secret token for each one, which it uses to call PayHub. PayHub keeps only a hash of that token. Central is hosted on Hostinger, with a database queue and a cron started scheduler, and has no API routes yet.

The summary contract (`docs/central-dashboard-api.md`) never returns brand names, and per brand numbers are out of scope. Compliance: this is a payments system, but brand data holds no card data and no personal data, so no extra standard applies.

No unresolved prerequisite: login, deployments and tokens already exist (specs 0004, 0005, 0006).

## Options considered

### Option 1: Central owns brands, deployments pull on a schedule into a local copy (chosen)

Central stores the brands and answers one read only call. Each deployment asks every 5 minutes, upserts its own `brands` rows by slug, and copies logo files.

**Pros**:
- Payment pages never wait on Central, so a Central outage cannot break a payment.
- No change to `payments.brand_id` or `brand_user`.
- Central never needs write access into PayHub, so the "Central only reads PayHub" rule holds.
- Same pull pattern and 5 minute rhythm the dashboard already uses.

**Cons**:
- Edits reach pages up to 5 minutes late.
- Central needs an inbound API with auth and limits.
- Each PayHub needs a sync job and a copy of the token in its env.

### Option 2: Central pushes changes to each deployment

Central calls a PayHub endpoint whenever a brand changes.

**Pros**:
- Changes arrive within seconds.

**Cons**:
- Central needs a write path into every PayHub, which breaks the read only stance and needs a new PayHub endpoint with write rights.
- A deployment that is down misses the push, so Central needs retries, a queue per deployment and a catch up rule. That is the same sync problem plus more.

### Option 3: Deployments call Central live, with a short cache

A payment page asks Central for its brand when needed, caching for about a minute.

**Pros**:
- No local table and no sync job.

**Cons**:
- A Central outage or slow reply breaks live payment pages once the cache runs out.
- `payments.brand_id` would need a data migration to a Central id, and every payments query would depend on a remote call.

## Rationale

Option 1 wins on the force that matters most: a live payment page must not depend on Central being up. A local copy plus copied logos removes that dependency completely, and it leaves the payments table, the agent mapping and the default brand setting (a slug) untouched, so the PayHub change is small and low risk. Push (Option 2) costs the same sync work and also gives Central write access into a payment system. Live calls (Option 3) put Central on the payment path.

The engineer chose these directly: one shared list, keep working from the last copy, archive instead of delete, merge existing brands by slug with first one wins, pull on a schedule, reuse the existing token pasted into PayHub's env, copy logos during sync and serve them from a public route, keep the local table as a synced copy, the same preview as PayHub, and a Central plus contract spec with the PayHub changes as a handoff list.

Decisions I made, with the runner up:

| Decision | Pick and why | Runner up |
|---|---|---|
| Shared key | The slug. It is fixed once created, already matches across environments, and the import keeps the PayHub slug as is. So the reply has no id and PayHub needs no `central_id` column. | A `central_id` column on every PayHub brand (the option text offered it). One more column and one more thing to backfill, for no extra safety while slugs never change. |
| Finding the caller | Compare the bearer with each non removed deployment's decrypted token using `hash_equals`, no early exit. Deployments are few, and no new column or backfill is needed. | A `token_hash` column on `deployments`, filled when a token is saved. Faster, but needs a backfill and a change to the add and edit flows. |
| Reply size | A full snapshot with no paging. A deployment needs the whole list to stay consistent. | A paged list. More calls and a half synced state if one page fails. |
| Sync rhythm | 5 minutes, like the pulls. | 1 minute. Costs more calls for a list that rarely changes. |
| Limits | 6 a minute per token (PayHub's contract number) and 30 a minute per IP, counted first. PayHub's own middleware has no IP limit, so this part is new. | A looser limit. No reason, as the sync runs every 5 minutes. |
| Slug length | 255, so every existing PayHub slug imports. | 64 and refuse longer ones. Safer column, but blocks a valid import. |
| Failed logo on import | Import the brand without a logo and print a warning, so one bad file does not block the others. | Fail the whole import. Stricter, but one broken logo URL blocks 30 brands. |
| Cutover order | Hide PayHub's brand admin pages before the import, so no edit is lost before the first sync. | Hide them after the sync is live. Leaves a window where edits are overwritten. |
| Colors | Saved in uppercase, so comparisons and clash checks are stable. | Save as typed. PayHub allows lowercase, so the same color could look like a clash. |
| SVG logos | Keep allowed (existing brands may use them, so the import must accept them) and serve them with a sandbox header. | Drop SVG. Safer, but breaks imports of existing SVG logos. |
| Slug when the name has no letters | `brand`, then `brand-1`. | Refuse the name. Worse for staff typing a non Latin name. |
| Archived brand | Can be edited and restored. | Locked once archived. Staff would be unable to fix a typo before restoring. |
| Two editors at once | Last write wins. | A version column. More code for a rare case on an internal tool with a few staff. |
| Logo removal | Replace only, like PayHub today. | A remove logo button. Not asked for. |
| Preview | Copy PayHub's two preview parts and use Central's `formatMoney` for the sample amount. The preview keeps PayHub's look because it shows a client page, not Central's own screens. | Rebuild the preview in Central's styles. It would no longer match what clients see. |
| Import mechanism | A Central command per deployment key. First one wins is just the order you run it in. | One command for all deployments. Hides which deployment each clash came from. |

## References

None, by the engineer's choice.
