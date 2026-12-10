# Low-code build: Budibase

**Platform:** Budibase, self-hosted in Docker on my own computer (free Community edition, no paid plan). App name: `smart-campus-lowcode`.

**What I tried:** I recreated the same room-availability feature as the code-based build: three text inputs (start time, duration, current time), a "Room is blocked" checkbox, a "Check availability" button and two text blocks that show the decision and the reason code. The rules run in the same order as the code build: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`.

**Export:** Budibase did not give me an exported app file, so there is no JSON or CSV export in this folder. I only have screenshots, listed below.

**Where the configuration can be seen instead:**
- The button action "Update state" (key `result`) holds the JavaScript formula. The formula is pasted in `report.md` section 4.2 (Expressions).
- The two text blocks `New Text` and `New Text 2` read the state `result`; their bindings are also described in section 4.2.
- The table `bookings` (columns `bid`, `start`, `end`, rows B1 10:00-11:00 and B2 14:00-15:00) exists in the app, but the formula does not read it: B1 and B2 are written inside the formula.

**Screenshots:** see the files in this folder and in `evidence/` (`lowcode-T1.png` and the others).

**Limitations:** the table is not used by the logic, and the app was only run in Preview on localhost, never published.