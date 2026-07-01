# Account Case Template

Standardized per-account workspace for Turgon AEs and BDRs. **One markdown file per account** → rendered in a five-tab workspace (Research · Intel · Tech Stack · Business Units · Command of the Message).

## Workflow (pull → inject → fill → view)

```
1. Pull template from GitHub
2. Gather account context (calls, HubSpot, research, contacts)
3. Run fill skill → produces *-Account-Case.md
4. Open workspace → load filled MD → skim / edit / export
```

### Step 1 — Get the repo

```bash
git clone <repo-url> Account-Case-Template
cd Account-Case-Template
```

Or `git pull` if you already have it.

### Step 2 — Gather context

Collect whatever exists for the account:

| Source | What to grab |
|---|---|
| Vault brief | `People-Management/*/Accounts/` or `Account-Research/` |
| Call notes | Gong, HubSpot, vault call intel |
| HubSpot | Activity counts, meeting history |
| Contacts | CSV, LinkedIn brief, Apollo export |
| Public | Earnings, press, job posts |

See `fill/context-input.example.md` for a paste-ready bundle format.

### Step 3 — Fill the template

In Cursor, invoke the fill skill:

```
Read fill/fill-account-case.md and fill an account case for [ACCOUNT].

AE: [name]
BDR: [name]

Context:
[paste your context bundle]

Output to examples/[slug]-Account-Case.md
```

The skill reads:
- `Account Research & Business Case Template.md` (blank schema)
- `fill/context-schema.md` (field mapping)
- `examples/Clorox-Account-Case.md` (gold standard reference)

**Save to vault (recommended):**
`People-Management/{AE}/Accounts/{Account}/{Slug}-Account-Case.md`

### Step 4 — View in workspace

```bash
python3 -m http.server 8765
```

Open [http://localhost:8765/index.html](http://localhost:8765/index.html)

- Seed loads automatically (Clorox example), or
- Click **Load file** → select your filled `*-Account-Case.md`, or
- Click **New from template** → blank starter, or
- **Paste MD** if you copied output from Cursor

---

## Repo layout

```
Account-Case-Template/
├── README.md                                      ← you are here
├── Account Research & Business Case Template.md   ← blank template (do not fill manually long-term)
├── index.html + config.js                         ← workspace renderer
├── fill/
│   ├── fill-account-case.md                       ← Cursor/Claude fill skill
│   ├── context-schema.md                          ← context → field mapping
│   └── context-input.example.md                 ← paste format for context bundle
├── examples/
│   └── Clorox-Account-Case.md                     ← gold standard filled output
└── Account-Case-Template-Spec.md                  ← full build spec (v2)
```

---

## What the workspace shows

| UI area | Driven by |
|---|---|
| Activity bar | `activity` in frontmatter (HubSpot / manual) |
| Research tab | §1, §3, §5 sections |
| Intel tab | Pain hypothesis, first-party quotes, open items |
| Tech Stack tab | `tech_stack` frontmatter → data-flow lanes + gaps |
| Business Units tab | `personas` frontmatter + coverage section |
| Command of the Message | §6 business case + auto war-map line |
| Export | MD / JSON download; print one-pager from CoM tab |

Empty fields show as **⬜ unknown / to confirm** — gaps are intentional.

---

## Roles

| Role | Does |
|---|---|
| **BDR** | Gathers context, runs fill skill, maintains personas + intel, updates activity |
| **AE** | Reads CoM tab, uses war-map line, picks up at qualified stage |
| **Enablement** | Maintains template, fill skill, gold standard example |

---

## Reference account

**Clorox / GOJO** — `examples/Clorox-Account-Case.md`

Canonical depth per [[feedback_account_research_gold_standard]]: multi-source intel, T1/T1.5/T2 split, scoped wedge, competitive angle, timing signals, multi-thread plan, open items.

---

## Phases

| Phase | Status | What |
|---|---|---|
| **1** | Done | Workspace renderer + template + Clorox seed |
| **1.5** | Done | Fill contract + skill + README (this) |
| **2** | Not started | 6-box grid, Own-the-IT plane, signal lit-boxes |
| **3** | Not started | SDR-World integration, live HubSpot |

Run Clorox/Gojo through fill + workspace with Cary + Shauntle before Phase 2.

---

## Positioning (encode in all fills)

Turgon lead offer = **governed lakehouse + catalog + governance, built AND run**. We work the **data substrate** — map / clean / govern / reconcile. Not runtime, SRE, or agent ops.
