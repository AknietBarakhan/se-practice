# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude | Sonnet 5.5 | the code-based build, with the deck's implementation prompt (Task 3) | `app/src/domain/`, `app/src/ui/`, `app/src/setupTests.ts`, `app/src/main.tsx`, `app/tsconfig.json`, `app/vite.config.ts`|
| none | none | the low-code build: the builder's own AI, if you used it (Task 4) | `lowcode/` notes, `lab-report.md` §5 |
| Claude | Sonnet 5.5 | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** yes 

**No booking rule was changed to make one build pass:** yes 

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes 

**I tested only my own builds and my own account in §8:** yes 

**I labelled every claim in §9.3 after checking it myself:** yes 

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes. Claude Sonnet 5.5 the Budibase formulas, the tsconfig/vite fixes 
<!-- If "yes": which one, the exact model, and for which section. --> 

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes 

**Anything I accepted from the AI without fully understanding it:** the regular expressions in `app/src/domain/availability.ts` (parseTime), the Budibase formula bindings (`$("...")`), the `exclude` workaround in `tsconfig.json`
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: Barakhan Akniyet
Date: 2026-12-09
