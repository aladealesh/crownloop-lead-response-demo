# Design — Crownloop Lead Response Demo

## Stack
Single page: `app/index.html` + `app/styles.css` + `app/app.js`. No
framework, no backend, no build step. State lives in memory only; a page
reload resets the demo (acceptable for a under-3-minute video).

## Layout
- **Top bar (navy #11163F):** his actual logo file (`assets/crownloop-logo.jpg`),
  title, one-line explainer, and the First-reply-time stat (orange).
- **Governance bar (white, orange underline):** the three governance lines
  plus the Pause-automation toggle and its state text.
- **Panels (white cards on cream #F4EFE6):** simulate buttons; call log +
  chat; timeline; weekly owner report.

## Behaviour
- Clicking a simulate button records `Date.now()` as the clock start,
  appends a call-log entry, then renders the text-back bubble. Reply time
  is computed from the real elapsed time, never hardcoded.
- The lead's YES reply is simulated after ~1.5s, then the booking hold
  after a further ~1.2s. Each step marks the timeline and the report.
- Pause: while paused, the text-back is held and an approval box appears;
  "Approve & send" releases it with the original (paused) start time, so
  the timer still measures honestly. Resuming automation releases any
  pending reply.
- Demo data is fictional throughout: Marcus 678-555-0142, Denise
  404-555-0187. No real business name, phone number or customer data.

## Brand
Crownloop palette from the locked brand spec. No royal blue anywhere.
Logo: composite the actual JPG; never redraw or recolor the mark.
