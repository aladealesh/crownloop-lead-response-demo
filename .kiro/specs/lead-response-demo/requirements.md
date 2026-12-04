# Requirements — Crownloop Lead Response Demo (Kiroween 2026)

## Purpose
A single-page demo for a fictional Atlanta home-services business (Apex
Plumbing & HVAC) showing the Crownloop Lead Response System: a missed call
gets an instant text-back, the lead books, and the owner sees it all in a
weekly report — with the owner approving anything that touches a new lead.

## Functional requirements
1. **Simulate missed call.** A button logs a call entry instantly:
   "Missed call — Marcus, 678-555-0142" with the current time. A second
   lead (Denise, 404-555-0187, AC repair) works the same way.
2. **Instant text-back with a real timer.** The SMS-style bubble appears
   immediately after the missed call and shows the actual measured reply
   time in seconds ("Replied in Ns"), target under 10 seconds. A
   "First-reply time" stat at the top updates with each simulated call.
3. **Text-back copy (Marcus).** "Hi Marcus, this is Apex Plumbing &
   HVAC — sorry we missed your call. Want to book a free water-heater
   quote? Reply YES and we'll hold tomorrow 10am for you." — with the
   note that a person approves every new-lead reply.
4. **Governance bar, always visible.** "Automatic — logging, summaries,
   reminders. You approve — replies to new leads. You decide — pricing,
   commitments, anything legal." Plus a visible Pause-automation toggle:
   while paused, a text-back waits for the owner to approve and send it.
5. **Timeline.** Below the chat: Missed call → Text-back sent →
   Follow-up scheduled → Booking reminder. Steps light up as they happen;
   the lead's simulated YES reply triggers the follow-up and booking hold.
6. **Weekly owner report.** Counts: missed calls, texted back in under
   10s, leads who replied YES, bookings held.

## Non-functional requirements
- Plain HTML/CSS/vanilla JS. No backend, no build step, no external APIs,
  no sign-in, no real telephony or SMS. All data simulated in the browser.
- Readable on mobile. Crownloop palette only: navy #11163F, cream
  #F4EFE6, orange #D9822B. The logo is his actual logo file, never redrawn.
- Out of scope: auth, database, real SMS/Twilio, payments, a second
  business, a second vertical (med spa).
