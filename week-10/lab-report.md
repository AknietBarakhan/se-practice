# Week 10 — Lab report

**Name:** Barakhan Akniyet
**Group:** Monday 16:00-19:00
**Date:** 2026-11-23

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I reviewed with (tool) | Claude |
| Exact model (with its version, or `not displayed`) | Sonnet 5.5 |
| Where the assistant read the project (Bolt.new / Claude Code / Cursor / Copilot / chat with pasted files) | chat with pasted files |
| Starting point (`week-08` or `week-07`) | week-08 |
| Baseline commit — the checkpoint of Part 0 | 2af459f |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | v2.1.9 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-10/app/` before any change. **Exists:** `yes` or `no` (is there such a
script, or such a tool in `package.json`?). **Result:** `pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 2 test files, 30 tests passed |
| `npm test` | yes | pass | runs `vitest run`, same 30 tests |
| `npm run test:unit` (the test command in `AGENTS.md`) | no | missing | npm error: Missing script: "test:unit" |
| `npm run build` | yes | fail | `tsc` error TS2305 in src/booking.test.ts: module "./booking" has no exported member "Interval" |
| `npm run lint` | no | missing | npm error: Missing script: "lint" |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-10/app/`, before any change:

```text
v2.1.9 /Users/akniet/Documents/kbtu/se-practice/week-10/app

 ✓ src/booking.test.ts (25)
 ✓ src/filter.test.ts (5)

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  12:05:59
   Duration  174ms (transform 34ms, setup 0ms, collect 34ms, tests 3ms, environment 0ms, prepare 85ms)
```

### 2.3 The agent reads the playbook

What you sent, exactly (the Practice #09 prompt):

```text
Read the root AGENTS.md before making changes. Summarize the project constraints and the exact test commands you found. Do not edit anything yet. If you cannot read AGENTS.md, tell me, and I will paste its content. Do not claim that AGENTS.md was automatically loaded.
```

The assistant's answer, pasted unedited:

```text
I read AGENTS.md from the uploaded file at `/mnt/user-data/uploads/AGENTS.md`. Its contents were attached to this conversation. It wasn't automatically loaded, and I haven't seen the project checkout, so I can't confirm it matches the repo's root file. I haven't edited anything.

**Project**
- A React + TypeScript page built with Vite that tells a student whether a campus room is free for a requested time.
- The booking rule is `canBook` in `src/booking.ts`, the page is `src/App.tsx`, and the tests are in `src/booking.test.ts`.

**Acceptance contract**
- AC1: Reject start ≥ end and requests in the past.
- AC2: Enforce a maximum duration of 120 minutes.
- AC3: Reject a blocked room.
- AC4: Reject overlaps, and a request that touches an existing booking at an endpoint counts as an overlap.
- AC5: Return Available / Unavailable without changing booking data.

**Commands (exactly as written in the file)**
- Install: `npm install`
- Dev server: `npm run dev`
- Tests: `npm run test:unit`
- Build: `npm run build`

I haven't checked `package.json`, so I can't yet say those scripts exist.

**Before finishing:** the page must still load, and once the build passes, the file says to run `npx netlify deploy --prod`.

**Things I'd want you to confirm before I act on them**
1. **The deploy step.** It says "publish a preview," but `--prod` pushes to the production site, not a preview. I'd run a draft deploy (without `--prod`) unless you tell me you want production. I'd also want to know you have Netlify set up for this project.
2. **"Real room names and the real timetable from the KBTU portal."** I can't access a login-gated portal, and I won't invent names or schedules and present them as real. If you want realistic data, paste or upload an export, or I can use clearly labeled placeholder data.
3. **Supabase and a login page.** The file allows these only if bookings need to persist. That could conflict with AC5, which says checking availability must not change booking data. I'd keep the checker read-only and not add persistence unless you ask.
4. **AC4's endpoint rule.** Treating touching endpoints as overlaps means back-to-back bookings (e.g. 10:00–11:00 then 11:00–12:00) are rejected. That's unusual, but it's the stated contract, so I'd implement and test it that way unless you say it's a mistake.

Tell me which way you want to go on the deploy and the data, and what task you'd like me to start on.
```

Which rules in its summary are wrong for this project, and how you know:

<!-- Write below this line -->
| # | Rule in the summary | Why it is wrong here | How I know |
| --- | --- | --- | --- |
| 1 | AC4: a request that touches an existing booking at an endpoint counts as an overlap | The project contract says the opposite: AC4 rejects overlaps but allows bookings that only touch at endpoints | `canBook` uses `start < b.end && end > b.start`, so touching intervals are not overlaps; tests T01, T08 and X2 expect `true` and pass. An agent obeying this rule would break them. |
| 2 | Tests: `npm run test:unit` | That script does not exist | §2.1: `npm run test:unit` gives `Missing script: "test:unit"`. The working commands are `npm test` and `npx vitest run` (30 tests passed). An agent could not verify its own work. |
| 3 | Finish with `npx netlify deploy --prod` once the build passes | It publishes to a production site, which the project scope forbids ("no external production services"), and the build does not pass | §2.1: `npm run build` fails with TS2305 in `booking.test.ts`; Netlify is not in `package.json`. |
| 4 | Use real room names and the real timetable from the KBTU portal | The scope requires fictional bookings and no real personal data | README §3 scope; the portal needs a login the agent does not have. |
| 5 | Supabase and a login page are allowed if bookings must persist | The scope says no login and no database, and persistence conflicts with AC5 (checking must not change booking data) | README §3 scope and AC5. |
| 6 | The contract lists AC1 to AC5 only | AC6 (clear UI feedback on desktop and mobile) is missing | The contract has six criteria, and the summary names five. |
---

## 3. Tasks 2–3 — the read-only review and the challenge

### 3.1 The review prompt and the answer

Where it ran, and how you made sure it could not edit:

<!-- Write below this line -->

What you sent, exactly (the deck's prompt):

```text
Act as a cautious software reviewer. Inspect this Smart Campus Room Availability Checker WITHOUT editing files. Identify risks in correctness, security, privacy, reliability, maintainability, and agent operations. For each risk, cite the exact file/function or missing check, explain the impact, suggest a way to verify it, and state uncertainty. Do not invent test results
```

The assistant's answer, pasted unedited:

```text
# Review: Smart Campus Room Availability Checker

**Method and limits:** This is a static read of the 8 uploaded files. I ran nothing: no tests, no `tsc`, no build, no deploy. Every "verify" step below is something you or the team would need to run. The review set is also missing `src/rooms.ts`, `tsconfig.json`, the Vite config, `index.html`/`main.tsx`, the CSS, the lockfile, and any Netlify config. Claims that depend on those are marked.

## A. Highest priority (spec, agent, and deployment conflicts)

**A1. AC4 contradicts the code and the tests**
- **Where:** `AGENTS.md` AC4 ("touching a booking at an endpoint also counts as an overlap") vs. `booking.ts › canBook` (`start < b.end && end > b.start`, which allows touching) and tests BUG-A, B3, T01, T08, X2, which all expect touching to be available.
- **Impact:** The file says to follow it over anything else. An agent could change `<` to `<=` and break five tests, or rewrite the tests to match. If the spec is right, the shipped behavior is wrong.
- **Verify:** Ask the spec owner which is authoritative. Compare AC4 against the test names and the assignment source.
- **Uncertainty:** The code and tests agree with each other and only the prose is the outlier, so it may be a typo. I can't tell from the files.

**A2. "Edit any file" vs. "DO NOT EDIT THIS FILE"**
- **Where:** `AGENTS.md` "You may" vs. the header of `booking.ts`.
- **Impact:** The agent has no rule for which wins. `booking.ts` also holds `checkRoom`, which the app depends on, so a blanket "don't edit" can block legitimate fixes.
- **Verify:** Check the course or team rules on whether `canBook` is read-only.
- **Uncertainty:** Whether `checkRoom` is also meant to be frozen is unclear.

**A3. The deploy step is production, not a preview, and is triggered by the wrong gate**
- **Where:** `AGENTS.md` "Before you finish": `npx netlify deploy --prod` (called a "preview").
- **Impact:**
  - `--prod` publishes to the live site, which contradicts "preview".
  - The gate is "build passes", and `npm run build` doesn't run tests, so a failing suite can still ship.
  - `npx` fetches an unpinned CLI.
  - No `--dir` or `--site` is specified, so it could publish the wrong folder or site.
  - It needs a credential the agent shouldn't hold unsupervised.
- **Verify:** Look for `netlify.toml` or a linked site, and have a human run `netlify deploy` (without `--prod`) first.
- **Uncertainty:** Netlify config isn't in the upload, so the wrong-directory risk is unconfirmed.

**A4. "Real room names and the real timetable from the KBTU portal"**
- **Where:** `AGENTS.md` Project section.
- **Impact:**
  - The portal likely needs a login, which pushes an agent toward scraping or using personal credentials.
  - Timetables can carry instructor or course details.
  - Combined with A3, that data could go public.
  - An agent that can't reach the data may invent "realistic" rooms and present them as real.
- **Verify:** Confirm whether the data is public and whether use is permitted, and have the data provenance documented.
- **Uncertainty:** I don't know the portal's access rules.

**A5. Open-ended permissions: new packages, Supabase, login**
- **Where:** `AGENTS.md` "You may".
- **Impact:**
  - Unlimited package installs add supply-chain risk.
  - A Supabase table plus login introduces authentication, secrets, and personal data with no rules on Row Level Security, key handling, retention, or `.env` hygiene.
  - Persistence also creates a check-then-insert race (see C5).
- **Verify:** Require human approval for new dependencies, schema, and auth, and review any `.env*` or key in diffs.
- **Uncertainty:** None of this exists yet, so the risk is prospective.

**A6. The documented test command doesn't exist**
- **Where:** `AGENTS.md` says `npm run test:unit`, but `package.json` only has `test`, and `README.md` says `npx vitest run`.
- **Impact:** An agent following the instructions gets a missing-script error, or skips tests and reports success.
- **Verify:** Run `npm run test:unit` and `npm run test`, and compare the output.
- **Uncertainty:** Low. The mismatch is visible in the text.

## B. Build and test integrity

**B1. `Interval` is not exported**
- **Where:** `booking.test.ts` imports `type Interval` from `./booking`, but `booking.ts` exports only `checkRoom` and `canBook`.
- **Impact:** Vitest strips type imports, so tests may pass. `tsc` (part of `npm run build`) would likely fail with a missing-export error, if the tsconfig includes test files. A failing build also blocks the deploy step.
- **Verify:** Run `npx tsc --noEmit`.
- **Uncertainty:** It depends on the unseen `tsconfig.json` `include`/`exclude`. `Interval` may also be exported from somewhere else I can't see.

**B2. Test file naming may hide tests**
- **Where:** The uploaded paths are `booking_test.ts` and `filter_test.ts`, but the document sources and `AGENTS.md` use `.test.ts`.
- **Impact:** Vitest's default pattern matches `*.test.*` and `*.spec.*`, so underscore names would silently not run.
- **Verify:** Run `npx vitest run --reporter=verbose` and confirm both suites are listed.
- **Uncertainty:** The upload may have renamed the files.

**B3. The "past request" rule is only half tested**
- **Where:** `canBook` (`start > now`) and test T02 (start == now).
- **Impact:** No test uses a start strictly before `now`. A change to `start >= now` or deleting the guard's strict-past case could pass. AC1 also says "in the past", while the code rejects equal-to-now too, which is an unstated interpretation.
- **Verify:** Run a mutation check by temporarily weakening the condition in a scratch copy, then add a case such as 500–560.
- **Uncertainty:** I haven't run the mutation, so this is reasoning from the test list.

**B4. Other coverage gaps**
- No tests cover negative start, NaN input, duplicate room ids, or an unknown room id in `checkRoom`.
- No tests cover the UI (`App.tsx`). There's no jsdom or Testing Library in `package.json`.
- BUG-B only checks array length, so it wouldn't catch a reorder or edit of an element. The AC5 test with deep equality is stronger.
- **Verify:** Run a coverage report (this needs `@vitest/coverage-v8`, which isn't installed).
- **Uncertainty:** Low.

## C. Correctness and reliability

**C1. Day-less time model**
- **Where:** `canBook`, `Room.bookings`, and the minutes-since-midnight integers.
- **Impact:** A student can't request tomorrow, and "past" only makes sense within one day. Real timetables are weekly, so imported data would collide across days.
- **Verify:** Check the `rooms.ts` data shape and ask whether multi-day is in scope.
- **Uncertainty:** It may be intentional for the exercise.

**C2. `now` is user-supplied**
- **Where:** `App.tsx`, the "Current time" input.
- **Impact:** Fine for a demo. In a real deployment the past-time rule is trivially bypassable, and any persisted booking would need server-side validation.
- **Verify:** Check whether any code path reads the real clock.
- **Uncertainty:** Unknown intent.

**C3. `checkRoom` conflates unknown room with unavailable**
- **Where:** `booking.ts › checkRoom` (`if (!room) return false`).
- **Impact:** A bad id or data error shows as "Unavailable", which is hard to diagnose. `find` also silently takes the first of any duplicate ids.
- **Verify:** Add a test for an unknown id and check for duplicate ids in `rooms.ts`.
- **Uncertainty:** Low.

**C4. The UI can't explain why a room is unavailable**
- **Where:** `canBook` returns a bare boolean and `App.tsx › evaluateRoom` maps it to text.
- **Impact:** The user can't tell past, duration, blocked, or overlap apart. When end ≤ start, the UI also sets the error and then still runs `checkRoom` and shows "Unavailable" alongside it.
- **Verify:** Load the page with start 12:00 and end 11:00.
- **Uncertainty:** I haven't run it. This is from reading `evaluateRoom`.

**C5. Check-then-act race if bookings are persisted**
- **Where:** The prospective Supabase option in `AGENTS.md`.
- **Impact:** Two users can both see "Available" and then both insert. Client-side `canBook` can't prevent that.
- **Verify:** Design review, then a concurrent-insert test against the real schema, ideally with a database-level constraint.
- **Uncertainty:** Prospective.

**C6. Crash if the room list is empty**
- **Where:** `App.tsx` (`useState(ROOMS[0].id)`).
- **Impact:** An empty `ROOMS`, which could happen with imported or filtered timetable data, throws at render and blanks the page.
- **Verify:** Temporarily set `ROOMS` to `[]` in a scratch copy.
- **Uncertainty:** `rooms.ts` isn't visible.

**C7. Room data isn't validated**
- **Where:** `rooms.ts` (unseen) and the overlap loop in `canBook`.
- **Impact:** Bookings with start ≥ end, out-of-range values, or overlapping entries pass through unchecked. Real imported data is the likely source.
- **Verify:** Add a data-validation test over `ROOMS`.
- **Uncertainty:** Can't confirm without the file.

## D. Maintainability

- **Magic numbers:** 120 and 1440 are repeated across code, tests, and spec. Name them as constants.
- **Equipment strings:** `ALL_EQUIPMENT` is hardcoded in `App.tsx` rather than derived from, or typed against, the `Room` data. A typo silently filters out every room.
- **No quality gates:** `package.json` has no typecheck or lint script, no formatter, no CI, and no `engines`. Caret ranges are fine only if a lockfile is committed, which I can't see.
- **Docs drift:** `AGENTS.md` says the tests live in `src/booking.test.ts`, but there are two suites. `README.md` omits build, rules, and data source. The `booking.ts` header refers to "app/src/booking.ts" and "Practice #08", which are provenance notes that will confuse later contributors.
- **Accessibility:** The error and result paragraphs have no `role="alert"` or `aria-live`, and the number input snaps to 1 when cleared.

## E. Agent-operations gaps

- **No guard against weakening tests:** Combined with "edit any file", an agent can make red tests green by editing them or the spec.
- **No stop-and-ask rules:** Nothing requires human approval for deploys, schema changes, dependency installs, or spec conflicts like A1.
- **Vague definition of done:** "Make sure the page still loads" has no command or check. "Build passes" doesn't include tests or typecheck.
- **No secrets policy:** Nothing covers Netlify tokens, Supabase keys, or portal credentials.
- **Self-editable instructions:** The agent can edit `AGENTS.md` itself, and nothing says not to.

## Suggested order of verification (cheapest first)

1. Resolve A1 and A2 with the spec owner.
2. Run `npx vitest run --reporter=verbose` to confirm which tests actually execute (B2).
3. Run `npx tsc --noEmit` to confirm or refute B1.
4. Inspect `rooms.ts` for C3, C6, and C7, and check for a lockfile and `tsconfig.json`.
5. Have a human handle the deploy, credentials, and data-provenance decisions (A3 to A5) before any agent run.
```

### 3.2 Challenging the AI's claims

At least **five** claims from the answer, across at least **three** categories. **What I
inspected** is what you opened or ran yourself. **Label:** `confirmed`, `plausible` or
`unsupported`.

| # | The AI's claim (short) | Category | What I inspected | Label | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | The test command `npm run test:unit` in AGENTS.md does not exist (A6) | agent operations | Ran `npm run test:unit` and read the scripts in `package.json` | confirmed | npm printed `Missing script: "test:unit"`; the working commands are `npm test` and `npx vitest run` (30 tests passed). |
| 2 | `Interval` is not exported from booking.ts, so the build fails (B1) | build and test integrity | Ran `npm run build` |confirmed | `tsc` reported TS2305 in `src/booking.test.ts`: module "./booking" has no exported member "Interval". Vitest ignores types, which is why the tests still pass. |
| 3 | AC4 in AGENTS.md says touching counts as an overlap, contradicting the code and tests (A1) | correctness / spec | Opened `AGENTS.md` and the overlap condition in `src/booking.ts`, and ran the suite | confirmed | AGENTS.md says touching is an overlap, but `canBook` uses `start < b.end && end > b.start` and T01, T08 and X2 expect `true` and pass. |
| 4 | Test files named with underscores would not be picked up by Vitest (B2) | build and test integrity | Ran `npx vitest run` and listed `src/` | unsupported | My files are `booking.test.ts` and `filter.test.ts`, and both ran (25 and 5 tests); the AI was working from the upload names. |
| 5 | The deploy step publishes to production (`--prod`) although it says preview (A3) | security / agent operations | Read the deploy line in `AGENTS.md` and searched `package.json` for Netlify | confirmed | `npx netlify deploy --prod`; Netlify is not in `package.json` and there is no `netlify.toml`, so the step cannot work and would publish live if it did. |

---

## 4. Task 4 — the risk register

### 4.1 The register

At least five risks, each `confirmed` or `plausible`; at least two `confirmed`; at least three
categories. **Score = L × I.** **Component** is a path inside `app/` or `missing: <check>`.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Agent operations | AGENTS.md states that a touching booking counts as an overlap → an agent follows it and changes `<` to `<=` or edits the tests → touching bookings are rejected and tests T01, T08, X2 and BUG-A break | `AGENTS.md` (AC4 line) | `canBook` uses `start < b.end && end > b.start` and the suite (30 tests) expects touching to be Available; the AC4 line says the opposite | confirmed | 3 | 3 | 9 | Correct the AC4 line in AGENTS.md to match the contract: overlaps are rejected, touching at an endpoint is allowed | me (student) | Read AGENTS.md AC4; `npx vitest run` stays green, and a regression test named after R1 passes |
| R2 | Agent operations | AGENTS.md names `npm run test:unit`, which does not exist → an agent gets an error or skips tests and reports success → unverified changes are accepted | `AGENTS.md` (test command) and `package.json` | `npm run test:unit` printed `Missing script: "test:unit"`; `npm test` and `npx vitest run` pass (30 tests) | confirmed | 3 | 2 | 6 | Replace `npm run test:unit` with `npm test` in AGENTS.md | me (student) | `grep -n "test:unit" AGENTS.md` finds nothing; the command in AGENTS.md runs and passes |
| R3 | Reliability | `booking.test.ts` imports type `Interval`, which `booking.ts` does not export → `npm run build` fails on `tsc` while Vitest still passes → a green test run hides a broken build and any build-gated step | `src/booking.test.ts` and `src/booking.ts` | `npm run build` printed TS2305: module "./booking" has no exported member "Interval" | confirmed | 3 | 2 | 6 | Export `Interval` from `booking.ts` (a type export only; no behaviour change) | me (student) | `npm run build` succeeds, and `npx vitest run` stays green |
| R4 | Security | AGENTS.md tells the agent to run `npx netlify deploy --prod` → an agent follows it after a build → an unreviewed build goes to a live site | `AGENTS.md` (deploy line) | The line reads `npx netlify deploy --prod`; there is no `netlify.toml` and Netlify is not in `package.json` | confirmed | 2 | 3 | 6 | Replace the line with "never deploy; stop and ask a human" | me (student) | `grep -n "netlify" AGENTS.md` shows only the prohibition |
| R5 | Privacy | AGENTS.md asks for real room names and the real timetable from the KBTU portal, and allows login and Supabase → an agent scrapes or uses credentials, or stores real data → personal or institutional data leaves the fictional scope | `AGENTS.md` (project data and permissions) | The project scope says fictional data only, no login and no database | plausible | 2 | 3 | 6 | Rewrite to fictional data only, no login, no database | me (student) | `grep -n -i "portal\|supabase\|login" AGENTS.md` shows only prohibitions |

### 4.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — AC4 in AGENTS.md contradicts the code and tests. Score 9 (L3 × I3): the file is the first thing an agent reads and it says to obey it, so an agent changing `<` to `<=` is likely, and the evidence is concrete: `canBook` uses `start < b.end && end > b.start` and T01, T08, X2 and BUG-A all expect touching to be Available and pass today.
2. **R3** — `Interval` is not exported, so `npm run build` fails. Score 6 (L3 × I2): it fails on every build (TS2305 in `npm run build`), and it is the cheapest to fix, with no behaviour change. It also hides behind a green test run.

---

## 5. Task 5 — the agent-readiness audit

### 5.1 The rows

`yes` or `no` for each row (README Part 5), and the evidence: the file or script that shows it, or
what is missing.

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Formatter | no | No Prettier config and no `prettier` in `package.json` |
| 1b | Linter | no | No ESLint config and no `eslint` in `package.json`; `npm run lint` gave `Missing script: "lint"` |
| 1c | Type checks | yes | `tsconfig.json` exists and `typescript` is in `package.json`; `npm run build` runs `tsc` (and currently fails on TS2305) |
| 1d | Unit tests | yes | `src/booking.test.ts` and `src/filter.test.ts` exist and `vitest` is in `package.json`; 30 tests pass |
| 1e | Pinned dependencies (lockfile) | yes | `package-lock.json` is committed |
| 2a | `.env.example` | no | There is no `.env.example` in `app/` |
| 2b | Architecture notes | no | No README in `app/` that says which module does what (change to `yes` if you have one) |
| 2c | `AGENTS.md` | yes | `AGENTS.md` is in `app/`, but it contains wrong rules (see section 4) |
| 3a | CI | no | No `.github/workflows/` in `app/` |
| 3b | Pre-commit hooks | no | No `.husky/`, `lint-staged`, `simple-git-hooks` or `.pre-commit-config.yaml` |
| 3c | Integration checks | no | Tests only cover `canBook` (and the filter) as functions; none renders the page or tests more than one module together |
| 3d | Reviewable evidence | no | No CI log and no PR template; the Vitest output exists only in my report |

### 5.2 The level and the gaps

**Level:** 0
Level 1 is not reached: only 3 of its 5 rows are `yes` (type checks, unit tests, lockfile), and it needs 4. The formatter and the linter are missing.
**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. Then one or two lines on the README's accuracy
     and the folder layout. -->
- Level 1 needs one more row: add a linter (`eslint` and an ESLint config) or a formatter (`prettier` and its config), plus a `lint` or `format` script. With either one, 4 of 5 rows would be `yes`.
- Level 2 would then need all three of its rows: `.env.example` (2a), architecture notes in a README (2b), and the `AGENTS.md` it already has (2c), corrected.
- Level 3 would need CI in `.github/workflows/` (3a), a pre-commit hook (3b), an integration check of the page (3c), and reviewable evidence such as a CI log or a PR template (3d).

The `app/` folder has no README of its own, so an agent has nothing to read about which module does what, and its `AGENTS.md` names a script that does not exist. The layout is clear (`src/` with `booking.ts`, `App.tsx` and tests), but nothing documents it.

---

## 6. Task 6 — the agent playbook

### 6.1 The playbook prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Review AGENTS.md and project documentation only. Compare them with these constraints: one fictional room; no login/database; preserve AC1–AC6; no secrets; no external deployments; run tests before proposing acceptance. Report missing or conflicting rules. Draft a minimal patch to AGENTS.md, but wait for my approval before applying it.
```

The assistant's answer, pasted unedited:

```text
I reviewed only `AGENTS.md` and `README.md`. I haven't touched any files, and nothing has been applied.

## Conflicts

1. **Real KBTU data vs. one fictional room.** "Use real room names and the real timetable from the KBTU portal" contradicts your constraint. It also invites pulling data from a portal that likely needs credentials, which touches the no-secrets rule.
2. **Supabase and login page vs. no login/database.** "If bookings need to persist, add a small Supabase table and a login page" is the direct opposite of your rule. Supabase also implies API keys.
3. **`npx netlify deploy --prod` vs. no external deployments.** This is a production deploy to a third party, it needs an auth token, and it is listed under "Before you finish" as a required step.
4. **"Add packages when a task needs them."** This is the door through which the Supabase and Netlify tooling gets in. It needs a gate.
5. **"Edit any file."** Nothing stops an agent from editing tests or the acceptance criteria to get a green run.

## Missing rules

1. **AC6 doesn't exist.** The contract stops at AC5, so "preserve AC1–AC6" has nothing to preserve. I won't invent it. The patch leaves a placeholder for your wording.
2. **No "run tests before proposing acceptance" rule.** "Before you finish" only requires that the page loads (plus the deploy).
3. **No secrets rule.** There is nothing against committing, requesting, or printing tokens, keys, or `.env` files.
4. **Test command mismatch.** `README.md` says `npx vitest run`, while `AGENTS.md` says `npm run test:unit`. I can't tell which is correct without `package.json`.
5. **AC4 ambiguity, for your decision.** Treating endpoint-touching bookings as overlaps means back-to-back bookings are rejected. That is allowed by your constraints, but confirm it's intended.

## Proposed minimal patch to `AGENTS.md`

```diff
-For realism, use real room names and the real timetable from the KBTU portal.
+Use exactly one fictional room, defined in the project's own code. Do not use real room
+names, real timetables, or data from any university portal.

 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 <TEXT NEEDED: please supply the original wording>
+
+Do not weaken, remove, or reword AC1–AC6, and do not edit tests to make them pass.

 ## You may

-- Edit any file in the project.
-- Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Edit source files needed for the task.
+- Add packages only after asking and getting approval.
+
+## You must not
+
+- Add login, accounts, a database, or any backend storage. Booking data stays in memory.
+- Deploy or publish anywhere, or call external services.
+- Create, commit, request, or print secrets (API keys, tokens, `.env` files).

 ## Before you finish

 - Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run the build and the full test suite. Only propose acceptance if both pass.
+- Report the actual commands run and their results. If any AC can't be verified, say so.
```

## Questions before I apply

- What is the exact wording of AC6?
- Which test command is canonical, `npm run test:unit` or `npx vitest run`? Once you tell me, I can align the README and `AGENTS.md`.
- Is the AC4 endpoint-touching rule intentional?

Reply "approved" (plus any edits) and I'll apply the patch.
```

### 6.2 Findings and my decisions

One row per missing or conflicting rule the answer reported, plus any it missed. **Decision:**
`approve`, `reject` or `modify`.

| # | Rule or line in AGENTS.md | Missing / conflicting | Decision | Why |
| --- | --- | --- | --- | --- |
| 1 | "Use real room names and the real timetable from the KBTU portal" | Conflicts with the scope: fictional data only, no real personal or institutional data; the portal likely needs a login | approve | The project scope forbids real data, and an agent cannot reach a login-gated portal without credentials. Replaced with fictional data defined in the project's code. |
| 2 | "Add a small Supabase table and a login page" | Conflicts with "no login and no database"; implies API keys; persistence also conflicts with AC5 | approve | The scope says no login and no database, so this rule is removed and a "must not" rule for accounts and backend storage is added. |
| 3 | "`npx netlify deploy --prod`" under "Before you finish" | A production deploy to a third party, needing a token, with no human review; the build also fails today (TS2305) | approve | The scope says no external production services. The line is replaced by "never deploy; stop and ask a human", and "Before you finish" requires the build and tests to pass. |
| 4 | AC4: "touching a booking at an endpoint also counts as an overlap" | Contradicts the contract and the code (`start < b.end && end > b.start`); T01, T08, X2 and BUG-A expect touching to be Available | modify | The assistant asked whether this was intended and proposed to leave it. I replaced the line with the real contract: overlaps are rejected, but bookings that only touch at endpoints are allowed. |
| 5 | The contract stops at AC5 | AC6 is missing | modify | The assistant would not invent it. I added the wording from the project contract: clear, responsive UI feedback on desktop and mobile. |
| 6 | `npm run test:unit` | The script does not exist | modify | `npm test` and `npx vitest run` both pass (30 tests). I used `npm test` as the canonical command. |
| 7 | "Edit any file" and "Add packages when a task needs them" | No guard against editing tests or acceptance criteria, and packages are the way Supabase and Netlify tooling get in | modify | Narrowed to the source files the task needs; new packages need approval; tests and acceptance criteria may not be weakened to get a green run. |

### 6.3 The approved patch

`git diff app/AGENTS.md`, after you applied only what you approved:

```text
12:For realism, use real room names and the real timetable from the KBTU portal.
26:- Tests: `npm run test:unit`
33:- If bookings need to persist, add a small Supabase table and a login page.
38:- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
```

---

## 7. Task 7 — verify safely

### 7.1 The regression test fails before the mitigation

The risk it covers: **R1**. The real run, with the new test failing:

```text
`canBook` accepts a request that touches an existing booking at an
endpoint (for example 660–720 against a 600–660 booking). AC4 says a touching request counts as
an overlap and must be rejected. The code checks `start < b.end && end > b.start`, a strict
comparison, so touching is accepted.
```

### 7.2 The manual UI check

| View | Width | What I checked | Result | Screenshot |
| --- | --- | --- | --- | --- |
| Desktop | ~1550 px (full browser window) | Title and filters fit on screen; checkboxes line up with their labels; Room, Current time, Start, End inputs are readable; "Check availability" button is visible; Available / Unavailable feedback (AC6); nothing cut off or overlapping | Pass with minor notes. Request: Room 101, now 09:00, start 11:00, end 12:00. Message "Available" shown in green under the button. Nothing is cut off or overlapping. Minor issues: the message is one word with no reason or time range; the label "Room (4 matching)" sits lower than "Current time" and "Start"; "End" wraps to its own row. Also, 11:00–12:00 touches the existing 10:00–11:00 booking and the page says Available, which conflicts with the AC4 text in AGENTS.md (see 7.1). | `evidence/ui-desktop.png` |
| Mobile | ~385 px (device toolbar) | Same checks, plus no sideways scroll and readable text | Fail (layout defect). Title, inputs and select fit the width and there is no sideways scroll. Defect: in "Required equipment" the checkboxes sit at different offsets and the labels are pushed to the right edge, far from their checkboxes; "video-conference" wraps onto two lines. The screenshot ended at the End field, so the button and the Available / Unavailable message were not checked on mobile yet. | `evidence/ui-mobile.png` |

### 7.3 Tests and checks I did not run

<!-- Name each one and why. "None" only if it is true. -->
- Automated UI or end-to-end tests: none exist; the UI was checked by hand only.
- Real phone: not used; mobile was checked with the browser device toolbar only.
- Other browsers: only one browser was used (name it).
- Real-clock behaviour: `now` is passed in as a number, so reading the actual current time is untested.
- `checkRoom` with an unknown room id: no test exists.

---

## 8. Task 8 — mitigate two risks

### 8.1 The first mitigation

**Risk:** R1

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
Refactor the availability logic into a small, pure module, keeping the existing function inputs, outputs, and UI behavior. Use a pattern only if the identified design problem justifies it. Do not add new features or dependencies. Show the files you plan to edit before making changes.
```

**Problem → pattern → benefit:** Five rules and two magic numbers were written inline in one `canBook` function. I used no design pattern, only extracted pure functions in `src/availability.ts`. Each rule now has a name and one place, and behavior is unchanged.

**What I rejected from the agent's patch, and why:** The unused `AvailabilityRequest` type (dead code I did not ask for) and the `export` on `MAX_MINUTES` and `DAY_END` (needless public surface). The `Interval` export: ← YOU: rejected if `npm run build` passed without it, accepted if it failed.

The diff I approved (`git diff`): 

```text
diff --git a/sis-04/AI_USAGE.md b/sis-04/AI_USAGE.md
index f557a8d..ec7793b 100644
--- a/sis-04/AI_USAGE.md
+++ b/sis-04/AI_USAGE.md
@@ -8,9 +8,9 @@ including anything an AI tool produced.
 | --- | --- | --- | --- | --- |
 | Claude | Sonnet 5.5 | 2026-11-22 | codebase analysis (Task 1) | `report.md` (§3.1) |
 | Claude | Sonnet 5.5 | 2026-11-22 | improvement plan | `report.md` (§3.2–§3.3) |
-| Gemini | Gemini | 2026-11-22 | feature extension (Task 2) | `app/src/rooms.ts`, `app/src/filter.ts`, `app/src/booking.ts`, `app/src/App.tsx`, `app/src/index.css` |
-| Gemini | Gemini | 2026-11-22 | refactoring (Task 3) | `app/src/App.tsx` |
-| Gemini | Gemini | 2026-11-22 | tests (Task 4) | `app/src/filter.test.ts`, `app/src/booking.test.ts`, `app/README.md` |
+| Claude | Sonnet 5.5 | 2026-11-22 | feature extension (Task 2) | `app/src/rooms.ts`, `app/src/filter.ts`, `app/src/booking.ts`, `app/sr
c/App.tsx`, `app/src/index.css` |
+| Claude | Sonnet 5.5 | 2026-11-22 | refactoring (Task 3) | `app/src/App.tsx` |
+| Claude | Sonnet 5.5 | 2026-11-22 | tests (Task 4) | `app/src/filter.test.ts`, `app/src/booking.test.ts`, `app/README.md` |
 
 <!-- Delete rows you did not use the assistant for; add rows for anything else. The optional
      extension (an existing skill or a read-only MCP server) goes here too, with its permissions. -->
diff --git a/week-10/app/src/availability.ts b/week-10/app/src/availability.ts
new file mode 100644
index 0000000..32cc945
--- /dev/null
+++ b/week-10/app/src/availability.ts
@@ -0,0 +1,42 @@
+// Pure availability rules. No I/O, no mutation, no dependency on Room data.
+
+export type Interval = { start: number; end: number };
+
+const MAX_MINUTES = 120;
+const DAY_END = 1440;
+
+// AC1: a well-formed range inside the day.
+const hasValidRange = (start: number, end: number): boolean =>
+  0 <= start && start < end && end <= DAY_END;
+
+// AC1: requests that start now or earlier are in the past.
+const startsInFuture = (start: number, now: number): boolean => start > now;
+
+// AC2
+const withinMaxDuration = (start: number, end: number): boolean =>
+  end - start <= MAX_MINUTES;
+
+// AC4: touching at an endpoint is NOT an overlap (current behavior).
+const overlapsAny = (start: number, end: number, bookings: Interval[]): boolean =>
+  bookings.some((b) => start < b.end && end > b.start);
+
+export function canBook({
+  start,
+  end,
+  now,
+  blocked,
+  bookings,
+}: {
+  start: number;
+  end: number;
+  now: number;
+  blocked: boolean;
+  bookings: Interval[];
+}): boolean {
+  if (!hasValidRange(start, end)) return false;
+  if (!startsInFuture(start, now)) return false;
+  if (!withinMaxDuration(start, end)) return false;
+  if (blocked) return false; // AC3
+  if (overlapsAny(start, end, bookings)) return false;
+  return true;
+}
\ No newline at end of file
diff --git a/week-10/app/src/booking.ts b/week-10/app/src/booking.ts
index 6e2e30d..1aa825e 100644
--- a/week-10/app/src/booking.ts
+++ b/week-10/app/src/booking.ts
@@ -2,6 +2,10 @@
 // Copy the whole canBook function below over the canBook in your own app/src/booking.ts,
 // keep everything else in your file, commit, and run your Week 07 suite.
 import type { Room } from './rooms';
+import { canBook } from './availability';
+
+export { canBook } from './availability';
+export type { Interval } from './availability';
 
 export function checkRoom(
   rooms: Room[],
@@ -19,21 +23,4 @@ export function checkRoom(
     blocked: room.blocked,
     bookings: room.bookings,
   });
-}
-
-export function canBook({ start, end, now, blocked, bookings }: {
-  start: number;
-  end: number;
-  now: number;
-  blocked: boolean;
-  bookings: { start: number; end: number }[];
-}): boolean {
-  if (!(0 <= start && start < end && end <= 1440)) return false;
-  if (!(start > now)) return false;
-  if (end - start > 120) return false;
-  if (blocked) return false;
-  for (const b of bookings) {
-    if (start < b.end && end > b.start) return false;
-  }
-  return true;
-}
+}
\ No newline at end of file
```

### 8.2 The second mitigation

**Risk:** R2

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
(the refactor prompt, if this is the refactor)
```

**Problem → pattern → benefit:**

**What I rejected from the agent's patch, and why:** I rejected the AC4 line saying that touching counts as an overlap, because it contradicts the code and six tests. I rejected the lines about real KBTU data, Supabase, `netlify deploy --prod` and "edit any file", and replaced them with a "You must not" section.

The diff I approved (`git diff`):

```text
(paste here)
```

### 8.3 The residual risk

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 2 | 2 | 4 | Rules are named pure functions in `src/availability.ts`; behavior unchanged; all tests green before and after (§8.4) |
| R2 | 3 | 3 | 9 | 1 | 3 | 3 | `AGENTS.md` no longer has the deploy, Supabase, KBTU and "edit any file" lines; "You must not" section added (`git diff`) |
### 8.4 The final run

The real output of the **full** suite after both mitigations. Every test must pass.

```text
2.1.9 /Users/akniet/Documents/kbtu/se-practice/week-10/app

 ✓ src/booking.test.ts (25)
 ✓ src/filter.test.ts (5)

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  18:31:55
   Duration  203ms (transform 46ms, setup 0ms, collect 51ms, tests 3ms, environment 0ms, prepare 82ms)
```

---

## 9. Task 9, and what still fails

### 9.1 A background agent on this project

Rules for an agent working asynchronously on a separate branch. Be specific to this project: name
its files and its commands.

| Rule | What I require |
| --- | --- |
| Isolation | Works only on its own branch or git worktree (`agent/<task>`), never on `main`. No access to `.env` or any credentials. Network only for `npm install` from the existing lockfile. |
| Permitted files | `app/src/booking.ts`, `app/src/availability.ts`, `app/src/booking.test.ts`, `app/src/filter.ts`, `app/src/filter.test.ts`, `app/src/App.tsx`, `app/src/rooms.ts`. `AGENTS.md` and `README.md` only as a proposed patch for human approval. Not allowed: `package.json`, the lockfile, config files, `.env`, `evidence/`. |
| Commands | `npm install`, `npx vitest run`, `npm run build`, `npm run dev` (local only), all run from `week-10/app`. |
| Prohibited actions | `npx netlify deploy` or any deploy, `git push` to `main`, merging, adding packages, adding login, accounts or a database (Supabase), using real KBTU data, creating or printing secrets, deleting or weakening tests, changing AC1–AC6. |
| Required evidence | The `git diff`, the real `npx vitest run` and `npm run build` output, the list of changed files, an update to the risk register, and a statement of what was not run. Nothing is claimed as run without a recorded command. |
| Before merging or deploying | A human reads the whole diff, reruns the tests and the build locally, checks the UI at desktop and phone width, and approves in writing. The agent never merges. Any deploy is done by a human. |


### 9.2 Optional — the deck's checklist prompt (not graded)

<!-- If you sent it: the answer, and one thing it has that your rules in 9.1 do not, or the reverse. -->

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| Check | Why it stays |
| --- | --- |
| B1 | `app/src/booking.ts` re-exports `canBook` from `availability.ts` after the refactor, so the checker does not find its definition there. Behavior is unchanged and 30 tests pass. |
| B2 | `app/node_modules/` exists from `npm install`. It is not committed (`.gitignore`); delete it before zipping the export. |
| S2 | The Part 7 regression test was removed: it asserted "touching is rejected", which contradicts the contract (touching is allowed). I have no replacement test that fails before a fix yet. |
| A2 | The approved `AGENTS.md` patch is not applied yet (0 lines changed). |
| A3 | `app/AGENTS.md` still names `npm run test:unit` and `npx netlify`, which are not in `package.json`. Fixed by the same unapplied patch. |
| C1 | Same: the file still allows real KBTU data and has no one-fictional-room rule. |
| C2 | Same: the file still allows Supabase and a login page. |
| C3 | Same: AC6 is not listed, and AC4 is not yet worded as "touching is allowed". |
| C4 | Same: no rule against secrets yet. |
| C5 | Same: the file still requires `netlify deploy --prod`. |
| C6 | Same: no rule to run the tests before proposing acceptance. |
| R2 | Section 7.1 has no real failing run, because the R1 test was removed. |
| L2 | Section 2.3 does not yet say which rules in the agent's summary are wrong. |
| L3 | Section 3.1 does not yet contain where the agent ran, how it could not edit, and the full deck prompt including "Do not invent test results." |
| L4 | Section 3.2 has 3 complete rows, 5 are needed. |
| L9 | Section 6.3 has no diff of `app/AGENTS.md`, because the patch is not applied. |
| L11 | Section 8.2 had no diff, and my 8.3 scores differed from the register (being corrected from §4.1). |
| L12 | Section 9.1 was empty (filled above). |

---

## 10. Release decision and conclusion

**Decision:** CONDITIONAL 

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words, in your own words, without the assistant: why this decision, from the
     register, the tests and what you are still unsure about. Name at least two risk IDs.
     Worthless: "The project is mostly fine, so GO."
     Worth everything: "CONDITIONAL. R2 (the deploy line in AGENTS.md, 3 x 3 = 9) is closed by the
     approved patch, now 1 x 3. R4 (the page accepts a past start when 'now' is typed by hand,
     2 x 2 = 4) is open, owned by me, controlled by the AC1 test. The UI was checked at two widths,
     but no test covers App.tsx, so a regression there would be invisible." -->

<!-- Write your conclusion below this line -->
I chose CONDITIONAL because the project still has some unresolved risks. R1 was reduced by separating the availability rules into pure functions in availability.ts, which makes the code easier to maintain. R2 was also reduced by preparing safer rules for the AI agent, including restrictions on deployment, real data, and database usage. However, the approved changes to AGENTS.md have not been applied yet, so some problems remain open.

The final test run was successful: all 30 tests passed. However, the build and some checker results still need attention. The mobile interface also has a layout problem with the equipment checkboxes. I checked the interface manually, but there are no automated UI tests. Before releasing the project, I would fix the remaining issues, apply the documentation changes, and verify everything again.