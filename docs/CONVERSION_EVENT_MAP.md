# RunOnAuto Conversion Event Map

## Purpose

This document defines the primary public conversion events that should be instrumented later.

It is intentionally lightweight.

The goal is to keep future analytics aligned with the current conversion path:

`Homepage -> AI Consultant -> Booking / Contact`

## Core Public Events

### `hero_cta_clicked`

Triggered when the primary homepage CTA is clicked.

Suggested properties:

- `source_page`
- `cta_label`
- `destination`

### `ai_consultant_launched`

Triggered when a visitor enters `/contact/ai-consultant`.

Suggested properties:

- `source_page`
- `entry_path`
- `session_id` if available

### `assessment_started`

Triggered when a visitor begins the readiness assessment flow.

Suggested properties:

- `source_page`
- `step_index`

### `contact_submitted`

Triggered after a successful contact form submission.

Suggested properties:

- `source_page`
- `lead_id`
- `business_type`

### `assistant_handoff_completed`

Triggered when the AI Consultant reaches the handoff stage and returns booking-ready context.

Suggested properties:

- `source_page`
- `session_id`
- `lead_id`
- `readiness_score`
- `implementation_priority`

### `booking_cta_clicked`

Triggered when a visitor clicks the booking CTA from any handoff surface.

Suggested properties:

- `source_page`
- `provider`
- `is_configured`
- `destination`

### `booking_handoff_generated`

Triggered when booking context is successfully prepared for contact, assessment, or assistant flows.

Suggested properties:

- `source_page`
- `provider`
- `lead_id`
- `session_id` if available

## Admin Events

### `admin_export_used`

Triggered when an admin export route is used.

Suggested properties:

- `export_type`
- `route`
- `admin_context`

## Notes

- Do not expose sensitive lead data in analytics payloads.
- Use IDs and coarse metadata rather than raw form text.
- Keep provider status explicit so demo-mode booking is not mistaken for production booking behavior.
- When instrumentation is added later, align naming with this document instead of ad hoc event names.
