# RunOnAuto Image Asset Map

This document tracks the premium visual asset set for RunOnAuto.

- Source directory: `assets/images/`
- Rendering path: `/api/assets/[filename]`
- Rendering component: `components/visual-asset.tsx`
- Style direction: premium enterprise SaaS, dark navy, indigo, emerald, glassmorphism, cinematic lighting, executive consulting feel
- Constraint: no fake readable UI text, no cartoon styling, no generic stock-photo look

## Notes

- The mapped filenames remain the source of truth across the homepage and supporting templates.
- The current generated files were produced from the local image-generation workflow and copied into `assets/images/` using the mapped filenames.
- The asset component falls back to the original labeled placeholder if a file is missing.
- Mobile cropping should preserve the strongest central focal cluster in each composition.

## Asset Specifications

| Filename | Placement | Aspect Ratio | Recommended Dimensions | Alt Text | Usage Notes | Mobile Crop Note |
| --- | --- | --- | --- | --- | --- | --- |
| `hero-automation-command-center.webp` | Homepage hero | 4:5 desktop-safe crop | 1600 x 2000 | Cinematic AI operations command center with layered automation dashboards and connected workflow panels. | Primary hero image with strong brand atmosphere. | Keep the brightest dashboard cluster centered. |
| `before-after-manual-vs-ai.webp` | Homepage manual work pain section | 5:4 | 1400 x 1120 | Split-scene operations visual contrasting scattered manual work with a cleaner AI-driven workflow system. | Reinforces operational drag versus systemized execution. | Preserve the central contrast line and both sides of the comparison. |
| `workflow-lead-to-crm.webp` | Homepage lead-to-CRM workflow section | 4:3 | 1440 x 1080 | Lead-to-CRM workflow visualization showing connected intake, qualification, routing, and reporting stages. | Supports the workflow placeholder with systems orchestration energy. | Keep the main workflow path visible from left to right. |
| `testimonial-background.webp` | Homepage trusted by business professionals section | 4:5 | 1440 x 1800 | Refined executive office environment with soft cinematic lighting and premium automation displays in the background. | Builds trust behind the testimonial block. | Preserve upper-middle background depth cues. |
| `integration-ecosystem.webp` | Homepage enterprise experience section | 5:4 | 1500 x 1200 | Connected enterprise systems ecosystem with layered integrations, data flows, and orchestration nodes. | Signals integration discipline and enterprise systems thinking. | Keep the densest integration cluster near center. |
| `assistant-automation-consultant.webp` | Homepage founder/about preview | 4:5 | 1440 x 1800 | Premium automation consultant workspace with strategic planning surfaces and AI operations visuals. | Humanizes the founder section without relying on a literal portrait. | Keep the desk focal point and dashboard glow centered. |
| `cta-ai-operations-center.webp` | Homepage final CTA | 4:5 | 1440 x 1800 | High-end AI operations center visual with glowing workflow panels and executive control-room atmosphere. | Supports the final CTA with a confident close. | Center the brightest focal glow and main panel cluster. |
| `industry-financial-services.webp` | Homepage industries grid, financial services card | 4:3 | 1280 x 960 | Premium financial services operations environment with secure dashboards and advisory workflow visuals. | Conservative and credible for advisory firms. | Keep the strongest dashboard cluster centered. |
| `industry-mortgage-broker.webp` | Homepage industries grid, mortgage broker card | 4:3 | 1280 x 960 | Mortgage operations visual with structured lead flow, document stages, and pipeline coordination. | Suggests disciplined lead handling and document flow. | Preserve the central pipeline composition. |
| `industry-healthcare.webp` | Homepage industries grid, healthcare card | 4:3 | 1280 x 960 | Modern healthcare operations visual with secure intake, scheduling, and reporting system cues. | Controlled and secure without hospital clichés. | Keep the clean workflow cues centered. |
| `industry-legal.webp` | Homepage industries grid, legal card | 4:3 | 1280 x 960 | Legal operations environment with structured matter intake, task flow, and premium case-management cues. | Credible for legal teams without courtroom clichés. | Preserve the main workflow composition and depth lighting. |
| `industry-contractor.webp` | Homepage industries grid, contractor card | 4:3 | 1280 x 960 | Field-service operations visual with scheduling, dispatch, and job-progress coordination cues. | Suggests speed and coordination across jobs. | Keep the main operational focal point centered. |
| `industry-real-estate.webp` | Homepage industries grid, real estate card | 4:3 | 1280 x 960 | Real estate operations visual with lead routing, appointment flow, and listing activity dashboards. | Sales-operations oriented and polished. | Keep the main dashboard cluster centered. |
| `dashboard-reporting-automation.webp` | Homepage technology stack section | 16:10 | 1600 x 1000 | Premium analytics dashboard environment with layered reporting visuals and automation monitoring panels. | Supports technology stack and reporting-oriented sections. | Keep the central analytics cluster visible on smaller screens. |

## Prompt Library

### `hero-automation-command-center.webp`

Premium enterprise SaaS hero visual for RunOnAuto, cinematic automation command center, dark navy and indigo environment with emerald accents, glassmorphism dashboard panels, elegant depth, executive consulting feel, abstract automation workflows, no people, no readable text, no cartoon style, no generic stock photo feel, ultra clean, dramatic but restrained lighting.

### `before-after-manual-vs-ai.webp`

Premium business systems comparison visual, left side shows fragmented manual workflow with dim layered windows and disconnected process fragments, right side shows streamlined AI-driven operations with clean glass panels and connected automation paths, dark navy to indigo palette with emerald accents, executive SaaS look, no readable text, no people, no cartoon style.

### `workflow-lead-to-crm.webp`

Enterprise workflow visualization for lead-to-CRM automation, elegant glassmorphism nodes, connected stages for inquiry intake qualification routing CRM handoff follow-up and reporting, dark navy background with indigo and emerald light paths, premium consulting and SaaS style, no readable text, no people, no cartoon style, clean systems diagram feeling.

### `testimonial-background.webp`

Premium executive consulting environment, refined office interior with dark navy and indigo tones, soft emerald reflections, blurred premium dashboard lighting in the background, trustworthy and conservative, no visible people, no readable text, no cartoon style, no generic stock photo feel.

### `integration-ecosystem.webp`

Premium enterprise integration ecosystem visual, layered connected systems, data flow arcs, orchestration nodes, glass panels, dark navy and indigo environment with emerald accents, cinematic lighting, executive SaaS aesthetic, no readable text, no people, no cartoon style.

### `assistant-automation-consultant.webp`

Executive automation consultant workspace, premium desk environment, subtle planning materials, elegant glass dashboards, dark navy and indigo palette with emerald light accents, confident consulting atmosphere, no visible face close-up, no readable text, no cartoon style, no stock-photo feeling.

### `cta-ai-operations-center.webp`

Premium AI operations center closing visual, elegant control room atmosphere, glassmorphism workflow panels, dark navy indigo and emerald palette, cinematic executive lighting, high-end SaaS consulting style, no readable text, no people, no cartoon style.

### `industry-financial-services.webp`

Premium financial services automation visual, secure advisory operations environment, elegant dashboard glow, dark navy indigo and emerald palette, glassmorphism panels, conservative and trustworthy, no readable text, no people, no cartoon style, no generic stock-photo feel.

### `industry-mortgage-broker.webp`

Premium mortgage broker automation visual, structured pipeline coordination, polished operations dashboard mood, dark navy and indigo environment with emerald accents, executive consulting feel, no readable text, no people, no cartoon style, no stock-photo feel.

### `industry-healthcare.webp`

Premium healthcare operations automation visual, secure intake and scheduling environment, clean clinical sophistication without literal hospital drama, dark navy and indigo with emerald accents, glass panels, no readable text, no people, no cartoon style.

### `industry-legal.webp`

Premium legal operations automation visual, structured case intake and task flow atmosphere, dark navy and indigo palette with emerald accents, glassmorphism panels, executive and conservative, no readable text, no people, no cartoon style, no courtroom cliché.

### `industry-contractor.webp`

Premium contractor operations automation visual, field-service coordination, scheduling and dispatch energy, rugged but polished executive SaaS look, dark navy indigo and emerald palette, no readable text, no people, no cartoon style.

### `industry-real-estate.webp`

Premium real estate automation visual, polished sales operations environment, lead routing and appointment flow cues, dark navy and indigo palette with emerald accents, glass dashboards, executive consulting style, no readable text, no people, no cartoon style.

### `dashboard-reporting-automation.webp`

Premium reporting and dashboard automation visual, layered analytics surfaces, elegant glass panels, executive operations intelligence feel, dark navy indigo and emerald palette, cinematic lighting, no readable text, no people, no cartoon style.
