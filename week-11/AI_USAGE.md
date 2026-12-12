# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude | Sonnet 5.5 | the feature: mock adapter, explain.ts, the button (Task 3) | `app/src/explain.ts`, `app/src/App.tsx`, `app/src/explain.test.ts` ⟨check with git log⟩ |
| Claude | Sonnet 5.5 | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Claude | Sonnet 5.5 | read-only agentic review (Task 6) | none — "Do not edit files" |
| Claude (claude.ai chat) | Claude Sonnet 5.5, ⟨plan⟩ | the two fixes (Task 7): proposed the diffs for V3 (`maskLabel`) and V4 (`REASON_SIGNAL`); I applied them myself | `app/src/explain.ts`, `app/src/explain.test.ts` |


**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes 
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes 

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes 
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes 

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes. Proposing the V3/V4 fixes
<!-- If "yes": which one, the exact model, and for which section. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes 

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes 

**Anything I accepted from the AI without fully understanding it:** yes
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: Barakhan Akniyet
Date: 2026-12-4
