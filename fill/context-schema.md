# Context → Account Case Field Mapping

This document defines how injected context maps into `Account Research & Business Case Template.md`. The fill skill (`fill-account-case.md`) uses this schema.

**Rule:** Every filled value must carry a source tag in prose sections: `[Public]`, `[HubSpot]`, `[Apollo]`, `[Implied]`, or `[<Contact Name>]`. Frontmatter `confidence` uses `C` (call), `E` (enrichment), `I` (implied).

**Positioning guardrail:** Turgon leads with governed lakehouse + catalog + governance (built AND run). De-emphasize migration as lead offer. When Databricks/Snowflake present, lead catalog/governance gap upstream.

---

## Accepted context inputs

| Input type | Typical source | Priority |
|---|---|---|
| Account brief / research note | Vault `Account-Research/`, `People-Management/*/Accounts/` | High |
| Call notes / transcripts | Vault, HubSpot, Gong | Highest (first-party) |
| HubSpot export / activity log | HubSpot | High |
| Contact CSV / LinkedIn brief | Apollo, ZoomInfo, LinkedIn | High |
| Public web research | Earnings, press, job posts | Medium |
| turgon-accounts `.md` | `_Apps/turgon-accounts/accounts/` | High (legacy format) |
| Pasted freeform intel | Email, Slack, AE notes | Medium |

---

## Frontmatter mapping

### Account metadata

| Field | Map from | Fill rule |
|---|---|---|
| `account` | Company name in any input | Use canonical name (include sub-brands if relevant, e.g. "Clorox / GOJO") |
| `domain` | Website, email domains | Primary corporate domain |
| `assigned_ae` | Handoff notes, folder owner | AE name |
| `owned_by` | BDR owner on contacts | Primary BDR (comma if split) |
| `revenue_band` | Revenue in research | `$1B+`, `$5B+`, etc. or leave empty |
| `last_updated` | Fill date | ISO date `YYYY-MM-DD` |

### `activity` (from HubSpot / meeting tracker when available)

| Field | Map from | Fill rule |
|---|---|---|
| `calls` | HubSpot call count | Integer; 0 if unknown |
| `emails` | HubSpot email count | Integer |
| `meetings_booked` | HubSpot meetings scheduled | Integer |
| `meetings_held` | HubSpot meetings completed | Integer |
| `contacts_touched` | Unique contacts with activity | Integer |

### `tech_stack` (classify tools into layers — see `config.js` VENDOR_TO_LAYER)

| Layer key | Map from | Fill rule |
|---|---|---|
| `source_systems` | ERP, CRM, legacy systems | SAP, Salesforce, JD Edwards, etc. |
| `ingestion` | iPaaS, ETL, middleware | Fivetran, Informatica, etc. |
| `platform` | Data warehouse / lakehouse platform | Snowflake, Databricks, Fabric, etc. |
| `lakehouse_storage` | Delta, Iceberg, S3 medallion | Empty = gap (Turgon opportunity) |
| `semantic_layer` | dbt SL, Cube, LookML | |
| `catalog_governance` | MDM, catalog, governance tools | Alation, Collibra, Stibo MDM |
| `data_quality` | DQ / observability tools | Monte Carlo, Great Expectations |
| `bi_viz` | BI tools | Power BI, Tableau, Looker |
| `ml_ai` | ML/AI platforms | Azure OpenAI, SageMaker, MLflow |
| `confidence.<layer>` | Per-layer certainty | `C` if call-confirmed, `E` if enrichment, `I` if implied |

**Databricks rule:** If `platform` includes Databricks, do not position "build your lakehouse" — emphasize `catalog_governance` + `data_quality` gaps.

### `turgon_fit_boxes`

Default: `["catalog_governance", "lakehouse_wh"]`. Override only if context clearly shows lakehouse already mature — then `["catalog_governance"]` only.

### `personas` (from contact list)

| Field | Map from | Fill rule |
|---|---|---|
| `name` | Contact name | Required for each row |
| `title` | Job title | |
| `tier` | `T1` = economic buyer (VP+ budget); `T1.5` = champion (Director+ builder); `T2` = architect/IC | See [[feedback_economic_buyer_vs_champion]] |
| `owner` | BDR assigned | Albert / Caden / etc. |
| `status` | Outreach status | `not_contacted`, `active`, `connected`, `meeting_held`, `DNC`, `sent connect` |
| `bu` | Business unit tag | e.g. "Enterprise Data", "GOJO Integration" |

Minimum 3 contacts: 1 T1 + 1 T1.5/T2 champion + 1 T2 technical.

### `competitive`

| Field | Map from | Fill rule |
|---|---|---|
| `detected` | SI/GSI, platform vendors in stack | `["Accenture GSI", "Databricks"]` |
| `angle` | Positioning vs competition | One sentence: complement vs displace |

---

## Body section mapping

### §1 Executive Summary → **Research** tab

| Template row | Map from |
|---|---|
| Company | Account name, brands |
| Industry | Vertical / NAICS |
| HQ | Headquarters |
| Employees | Headcount |
| Revenue | Annual revenue / market cap |
| Ownership | Public / PE / private |
| Recent news | M&A, earnings, migrations (12 mo) |
| Strategic themes | 3–5 themes from research |

### §3 Modernization Signals → **Research** tab (+ Intel timeline)

Bullet list. One signal per line with source tag. Examples: platform migration, M&A, cloud initiative, AI initiative, cost pressure, Databricks/Snowflake expansion.

### §5 Job Market Intelligence → **Research** tab

Leave `⬜ unknown / to confirm` for any field without job-post evidence. Do not invent.

### §4 Pain Hypothesis → **Intel** tab

- **Likely constraints:** data fragmentation, MDM, ERP complexity, SI fatigue, AI readiness
- **Trigger:** specific event driving urgency
- **Where Turgon fits:** wedge scoped to catalog/governance/lakehouse — not generic "integration"

### First-Party Call Intel → **Intel** tab (top priority)

Blockquote format:
```
> "Exact quote." — Contact Name, date [Contact Name]
```
Surface all first-party quotes here. Highest credibility.

### Open Items to Confirm → **Intel** tab

Checkbox list of gaps still unknown after fill. At least 2–4 items per new account.

### §2 Technology Stack → **Tech Stack** tab (prose supplement)

Table mirrors frontmatter `tech_stack` in human-readable form. Empty = `⬜ unknown / to confirm`.

### §7 Account Coverage Strategy → **Business Units** tab

Multi-thread plan: who owns which tier, sequenced outreach, handoff notes.

### §6 Business Case for the AE → **Command of the Message** tab

| Field | Map from | Fill rule |
|---|---|---|
| The Situation | Account state, trigger, engagement status | 2–3 sentences |
| The Wedge | Scoped POV offer | Specific weeks/scope, not "sell integration" |
| Before (pain) | Confirmed or hypothesized pain | Use first-party language when available |
| Required Capability | What they need to buy | Governed layer, catalog, data map |
| Turgon Differentiator | Speed, agents, kept in environment | |
| Proof Points | Industry-matched references | Penguin, McCarthy Tire, Western Digital — flag confirm |
| After (value) | Business outcome | Synergy, AI-ready, timeline |
| Suggested Next Step for AE | Concrete next action | Meeting, intro, POV scope |

### Sources / Links → **Footer** on all tabs

List every source used during fill with appropriate tag.

---

## Output requirements

1. **File name:** `{Account-Slug}-Account-Case.md` (e.g. `Clorox-Account-Case.md`)
2. **Vault path (when saving to Obsidian):** `People-Management/{AE}/Accounts/{Account}/{Account-Slug}-Account-Case.md`
3. **Unknown fields:** Use `⬜ unknown / to confirm` in prose — never leave blank or invent
4. **Gold standard reference:** `examples/Clorox-Account-Case.md`
5. **Valid YAML:** Inline persona objects must use `{ key: "value" }` syntax; quote strings with special chars

---

## Fill quality checklist

- [ ] Frontmatter parses without error (test in workspace UI)
- [ ] At least 3 personas with correct tier split
- [ ] First-party quotes in Intel if any calls exist
- [ ] `tech_stack` classified into correct layers
- [ ] Empty lanes left empty (gaps visible in Tech Stack viz)
- [ ] CoM wedge is scoped and specific
- [ ] Open items list what's still missing
- [ ] All prose values have source tags
