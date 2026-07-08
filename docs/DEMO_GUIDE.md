# RunOnAuto Demo Guide

## Local run

1. Install dependencies with `npm install`.
2. Start the app with `npm run dev`.
3. Open `http://localhost:3000`.

## Seed demo data

1. Open `/admin`.
2. Use the `Seed Demo Data` control on the dashboard.
3. Refresh the admin pages after seeding.

## Reset demo data

1. Open `/admin`.
2. Use the `Reset Demo Data` control.
3. Refresh the admin pages to confirm the clean state.

## Best demo path

1. Homepage: show the premium positioning and primary CTA.
2. AI Consultant: open `/contact/ai-consultant` and walk through the staged experience.
3. Readiness Assessment: open `/contact/assessment` to show the alternative structured intake path.
4. Contact Form: show the direct free audit request flow and booking handoff behavior.
5. Operations Hub: move to `/admin` and review dashboard metrics, leads, companies, assistant sessions, and activity.

## What to show first

- Start with the homepage hero and CTA structure.
- Move immediately into the AI consultant if the audience wants the most differentiated flow.
- Use the admin dashboard after one intake flow so stakeholders can see the system-of-record model.

## Demonstrating the AI consultant

- Explain that the current assistant is deterministic by design.
- Show how it asks one focused question at a time.
- Point out the readiness score, roadmap, and booking handoff.
- Mention that all assistant follow-up writes go through the Operations Hub boundaries.

## Demonstrating the Operations Hub

- Dashboard: executive metrics and recent activity.
- Leads: intake review with source, score, and recommended solutions.
- Companies: system-of-record company entities.
- Assistant Sessions: handoff visibility for the consultant experience.
- Activity Timeline: shared event stream for future products and integrations.

## Demo notes

- Booking stays in placeholder mode unless a real provider URL is configured.
- Admin access may be open in development depending on env settings.
- Export actions run through protected admin routes and now show inline error feedback if access fails.
