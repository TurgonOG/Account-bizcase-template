---
account: "Clorox / GOJO"
domain: "thecloroxcompany.com"
assigned_ae: "Matthew"
owned_by: "Albert"
revenue_band: "$5B+"
last_updated: "2026-07-01"
fill_source: "fill-skill test — vault brief + turgon-accounts + HubSpot"

activity:
  calls: 16
  emails: 22
  meetings_booked: 1
  meetings_held: 1
  contacts_touched: 12

tech_stack:
  source_systems: ["SAP S/4HANA Cloud", "SAP ECC", "JD Edwards", "QAD", "Salesforce"]
  ingestion: []
  platform: ["Databricks", "SAP Datasphere"]
  lakehouse_storage: []
  semantic_layer: []
  catalog_governance: ["Stibo MDM"]
  data_quality: []
  bi_viz: []
  ml_ai: ["Azure OpenAI"]
  confidence:
    platform: "E"
    catalog_governance: "C"

turgon_fit_boxes: ["catalog_governance", "lakehouse_wh"]

strategic_plane:
  today: "data_infrastructure"
  entry: "data_infrastructure"
  expand_path: ["insights", "agentic"]

personas:
  - { name: "Chau Banks", title: "SVP & Chief Information & Data Officer", tier: "T1", owner: "Albert", status: "active", bu: "Enterprise Data" }
  - { name: "Jose Urquijo", title: "VP, CTO & Enterprise Architect", tier: "T1", owner: "Albert", status: "active", bu: "Enterprise Data" }
  - { name: "Jim Weitzel", title: "VP Information Technology", tier: "T1", owner: "Albert", status: "active", bu: "Enterprise Data" }
  - { name: "Andreas Nguyen", title: "VP, Enterprise Data Strategy & Operations", tier: "T1", owner: "Albert", status: "DNC", bu: "Enterprise Data" }
  - { name: "Yash Chandaka", title: "Director, Enterprise Data Architecture", tier: "T1.5", owner: "Albert", status: "connected", bu: "Enterprise Data" }
  - { name: "Brian Butterfield", title: "Strategic Projects Sr. Director (ex-GOJO)", tier: "T1.5", owner: "Albert", status: "meeting_held", bu: "GOJO Integration" }
  - { name: "Brian Carr", title: "VP IT, Clorox Purell (ex-GOJO)", tier: "T1.5", owner: "Albert", status: "active", bu: "GOJO Integration" }
  - { name: "Chas Eberhardt", title: "Enterprise Data Director (GOJO)", tier: "T1.5", owner: "Albert", status: "DNC", bu: "GOJO Integration" }
  - { name: "Marcus Brubaker", title: "Manager, Data Architecture", tier: "T2", owner: "Caden", status: "connected", bu: "Enterprise Data" }
  - { name: "Ramesh Ponaganti", title: "Associate Director, Data Engineering", tier: "T2", owner: "Caden", status: "sent connect", bu: "Enterprise Data" }
  - { name: "Tom Brylla", title: "Data Architect (GOJO)", tier: "T2", owner: "Caden", status: "sent connect", bu: "GOJO Integration" }
  - { name: "Jamshed Jahangir", title: "Integration & Hyperautomation Architect", tier: "T2", owner: "Caden", status: "sent connect", bu: "Enterprise Data" }
  - { name: "Tariq Rauf", title: "Enterprise Data / Solution Architect", tier: "T2", owner: "Caden", status: "DNC", bu: "Enterprise Data" }

competitive:
  detected: ["Databricks", "Accenture GSI"]
  angle: "Databricks present — lakehouse lane filled. Lead with catalog/governance gap on GOJO side. Complement GSI, don't displace."
---

## §1 Executive Summary (Company Snapshot)

| Field | Detail |
|---|---|
| Company | Clorox / GOJO (Clorox Purell) [Public] |
| Industry | Consumer goods · healthcare · B2B hygiene [Public] |
| HQ | Oakland, CA · Akron, OH [Public] |
| Employees | Clorox ~8,700 · GOJO ~2,700 [Public] |
| Revenue | Clorox ~$7B (NYSE: CLX) [Public] |
| Ownership | Public (NYSE: CLX) [Public] |
| Recent news | $2.25B GOJO acquisition closed Apr 1 2026; Clorox completed $580M S/4HANA migration Jan 2026 [Public] |
| Strategic themes | Acquisition integration · ERP migration · AI push (Azure OpenAI) · synergy/cost pressure [Public] |

## §3 Modernization Signals

- **Platform migration underway** — 3-ERP → S/4HANA [Public]
- **Recent acquisitions** — GOJO ($2.25B, closed Apr 1 2026) [Public]
- **Cloud transformation** — Azure (Clorox) [Public]
- **AI / agent initiative** — Azure OpenAI in use; AI roadmap on combined data [Public]
- **Cost pressure** — Synergy / Q2 guidance pressure [Public]
- **Databricks expansion** — Databricks present (Clorox); Snowflake not confirmed [E]

## §5 Job Market Intelligence

| Field | Detail |
|---|---|
| Open roles (90d) | ⬜ unknown / to confirm |
| Department hiring heavily | ⬜ unknown / to confirm |
| Hiring inference | ⬜ unknown / to confirm |
| Notable titles | ⬜ unknown / to confirm |

## §4 Pain Hypothesis (Turgon Angle)

**Likely constraints:**
- Schema misalignment — 3 ERPs (ECC/JDE/QAD) → S/4HANA, different data models [Implied]
- Cross-system reconciliation — post-M&A master-data conflict; no shared MDM on GOJO side [Implied]
- Legacy data trapped — JD Edwards + QAD on GOJO side [Public]
- SI fatigue — Clorox just lived a $580M, 5-year S/4HANA migration [Public]

**Trigger:** M&A integration + hard Sept 2026 deadline + synergy-realization pressure [Public]

**Where Turgon fits:** Governed catalog + data map over the combined estate — schema mapping + ontology in 4–6 wks; complement the GSI migration program [Implied]

## First-Party Call Intel

> "We haven't even really scratched the surface as to what that plan looks like." — Brian Butterfield, Apr 9 call [Brian Butterfield]

> "The deal just closed last week." — Brian Butterfield, Apr 9 call [Brian Butterfield]

> "We couldn't really discuss much integration until last week." — Brian Butterfield, Apr 9 call [Brian Butterfield]

**Meeting held:** May 20 2026, 2PM CT — Brian Butterfield walked 3-ERP → S/4HANA schema-mapping approach; laddering to Chau Banks / Jim Weitzel [Brian Butterfield]

**Engaged contact:** Brian Butterfield (Strategic Projects Sr. Director, ex-GOJO SAP CoE) — day-to-day integration execution owner [HubSpot]

**Decision window:** Tech-stack decisions open mid-June after business-process work completes [Brian Butterfield]

## Open Items to Confirm

- [ ] Is the integration team staffed to build AND run the governed layer? [Implied]
- [ ] BI / self-service analytics stack on Clorox side [Implied]
- [ ] iPaaS / middleware layer for GOJO integration [Implied]
- [ ] Lakehouse / medallion architecture maturity beyond Databricks presence [Implied]

## §2 Technology Stack (Data & Integration Focus)

| Layer | Detected |
|---|---|
| ERP | Clorox: SAP S/4HANA Cloud · GOJO: SAP ECC + JD Edwards + QAD [Public] |
| CRM | Salesforce (both) [Public] |
| Data platform | Databricks (Clorox); SAP Datasphere / Business Data Cloud [E] |
| Cloud | Clorox: Azure · GOJO: AWS [Public] |
| Lakehouse / medallion | ⬜ unknown / to confirm |
| SI partner | GSI engaged — likely Accenture (ran Clorox's $580M program) [Implied] |
| Governance | Stibo MDM (Clorox); GOJO has no equivalent [C] |
| BI | ⬜ unknown / to confirm |

## §7 Account Coverage Strategy (Persona Ladder)

**Multi-thread plan:** Albert holds T1 buyers + champions; Caden dials T2 architects (Marcus, Ramesh, Tom, Jamshed) with Data Architect talktrack. Skip Tariq + Andreas (DNC). Surface refer-up to platform owner after architect conversations.

**Handoff:** Caden picks up T2. Met Brian Butterfield May 20 (ERP migration owner). Laddering up to Chau Banks (CDIO). [Albert]

## §6 Business Case for the AE

**The Situation**
Post-$2.25B GOJO acquisition, three GOJO ERPs must collapse onto Clorox's new S/4HANA by Sept 2026. Meeting held with migration owner (Brian Butterfield); laddering to Clorox data leadership (Chau Banks). GSI already engaged — we complement. [HubSpot]

**The Wedge**
Governed catalog + data map over the combined Clorox/GOJO estate — 4–6 week POV on GOJO-side catalog/governance gap (no MDM equivalent to Stibo). Complement GSI migration; don't displace. [Albert]

**Before (pain)**
GOJO has no MDM/catalog equivalent to Clorox's Stibo; three ERP data models must reconcile before synergy lands. Chau Banks just survived a $580M, 5-year S/4HANA migration — won't want GOJO integration to repeat that timeline. [Brian Butterfield]

**Required Capability**
A validated data map / governed layer between the sources and S/4HANA, built fast, before the GSI's migration phase. [Implied]

**Turgon Differentiator**
Agents lead, humans unblock — schema mapping + ontology in 4–6 wks vs an 18–24 mo GSI program; kept in their environment. [Albert]

**Proof Points** *(confirm cleared-to-use)*
- Penguin — multi-system SAP → Snowflake, 2-wk POV
- McCarthy Tire — 5 wks, 70% savings
- Western Digital — 100 systems

**After (value)**
Synergy lands year 2 not year 3; trusted data foundation for the AI roadmap. [Implied]

**Suggested Next Step for AE**
POV scoping on GOJO ECC → S/4HANA schema mapping; intro to Chau Banks / Jim Weitzel. Meeting held with Brian — wedge: accelerate schema mapping as specialist sub to GSI. [Albert]

## Sources / Links

- Clorox investor relations, Q2 2026 earnings [Public]
- GOJO acquisition press release, Apr 1 2026 [Public]
- HubSpot activity log [HubSpot]
- Brian Butterfield call notes, Apr 9 + May 20 2026 [Brian Butterfield]
- Clorox-Gojo Account Brief.md (vault) [Albert]
- turgon-accounts/accounts/clorox-gojo.md [Albert]
- fill/tests/clorox-gojo-context.md — fill test bundle, 2026-07-01 [Albert]
