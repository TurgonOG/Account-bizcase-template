# Example Context Bundle (paste into fill skill)

Copy this structure when invoking `fill/fill-account-case.md`. Replace placeholders with real account data.

---

## Account metadata

- **Account:** Acme Manufacturing
- **Domain:** acme.com
- **AE:** Cary
- **BDR:** Albert
- **Date:** 2026-07-01

---

## HubSpot / activity summary

```
contacts_touched: 8
calls: 5
emails: 12
meetings_booked: 1
meetings_held: 0
stage: S1
```

---

## Call notes (first-party — highest priority)

```
2026-06-15 — Cold call with Jane Doe, VP Data Platform
- Said: "We're drowning in spreadsheets for lineage — nothing is cataloged."
- Receptive to follow-up in 2 weeks
- Stack mentioned: Snowflake, SAP ECC, Power BI
```

---

## Contact list

```
tier | name | title | owner | status | email | notes
T1 | Jane Doe | VP Data Platform | Albert | connected | jane@acme.com | Economic buyer
T2 | Bob Smith | Data Architect | Caden | sent connect | bob@acme.com | Technical champion
```

---

## Public research (paste or summarize)

```
- $2B revenue, industrial manufacturing, public (NYSE: ACM)
- Recent: announced cloud data platform initiative Q1 2026 earnings call
- Job posts: hiring "Data Governance Lead" (LinkedIn, May 2026)
- Tech signals: Snowflake mentioned in earnings; SAP ECC legacy
```

---

## Freeform / AE notes (optional)

```
Matt wants a wedge on catalog/governance before we go upstream to Jane.
No GSI confirmed yet. Competitor angle: might build in-house.
```

---

## Instructions to agent

Fill `Account Research & Business Case Template.md` per `fill/context-schema.md`.
Output: `examples/Acme-Account-Case.md`
Reference: `examples/Clorox-Account-Case.md`
