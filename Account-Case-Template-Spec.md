---
title: Account Case Workspace — Build Spec
type: experiment
category: tool / build-spec
status: spec-v2
date: 2026-07-01
owner: Albert Perez
audience: Cursor (build agent) + Albert
supersedes: spec-v1 (standalone block board)
related:
  - "[[Thesis]]"
  - "[[project_turgon_lakehouse_pivot]]"
  - "[[feedback_account_research_gold_standard]]"
  - "[[feedback_economic_buyer_vs_champion]]"
  - "[[project_sdr_world_ui_layer]]"
tags:
  - experiments
  - account-case
  - signals
  - enablement
  - mbo
mbo_links:
  - "MBO 2 — standardized business case document (this IS that deliverable)"
  - "MBO 3 — signal tracking (Tech Stack lit-box engine, Phase 2)"
first_test_account: Clorox / Gojo
inputs:
  - "Account Research & Business Case Template.md (the raw data file)"
  - "Ankur all-hands frameworks: 6-box service grid, Own-the-IT plane, enterprise data-stack flow"
  - "Albert whiteboard sketch 2026-07-01"
---

# Account Case Workspace — Build Spec (v2)

> **What this is:** a per-account workspace an AE (or BDR) clicks into. Top = an **activity bar** measuring our PG effort in that account. Below = **five tabs** (Research · Intel · Tech Stack · Business Units · Command of the Message) that render from a single raw markdown file and fill in as research compounds. The **Tech Stack** tab is a *visualization* that paints how data flows through the org and where Turgon fits — built on Ankur's actual all-hands frameworks.
>
> **How to use this file:** feed the whole thing to Cursor as the build brief. §3 defines the data contract (the MD file → tabs). §6 is the centerpiece (Tech Stack visualization). §10 is the phased plan — **build Phase 1 only, then stop and test on Clorox/Gojo.**

---

## 1. Purpose & context

Today BDRs research accounts freeform; AEs get inconsistent, prose-heavy briefs they don't fully trust. This workspace forces **one standardized structure per account** that (a) gives AEs a skimmable, trusted artifact, (b) forces a shared cold-outbound playbook, and (c) becomes the substrate for signal tracking. Maps to Albert's Q3 MBOs — **standardized business case** (this tool) and **signal tracking** (the Tech Stack lit-box engine). First live account: **Clorox / Gojo**.

**Positioning guardrail (encode in all copy):** Turgon's lead offer post-pivot = **governed lakehouse + catalog + governance, built AND run (managed services)**. Turgon works the **data substrate** — map / clean / govern / reconcile. NOT runtime, SRE, observability, service mesh, or agent ops. When an account's language is runtime/ops, position Turgon *upstream*. Migration (esp. SAP/ERP) is de-emphasized as a lead. See [[project_turgon_lakehouse_pivot]].

---

## 2. App architecture at a glance

```
┌───────────────────────────────────────────────────────────────┐
│  ACCOUNT NAME                                    [export] [↻]   │
│  ┌─────────┬─────────┬──────────────┬──────────┬────────────┐  │
│  │ Calls   │ Emails  │ Mtgs Booked  │ Mtgs Held│ # Contacts │  │  ← Activity Bar (PG effort in THIS account)
│  │   12    │   34    │      3       │    2     │     18     │  │
│  └─────────┴─────────┴──────────────┴──────────┴────────────┘  │
│                                                                 │
│  [ Research ] [ Intel ] [ Tech Stack ] [ Business Units ] [ Command of the Message ] │  ← Tabs
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                                                           │ │
│  │           (active tab content renders here)               │ │
│  │                                                           │ │
│  └───────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────┘
```

- **One workspace = one account = one markdown file.** The file is the source of truth; the UI is a reader/renderer over it.
- Fills in over time: empty fields render as visible "unknown / to confirm" placeholders, not blanks — so the team sees what's still missing (this is the research-compounding behavior Albert wants).
- Sits naturally as a per-account view inside SDR-World later ([[project_sdr_world_ui_layer]]), but MVP is standalone.

---

## 3. Data contract — the raw markdown file → tabs

Source file = the **Account Research & Business Case Template**. **One MD file per account, stored in the AE's existing vault account folder** — e.g. `People-Management/Cary/Accounts/Clorox/Clorox-Account-Case.md`. This reuses the current vault structure (no new store). Two zones:

1. **YAML frontmatter = machine-readable fields** (drive the activity bar + tech-stack viz + persona ladder + lit boxes).
2. **H2 body sections = prose** rendered into the matching tab, with source tags preserved (`[Public]`, `[HubSpot]`, `[<Name>]`, `[Apollo]`, `[Implied]`).

### 3.1 Frontmatter schema (extend the template's existing frontmatter)

```yaml
account: "Clorox"
domain: "thecloroxcompany.com"
assigned_ae: "Cary"
owned_by: "Albert"
revenue_band: "$5B+"
last_updated: "2026-07-01"

activity:                     # → Activity Bar (source: meeting tracker + HubSpot)
  calls: 12
  emails: 34
  meetings_booked: 3
  meetings_held: 2
  contacts_touched: 18

tech_stack:                   # → Tech Stack data-flow viz (categorized by data-stack layer)
  source_systems: ["SAP ECC", "Salesforce"]
  ingestion: ["Informatica"]
  platform: ["Snowflake"]              # detected data platform / warehouse
  lakehouse_storage: []
  semantic_layer: []
  catalog_governance: []               # empty = gap
  data_quality: []                     # empty = gap
  bi_viz: ["Power BI"]
  ml_ai: []
  confidence: { platform: "C", catalog_governance: "I" }   # C=call-confirmed, E=enrichment, I=implied

turgon_fit_boxes: ["catalog_governance", "lakehouse_wh"]   # → 6-box service grid highlights (see §6.2)

strategic_plane:              # → Own-the-IT plane (see §6.3)
  today: "data_infrastructure"
  entry: "data_infrastructure"
  expand_path: ["insights", "agentic"]

personas:                     # → Business Units tab persona ladder
  - { name: "", title: "VP Data Platform", tier: "T1", owner: "Albert", status: "not_contacted", bu: "Enterprise Data" }

competitive:
  detected: ["Snowflake"]
  angle: "Warehouse, not full lakehouse — medallion + governance story live."
```

### 3.2 Section → tab mapping

| Template H2 section | Renders in tab |
|---|---|
| §1 Executive Summary (Company Snapshot) | **Research** |
| §3 Modernization Signals | **Research** (+ feeds Intel signal timeline) |
| §5 Job Market Intelligence | **Research** |
| §4 Pain Hypothesis (Turgon Angle) | **Intel** |
| First-party call intel / HubSpot notes / Open Items to Confirm | **Intel** |
| §2 Technology Stack (Data & Integration Focus) | **Tech Stack** (parsed → viz, §6) |
| §7 Account Coverage Strategy (persona ladder) + BU breakdown | **Business Units** |
| §6 Business Case for the AE | **Command of the Message** |
| Sources / Links | footer of every tab |

---

## 4. The Activity Bar

Horizontal strip under the account name. Five metrics for **this account only**: **Calls · Emails · Meetings Booked · Meetings Held · # Contacts Touched.** Source = the new meeting tracker + HubSpot (the same fields we just standardized). MVP: read from `activity` frontmatter (manual). Phase 3: pull live from HubSpot/tracker.

Show meetings booked→held as a paired stat (e.g., `3 → 2`) so held-rate is visible at a glance. This is the account-level mirror of the team reporting Shauntle cares about.

---

## 5. The five tabs

- **Research** — the "who are they" tab. Company snapshot, strategic themes, modernization signals, hiring intel. Skim-first; every line source-tagged. Blank fields show as "⬜ unknown."
- **Intel** — the "what hurts + what we've heard" tab. Pain hypothesis, trigger events, first-party call quotes/LinkedIn DMs (highest-credibility — always surface, per [[feedback_first_party_intel_priority]]), HubSpot notes, open items to verify.
- **Tech Stack** — the visualization tab. **See §6.** The centerpiece.
- **Business Units** — the "who do we attack and how do we split it" tab. Persona ladder (T1 / T1.5 / T2 per [[feedback_economic_buyer_vs_champion]]), mapped to business units, with coverage owner + status per contact. Shows the multi-thread plan.
- **Command of the Message** — the AE-facing business case. **See §7.**

---

## 6. Tech Stack tab — the data-flow visualization (centerpiece)

Purpose (Albert's words): *"paint a picture of how data flows within the organization"* — the horizontal/vertical questions + the data flow. Three linked views, all populated from `tech_stack` frontmatter. Built on Ankur's actual all-hands frameworks.

### 6.1 View A — Data-Flow Stack (the "how data moves" picture)

Vertical flow, top → bottom, mirroring the Enterprise Data Stack reference. Each layer is a lane; drop the account's **detected tools** into their lane; **empty lanes render as highlighted gaps.**

```
Source Systems            → CRMs · ERPs · product DBs · event streams · SaaS · IoT
     ↓
Ingestion / Integration   → Fivetran · Airbyte · Matillion · Informatica · Talend · dbt
     ↓
Storage & Compute         → Data Platform: Snowflake · Databricks · Fabric · BigQuery · Redshift
  (THE LAKEHOUSE,            Lakehouse Storage: Delta · Iceberg · Hudi · S3 · ADLS · GCS
   medallion 🥉🥈🥇)          ★ TURGON LEAD LAYER
     ↓
Meaning, Governance,      → Semantic: dbt SL · Cube · AtScale · LookML
  & Trust                   Catalog & Governance: Alation · Collibra · Atlan · Purview   ★ TURGON LEAD
                            Quality & Observability: Monte Carlo · Great Expectations · Soda
     ↓
Consumption               → BI/Viz: Tableau · Power BI · Looker    |    ML/AI: MLflow · SageMaker · Vertex
```

- Detected tools show as filled chips in their lane; the app classifies a tool string into its layer via a **vendor→layer lookup** (seed from the reference image; store in `config.js`).
- **Gaps glow** (esp. Catalog & Governance / Quality) — that's where Turgon fits. Turgon's two lead layers (Lakehouse + Governance/Trust) are visually marked ★.
- This directly answers the Databricks question: if `platform` = Databricks, the Lakehouse lane is filled → suppress "we build your lakehouse," and the *gap* glows one layer down (Catalog & Governance + Quality) = Turgon's angle *on top of* Databricks.

### 6.2 View B — Turgon Service Grid (Ankur's 6 boxes — "what we sell them")

The exact 6-box grid from the all-hands. Highlight (blue, like Ankur's slide) the boxes Turgon leads for THIS account, driven by `turgon_fit_boxes`:

| | | | |
|---|---|---|---|
| Master Data Management | **Data Catalogs & Governance** ★ | Data Quality & Compliance | Data Security & Privacy |
| **Data Lake / Warehouse Setup & Management** ★ (spans) | | Data Migration (deprioritized as lead) | |

Default lit (lakehouse pivot): **Data Catalogs & Governance** + **Data Lake / Warehouse Setup & Management**. A box lights when (a) it's in `turgon_fit_boxes`, or (b) Phase 2: a signal maps to it.

### 6.3 View C — Own-the-IT Strategic Plane (Ankur's horiz/vert — "the land-and-expand vision")

The 2D plane. **X axis = "Living Infrastructure — Own the IT"** · **Y axis = "Automate the business."** L-shaped layout:

- Bottom row (X): **Data Infrastructure** → App Management → ERP Migration → Cloud Management / Migration
- Left column (Y, climbing): **Data Infrastructure** → Insights → Agentic Decisioning & Automation

Turgon **enters at Data Infrastructure (bottom-left)** — the foundation — and the narrative is climbing Y (Insights → Agentic) and owning X over time. Plot `strategic_plane.today` and the `expand_path`. This is the CIO-expansion story: own the substrate first, then grow into "own the IT."

> ⚠️ Views B and C are Ankur's real frameworks (from the all-hands slides). View A's vendor lists are seeded from the enterprise-data-stack reference — keep them in `config.js` so they're editable as tools evolve.

---

## 7. Command of the Message tab (AE-facing business case)

Renders §6 of the template as the AE hand-off artifact — the standardized case that makes AEs comfortable creating the first deal. Fields: The Situation · The Wedge · Before (pain) · Required Capability · Turgon Differentiator · Proof Points (flagged "confirm cleared-to-use") · After (value) · Suggested Next Step for AE.

**Auto-assembled header (the "war map"):** from the lit service-grid box(es) + top data-flow gap + the T1 persona who owns that layer → one line: *"Open on {gap}, lead with {T1 persona}, wedge = {lit box}."* One-click **export to a printable one-pager** hitting the [[feedback_account_research_gold_standard]] elements.

---

## 8. Implementation

- **MVP: single self-contained `index.html`** — vanilla JS + CSS, no build step. Loads one account MD file (paste-in or file-open), parses frontmatter + sections, renders the bar + tabs. Data edits persist to localStorage; export back to MD/JSON. Matches Albert's HTML-artifact workflow; trivially shareable.
- **Markdown parsing:** frontmatter (YAML) + H2 sectioning. Keep a tiny front-matter parser inline (no external deps for MVP).
- **`config.js`** holds: vendor→layer lookup (View A), the 6 service-grid boxes (View B), the plane axes/boxes (View C), competitive rules, talk-track hooks. All content editable without touching logic.
- **Graduation only:** port into SDR-World Flask as a per-account route with a multi-account index; wire the activity bar + tech-stack detection to HubSpot/Apollo. Do NOT start here.

---

## 9. Signals & "lit" logic (Phase 2)

Signals attach to service-grid boxes / data-flow layers and make them light up (like Ankur's blue highlights). Signal record: `{ type, source, date, strength 1–3, lights: ["catalog_governance"], evidence }`. Examples: new CDO/VP Data hire → lights all (buying window); "Data Governance Lead" req → lights Catalog & Governance; AI-initiative press → lights Quality + Governance (AI-ready data); M&A → lights Migration + Source Systems. First-party pain quotes are strength 3 and always surface. This is MBO 3; do not build until the MVP proves out.

---

## 10. Build phases — **build Phase 1 only, then stop and test**

> ⚠️ Albert's known pattern is to over-build. This is scoped so the MVP closes the loop alone. **Ship Phase 1, run Clorox/Gojo through it, get Cary + Shauntle reaction, THEN decide on Phase 2.** Phases 2–3 are the path, not the ask.

**Phase 1 — MVP (build this):**
- Account header + Activity Bar (from frontmatter)
- 5 tabs rendering from the MD file, with visible "unknown/to-confirm" placeholders
- Tech Stack **View A (data-flow stack)** with manual tool entry + gap highlighting + vendor→layer lookup
- Command of the Message tab + printable one-pager export
- Load/parse one MD file; edit; export back to MD/JSON; localStorage
- Seed with Clorox/Gojo as the worked example

**Phase 2 — richer Tech Stack + signals (only if MVP proves useful):**
- Tech Stack **Views B (6-box grid) + C (Own-the-IT plane)**
- Signal entry + lit-box engine + auto war-map ranking

**Phase 3 — integration (only if scaling):**
- Live activity bar (HubSpot/tracker), tech-stack auto-detection (Apollo/enrichment)
- SDR-World multi-account dashboard

---

## 11. Decisions & open items

**Decided (2026-07-01):**
1. ✅ **Tech Stack MVP lead view = View A (data-flow stack).** Views B (6-box grid) + C (Own-the-IT plane) are Phase 2.
2. ✅ **One MD file per account, in the AE's existing vault account folder** (e.g. `People-Management/Cary/Accounts/Clorox/`). Reuses vault structure; no new store.

**Still open:**
3. **Activity data source for MVP** — manual frontmatter now; the new meeting tracker should feed it later (fields already match). Confirm when the tracker's live.
4. **BU tab depth** — MVP treats Business Units as persona-ladder + BU tag. Decide later whether you want a true org-chart view or if the ladder is enough.

---

*Spec v2 — 2026-07-01. Supersedes v1. Update as Clorox/Gojo runs through the MVP.*
