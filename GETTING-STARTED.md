# Getting Started (non-coder guide)

## See the app right now

**Easiest (double-click):** open `Start Workspace.command` in this folder. It starts the server and opens your browser.

Or manually:

1. Open **Terminal** (or ask Cursor to run this):
   ```bash
   cd ~/Desktop/Turgon/Experiments/Account-Case-Template
   python3 -m http.server 8765
   ```

2. Open your browser to:
   **http://localhost:8765/index.html**

3. Click **Load example** — you'll see the filled Clorox / GOJO account case.

That's it. No install, no coding.

---

## What you're looking at

| Button | What it does |
|---|---|
| **Load example** | Shows Clorox/Gojo (gold standard filled case) |
| **New from template** | Shows blank template with "unknown" placeholders |
| **Load file** | Open any `*-Account-Case.md` file from disk |
| **Paste MD** | Paste markdown copied from Cursor after a fill |

Click the tabs: **Research · Intel · Tech Stack · Business Units · Command of the Message**

---

## How filling works (your workflow)

You don't fill the template by hand. You use Cursor:

1. Gather context (call notes, HubSpot, vault brief)
2. Tell Cursor: *"Read fill/fill-account-case.md and fill an account case for [Company]"*
3. Paste your context
4. Cursor writes a `*-Account-Case.md` file
5. Load that file in the workspace (step 3 above)

See `fill/context-input.example.md` for what to paste.

---

## Git: should you commit and push?

**Yes, commit** — think of it as "save my work" on your computer.

**Push** — think of it as "upload to GitHub so the team can pull it." You need a GitHub repo URL first (this project doesn't have one set up yet).

### When to commit

Commit after each meaningful chunk:
- Phase 1 workspace built ✓
- Phase 1.5 fill skill added ✓
- Clorox test refreshed ✓

Ask Cursor: *"Commit these changes with message: [what you did]"*

### When to push

Push when:
1. Someone created a GitHub repo for this project
2. You want Cary, Shauntle, or BDRs to `git pull` the latest template

Until then, commit locally is enough — your work is saved on your Mac.

### To set up GitHub (one time)

1. Create a new repo on github.com (e.g. `account-case-template`)
2. Ask Cursor to run:
   ```bash
   git remote add origin https://github.com/YOUR-ORG/account-case-template.git
   git push -u origin cursor/account-case-workspace-mvp
   ```

---

## Watching it evolve

Keep the server running. After each build session:
1. Refresh the browser (`Cmd+R`)
2. Click **Load example** or **Load file** to see changes

You'll see gaps (`⬜ unknown`), tech stack lanes light up, and the war-map line update as the filled MD gets richer.
