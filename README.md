# Crownloop Lead Response Demo — Kiroween 2026

**Category:** Frankenstein. **Bonus prizes:** Best Startup Project, Best Demo.
**Submit by:** Friday Dec 4, 2026, 2:00pm PT / 5:00pm ET — no extensions.
**Demo business:** Apex Plumbing & HVAC, Atlanta (fictional). Demo leads Marcus
(678-555-0142, water-heater quote) and Denise (404-555-0187, AC repair) are fictional.

## What this bundle is

A staging copy of the submission, built Dec 2, 2026 from the Day 1 starter pack
(`../kiroween-build-plan.md`, `../kiroween-day1-starter-pack.md`). Plain
HTML/CSS/vanilla JS, no backend, no real telephony or SMS — everything is
simulated in the browser and stored in local state only.

- `app/index.html` + `app/app.js` + `app/styles.css` — the demo. Open
  `app/index.html` in a browser (or serve the `app/` folder) and click
  "Simulate missed call". The call logs instantly, the text-back bubble
  appears with a real measured timer ("Replied in Ns"), the lead replies
  YES, and the follow-up + booking hold chain runs. The governance bar is
  always visible, with a working Pause-automation toggle that holds replies
  for owner approval. The weekly owner report counts calls, sub-10s replies,
  YES replies and bookings held.
- `.kiro/specs/lead-response-demo/` — requirements, design, tasks (the Kiro
  spec Devpost requires at the repo root).
- `assets/crownloop-logo.jpg` — his actual logo file, composited as-is
  (brand rule: never redraw or recolor the mark). Colours: navy #11163F,
  cream #F4EFE6, orange #D9822B.
- `LICENSE` — MIT, detectable by Devpost.

## Still to do before submitting (his steps)

1. **Repo:** create public GitHub repo `crownloop-lead-response-demo` under
   `aladealesh` and push this whole folder to its root (so `/.kiro` is at
   the repo root). GitHub account already exists (created Dec 1, 2026).
2. **Working app URL:** host the `app/` folder (GitHub Pages is the free
   route) and put that URL in the Devpost submission.
3. **Demo video under 3 minutes** on YouTube: one missed call, the timer,
   the text-back, the YES, the booking hold, the governance bar. Film
   Dec 3 at the latest — Dec 4 is submit day.
4. **Devpost write-up:** how Kiro was used (spec mode, prompts in the
   starter pack), plus the repo link, app URL and video.
5. **Submit** on kiroween.devpost.com by Fri Dec 4, 5:00pm ET (aim noon ET).

## Honest notes

- The free 4,000 Kiro credits request was due Tue Dec 1, 3:00pm ET and did
  not land (the three inputs — GitHub username, Kiro/AWS ID, Devpost
  registration — were never supplied before the deadline). Losing the
  credits does **not** block the submission; this demo was built without
  them. If he runs the prompts through Kiro IDE, the spec files here are
  the starting point — do not claim Kiro steps that did not happen.
- No build work had been recorded before Dec 2; the Nov 24–25 call-flow
  and Nov 27 dashboard milestones were missed. This bundle is Day 1
  complete plus the follow-up/booking chain and weekly report, in one
  sitting — it is the minimum viable submission, not the full polished
  plan. Scope freeze stands: no auth, no database, no real SMS/Twilio,
  no payments, no second business.
