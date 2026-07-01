# Fill Test — Clorox / GOJO (context bundle)

This is the context injected for the fill-skill test on 2026-07-01.
Sources: vault brief, turgon-accounts, HubSpot activity.

---

## Account metadata

- **Account:** Clorox / GOJO
- **Domain:** thecloroxcompany.com
- **AE:** Matthew
- **BDR:** Albert (T1/T1.5), Caden (T2)

---

## HubSpot / activity

```
contacts_touched: 12
calls: 16
emails: 22
meetings_booked: 1
meetings_held: 1
stage: S1
synced: 2026-06-29
```

---

## First-party call intel

**Apr 9 2026 — Brian Butterfield (cold call)**
- "The deal just closed last week"
- "We couldn't really discuss much integration until last week"
- "We haven't even really scratched the surface as to what that plan looks like"
- Asked follow-up: "Try me in another month" (mid-May)

**May 20 2026 — Meeting held, 2PM CT**
- Walked 3-ERP → S/4HANA schema-mapping approach
- Brian is day-to-day ERP migration execution owner (ex-GOJO SAP CoE leader)

---

## Tech stack (triangulated)

**Clorox:** SAP S/4HANA Cloud (Jan 2026), Databricks, Azure, Azure OpenAI, Stibo MDM, Salesforce, SAP Datasphere

**GOJO:** SAP ECC, JD Edwards, QAD, Salesforce, AWS — no MDM equivalent

**GSI:** Likely Accenture (ran Clorox $580M S/4HANA program)

---

## Key contacts (tier split)

| Tier | Name | Title | Owner | Status |
|---|---|---|---|---|
| T1 | Chau Banks | SVP & CDIO | Albert | active |
| T1 | Jose Urquijo | VP CTO & Enterprise Architect | Albert | active |
| T1 | Jim Weitzel | VP IT | Albert | active |
| T1.5 | Brian Butterfield | Strategic Projects Sr. Director | Albert | meeting_held |
| T1.5 | Yash Chandaka | Director, Enterprise Data Architecture | Albert | connected |
| T2 | Marcus Brubaker | Manager, Data Architecture | Caden | connected |

(Full list in output file personas frontmatter)

---

## Competitive / positioning

- Databricks present on Clorox side → lead catalog/governance gap on GOJO side
- GSI engaged → complement, don't displace
- Sept 2026 hard deadline for GOJO ERP rationalization

---

## Fill output

→ `examples/Clorox-Account-Case.md`
