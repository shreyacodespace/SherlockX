# SHERLOCK X
## Run
1. Install Node.js 20 or later.
2. `npm install`
3. Optional: copy `.env.example` to `.env.local` and add your Groq key and a model ID from the Groq console.
4. `npm run dev`, then open http://localhost:3000

## Structure
- public/index.html: interface, rule engine, 3D wall
- app/api/analyze/route.js: server-side Groq call
- public/evidence/: 15 synthetic TXT records and manifest

## Demo
Demo case, Evidence wall (click a thread), Hypotheses, Timeline, Report.

## Limitations
- The interface is plain JavaScript served by Next.js, not React/TypeScript. No Tailwind, React Flow or Framer Motion.
- Cases persist in this browser only. No database.
- No card dragging, search or category filters; 2D view is a list.
- Entity matching uses a list built for the demo case, so uploads in new cases get few or no automatic threads.
- Hypothesis titles are written for the demo case.
- Libraries load from CDNs, so internet is required.
- Human review required. No guilt prediction.
