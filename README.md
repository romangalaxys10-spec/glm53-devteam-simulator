<div align="center">

# 🤖 DevTeam Simulator

### Watch an AI team ship a feature — kanban moving, log streaming, story points burning down

**[🔴 LIVE DEMO](https://glm53-devteam-simulator.vercel.app)** · **[📖 The real sprint it replays](https://github.com/romangalaxys10-spec/glm53-3d-penthouse-virtual-tour)**

*Built with GLM-5.3 by a Z.ai Ambassador.*

</div>

---

## 🎬 The Premise

Agentic coding isn't one prompt and one answer — it's a *process*: plan, implement, review, verify. The DevTeam Simulator replays a real sprint as if an AI team ran it:

- **🧭 Planner** breaks the brief into tickets
- **⌨️ Coder** implements — lighting presets, photo mode, monorepo restructure
- **🔍 Reviewer** catches the Vercel incident and hardens the build
- **🧪 QA** verifies zero console errors and ships the docs

Press **▶ play the sprint** and watch tickets flow backlog → in progress → done, the activity log narrating every move, story points burning down in real time. Speed controls up to 4× if you're impatient.

## 🧠 The Sprint Is Real

Every ticket on this board happened. This is a **paced replay of the actual work history** of [glm53-3d-penthouse-virtual-tour](https://github.com/romangalaxys10-spec/glm53-3d-penthouse-virtual-tour):

| Ticket | Real commit |
|---|---|
| FEAT-001…004 (lighting, photo mode, dossiers, perf monitor) | `0b4b053` |
| CHORE-005 monorepo restructure (101 files) | `4729708` |
| BUG-006 npm Invalid Version (24 broken sharp entries) | `2c12edb` |
| BUG-007 Vercel build hardening | `d42144c` / `3b91d49` |
| REVIEW-008 + DOCS-009 story README + docs | `1720669` → `4b15bf3` |

**One model, four hats.** The agents are role labels for the kinds of work GLM-5.3 performed across that 36-hour sprint — labeled honestly right on the page.

## 🎮 60 Seconds to Impress

1. Press **▶ play**. Watch the Planner speak first, then tickets start moving.
2. At ~5.6s the Reviewer freezes the board: *"npm Invalid Version — 24 broken sharp entries. Repair, don't regenerate."*
3. Speed to 4× and watch the story points burn 37/37.
4. Hover the team roster — the working agent glows.

## 🚀 Run Locally

```bash
bun install && bun run dev
# or: npm install && npm run dev
```

The sprint data lives in `src/data/devteam-tickets.json` — swap in your own ticket history (from GitHub issues, Linear, Jira exports) and the board replays yours.

## 🙏 Credits

- Sprint replay engine, kanban UI: **GLM-5.3** (Z.ai)
- Curated by [Roman](https://github.com/romangalaxys10-spec) — Z.ai Ambassador
- MIT license

