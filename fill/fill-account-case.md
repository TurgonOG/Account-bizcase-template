# Skill: Fill Account Case from Context

Use this prompt in Cursor (or Claude Code) to turn injected account context into a filled `*-Account-Case.md` file ready for the Account Case Workspace.

---

## When to use

- New account: BDR/AE has research, call notes, HubSpot data, or a legacy brief and needs a standardized account case
- Refresh: existing account intel updated — regenerate or patch the account case MD
- Handoff: BDR → AE needs a trusted, skimmable business case artifact

---

## Inputs (provide all that exist)

1. **Account name** and **assigned AE** / **BDR owner**
2. **Context bundle** — any combination of:
   - Vault account brief or research note
   - Call notes / transcripts
   - HubSpot activity summary or export
   - Contact CSV or LinkedIn brief
   - turgon-accounts `*.md` file
   - Pasted freeform intel
3. **Template** — read `Account Research & Business Case Template.md` from this repo
4. **Schema** — read `fill/context-schema.md` for field mapping rules
5. **Reference output** — read `examples/Clorox-Account-Case.md` for format and depth

---

## Instructions

You are filling the **Account Research & Business Case Template** for Turgon sales. Output a single markdown file that the Account Case Workspace (`index.html`) can load and render.

### Step 1 — Ingest context

Read all provided context. Triangulate when sources conflict — keep both views and note in Open Items. Do not invent facts.

### Step 2 — Map to schema

Follow `fill/context-schema.md` exactly:

- Fill **YAML frontmatter** (activity, tech_stack, personas, competitive, turgon_fit_boxes)
- Fill **all H2 body sections** with source-tagged prose
- Classify detected tools into `tech_stack` layers using `config.js` vendor names where possible

### Step 3 — Apply Turgon positioning

- **Lead offer:** governed lakehouse + catalog + governance, built AND run
- **NOT lead:** runtime, SRE, observability, agent ops; de-emphasize ERP migration as opener
- **If Databricks/Snowflake present:** lakehouse lane filled → lead catalog/governance + quality gaps
- **If GSI engaged:** complement, don't displace

### Step 4 — Tier contacts correctly

- **T1** — economic buyer (VP+, budget authority): CDO, VP Data, CIO, CTO
- **T1.5** — champion (Director+, hands-on owner): Director Data Architecture, migration owner
- **T2** — technical influencer (Architect, Manager, IC): data architects, engineers

Minimum 3 contacts. Flag DNC contacts. Assign BDR owner per contact.

### Step 5 — Write Command of the Message

The AE hand-off artifact. Must include:
- Specific **wedge** (e.g. "4–6 week schema mapping POV") — not generic services
- **Before/After** in buyer language where first-party quotes exist
- **Proof points** from industry match (Manufacturing/SAP → Penguin; speed → McCarthy Tire; scale → Western Digital)
- **Next step** the AE can execute this week

### Step 6 — Mark unknowns

Any field without evidence → `⬜ unknown / to confirm` in prose, empty array in frontmatter, or Open Items checkbox. The workspace shows gaps intentionally — this is research-compounding behavior.

### Step 7 — Output

Write the filled file to:

```
People-Management/{AE}/Accounts/{Account}/{Account-Slug}-Account-Case.md
```

Or if working only in this repo:

```
examples/{Account-Slug}-Account-Case.md
```

**Do not** modify `Account Research & Business Case Template.md` (keep blank for reuse).

---

## Output format rules

```yaml
# Frontmatter: valid YAML only
personas:
  - { name: "Jane Doe", title: "VP Data", tier: "T1", owner: "Albert", status: "not_contacted", bu: "Enterprise Data" }

tech_stack:
  platform: ["Databricks"]
  catalog_governance: []   # empty = gap in viz
  confidence:
    platform: "E"
```

```markdown
## §1 Executive Summary (Company Snapshot)

| Field | Detail |
|---|---|
| Company | Acme Corp [Public] |

## First-Party Call Intel

> "Exact quote from call." — Contact Name, date [Contact Name]
```

---

## Quality bar (gold standard)

Match depth and structure of `examples/Clorox-Account-Case.md`:

1. Multi-source intel pull with source tags
2. Contact stratification T1 / T1.5 / T2 with reasoning
3. Scoped wedge product — not "sell integration"
4. Competitive landscape — who else is engaged
5. Timing signals tied to outreach angle
6. Multi-thread plan with owner split
7. Risk / open items explicit
8. CoM an AE can hand to leadership without rewriting

---

## Example invocation (Cursor)

```
Fill an account case for [ACCOUNT NAME].

AE: [name]
BDR: [name]

Context:
[paste vault brief, call notes, HubSpot summary, contacts CSV, or freeform intel]

Use Account Research & Business Case Template.md, fill/context-schema.md,
and examples/Clorox-Account-Case.md as references. Write output to
examples/[slug]-Account-Case.md
```

---

## After fill — view in workspace

```bash
cd Account-Case-Template
python3 -m http.server 8765
# Open http://localhost:8765/index.html
# Load file → select the filled *-Account-Case.md
```

Or use **Load file** in the app if opened directly.
