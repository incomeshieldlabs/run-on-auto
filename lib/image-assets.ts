import fs from "node:fs";
import path from "node:path";

export type ImageAssetSpec = {
  filename: string;
  sectionPlacement: string;
  aspectRatio: string;
  recommendedDimensions: string;
  alt: string;
  prompt: string;
  mobileCropNote: string;
  usageNotes: string;
  sizes: string;
};

export const imageAssetSpecs: Record<string, ImageAssetSpec> = {
  "hero-automation-command-center.webp": {
    filename: "hero-automation-command-center.webp",
    sectionPlacement: "Homepage hero",
    aspectRatio: "4:5 desktop-safe crop",
    recommendedDimensions: "1600 x 2000",
    alt: "Cinematic AI operations command center with layered automation dashboards and connected workflow panels.",
    prompt:
      "Premium enterprise SaaS hero visual for RunOnAuto, cinematic automation command center, dark navy and indigo environment with emerald accents, glassmorphism dashboard panels, elegant depth, executive consulting feel, abstract automation workflows, no people, no readable text, no cartoon style, no generic stock photo feel, ultra clean, dramatic but restrained lighting.",
    mobileCropNote:
      "Keep the brightest dashboard cluster and central workflow nodes inside the middle 60 percent for tall mobile crops.",
    usageNotes:
      "Primary hero image. Should feel like the visual center of the brand without competing with the headline.",
    sizes: "(max-width: 1024px) 100vw, 42vw",
  },
  "before-after-manual-vs-ai.webp": {
    filename: "before-after-manual-vs-ai.webp",
    sectionPlacement: "Homepage manual work pain section",
    aspectRatio: "5:4",
    recommendedDimensions: "1400 x 1120",
    alt: "Split-scene operations visual contrasting scattered manual work with a cleaner AI-driven workflow system.",
    prompt:
      "Premium business systems comparison visual, left side shows fragmented manual workflow with dim layered windows and disconnected process fragments, right side shows streamlined AI-driven operations with clean glass panels and connected automation paths, dark navy to indigo palette with emerald accents, executive SaaS look, no readable text, no people, no cartoon style.",
    mobileCropNote:
      "Preserve the central contrast line and one clear before-versus-after panel on each side.",
    usageNotes:
      "Should visually reinforce operational drag versus systemized execution.",
    sizes: "(max-width: 1024px) 100vw, 48vw",
  },
  "workflow-lead-to-crm.webp": {
    filename: "workflow-lead-to-crm.webp",
    sectionPlacement: "Homepage lead-to-CRM workflow section",
    aspectRatio: "4:3",
    recommendedDimensions: "1440 x 1080",
    alt: "Lead-to-CRM workflow visualization showing connected intake, qualification, routing, and reporting stages.",
    prompt:
      "Enterprise workflow visualization for lead-to-CRM automation, elegant glassmorphism nodes, connected stages for inquiry intake qualification routing CRM handoff follow-up and reporting, dark navy background with indigo and emerald light paths, premium consulting and SaaS style, no readable text, no people, no cartoon style, clean systems diagram feeling.",
    mobileCropNote:
      "Center the primary workflow path and avoid cropping away the first and last nodes.",
    usageNotes:
      "Used beside workflow placeholder copy. Should read as structured systems orchestration.",
    sizes: "(max-width: 1024px) 100vw, 54vw",
  },
  "testimonial-background.webp": {
    filename: "testimonial-background.webp",
    sectionPlacement: "Homepage trusted by business professionals section",
    aspectRatio: "4:5",
    recommendedDimensions: "1440 x 1800",
    alt: "Refined executive office environment with soft cinematic lighting and premium automation displays in the background.",
    prompt:
      "Premium executive consulting environment, refined office interior with dark navy and indigo tones, soft emerald reflections, blurred premium dashboard lighting in the background, trustworthy and conservative, no visible people, no readable text, no cartoon style, no generic stock photo feel.",
    mobileCropNote:
      "Keep the brightest background depth cues in the upper-middle area for vertical crops.",
    usageNotes:
      "Supportive atmosphere behind testimonials. Conservative and trust-building rather than flashy.",
    sizes: "(max-width: 1024px) 100vw, 40vw",
  },
  "integration-ecosystem.webp": {
    filename: "integration-ecosystem.webp",
    sectionPlacement: "Homepage enterprise experience section",
    aspectRatio: "5:4",
    recommendedDimensions: "1500 x 1200",
    alt: "Connected enterprise systems ecosystem with layered integrations, data flows, and orchestration nodes.",
    prompt:
      "Premium enterprise integration ecosystem visual, layered connected systems, data flow arcs, orchestration nodes, glass panels, dark navy and indigo environment with emerald accents, cinematic lighting, executive SaaS aesthetic, no readable text, no people, no cartoon style.",
    mobileCropNote:
      "Keep the densest integration cluster and a few distinct connection lines centered.",
    usageNotes:
      "Should imply systems thinking, integration discipline, and enterprise architecture maturity.",
    sizes: "(max-width: 1024px) 100vw, 52vw",
  },
  "assistant-automation-consultant.webp": {
    filename: "assistant-automation-consultant.webp",
    sectionPlacement: "Homepage founder/about preview",
    aspectRatio: "4:5",
    recommendedDimensions: "1440 x 1800",
    alt: "Premium automation consultant workspace with strategic planning surfaces and AI operations visuals.",
    prompt:
      "Executive automation consultant workspace, premium desk environment, subtle planning materials, elegant glass dashboards, dark navy and indigo palette with emerald light accents, confident consulting atmosphere, no visible face close-up, no readable text, no cartoon style, no stock-photo feeling.",
    mobileCropNote:
      "Maintain the desk focal point and central dashboard lighting for portrait crops.",
    usageNotes:
      "Used for founder preview. Should feel personal enough to humanize the brand without requiring a literal portrait.",
    sizes: "(max-width: 1024px) 100vw, 46vw",
  },
  "cta-ai-operations-center.webp": {
    filename: "cta-ai-operations-center.webp",
    sectionPlacement: "Homepage final CTA",
    aspectRatio: "4:5",
    recommendedDimensions: "1440 x 1800",
    alt: "High-end AI operations center visual with glowing workflow panels and executive control-room atmosphere.",
    prompt:
      "Premium AI operations center closing visual, elegant control room atmosphere, glassmorphism workflow panels, dark navy indigo and emerald palette, cinematic executive lighting, high-end SaaS consulting style, no readable text, no people, no cartoon style.",
    mobileCropNote:
      "Keep the brightest focal glow and main panel cluster centered for tall crops.",
    usageNotes:
      "Supports the final CTA with a confident, elevated close.",
    sizes: "(max-width: 1024px) 100vw, 38vw",
  },
  "industry-financial-services.webp": {
    filename: "industry-financial-services.webp",
    sectionPlacement: "Homepage industries grid, financial services card",
    aspectRatio: "4:3",
    recommendedDimensions: "1280 x 960",
    alt: "Premium financial services operations environment with secure dashboards and advisory workflow visuals.",
    prompt:
      "Premium financial services automation visual, secure advisory operations environment, elegant dashboard glow, dark navy indigo and emerald palette, glassmorphism panels, conservative and trustworthy, no readable text, no people, no cartoon style, no generic stock-photo feel.",
    mobileCropNote:
      "Center the strongest dashboard cluster and avoid trimming all edge lighting cues.",
    usageNotes:
      "Should feel credible for licensed financial professionals and advisory teams.",
    sizes: "(max-width: 1280px) 100vw, 31vw",
  },
  "industry-mortgage-broker.webp": {
    filename: "industry-mortgage-broker.webp",
    sectionPlacement: "Homepage industries grid, mortgage broker card",
    aspectRatio: "4:3",
    recommendedDimensions: "1280 x 960",
    alt: "Mortgage operations visual with structured lead flow, document stages, and pipeline coordination.",
    prompt:
      "Premium mortgage broker automation visual, structured pipeline coordination, polished operations dashboard mood, dark navy and indigo environment with emerald accents, executive consulting feel, no readable text, no people, no cartoon style, no stock-photo feel.",
    mobileCropNote:
      "Preserve the central pipeline-like composition and strongest light contrast.",
    usageNotes:
      "Should imply disciplined lead handling, document movement, and speed to follow-up.",
    sizes: "(max-width: 1280px) 100vw, 31vw",
  },
  "industry-healthcare.webp": {
    filename: "industry-healthcare.webp",
    sectionPlacement: "Homepage industries grid, healthcare card",
    aspectRatio: "4:3",
    recommendedDimensions: "1280 x 960",
    alt: "Modern healthcare operations visual with secure intake, scheduling, and reporting system cues.",
    prompt:
      "Premium healthcare operations automation visual, secure intake and scheduling environment, clean clinical sophistication without literal hospital drama, dark navy and indigo with emerald accents, glass panels, no readable text, no people, no cartoon style.",
    mobileCropNote:
      "Keep the clean central workflow cues and avoid overcropping the bright medical-tech highlights.",
    usageNotes:
      "Should feel controlled, secure, and operationally mature.",
    sizes: "(max-width: 1280px) 100vw, 31vw",
  },
  "industry-legal.webp": {
    filename: "industry-legal.webp",
    sectionPlacement: "Homepage industries grid, legal card",
    aspectRatio: "4:3",
    recommendedDimensions: "1280 x 960",
    alt: "Legal operations environment with structured matter intake, task flow, and premium case-management cues.",
    prompt:
      "Premium legal operations automation visual, structured case intake and task flow atmosphere, dark navy and indigo palette with emerald accents, glassmorphism panels, executive and conservative, no readable text, no people, no cartoon style, no courtroom cliché.",
    mobileCropNote:
      "Center the primary workflow composition and strongest depth lighting.",
    usageNotes:
      "Should feel credible for law firms without resorting to gavels or stock boardrooms.",
    sizes: "(max-width: 1280px) 100vw, 31vw",
  },
  "industry-contractor.webp": {
    filename: "industry-contractor.webp",
    sectionPlacement: "Homepage industries grid, contractor card",
    aspectRatio: "4:3",
    recommendedDimensions: "1280 x 960",
    alt: "Field-service operations visual with scheduling, dispatch, and job-progress coordination cues.",
    prompt:
      "Premium contractor operations automation visual, field-service coordination, scheduling and dispatch energy, rugged but polished executive SaaS look, dark navy indigo and emerald palette, no readable text, no people, no cartoon style.",
    mobileCropNote:
      "Keep the strongest operational focal point and at least one implied field-service panel centered.",
    usageNotes:
      "Should suggest speed, coordination, and less manual chasing across jobs.",
    sizes: "(max-width: 1280px) 100vw, 31vw",
  },
  "industry-real-estate.webp": {
    filename: "industry-real-estate.webp",
    sectionPlacement: "Homepage industries grid, real estate card",
    aspectRatio: "4:3",
    recommendedDimensions: "1280 x 960",
    alt: "Real estate operations visual with lead routing, appointment flow, and listing activity dashboards.",
    prompt:
      "Premium real estate automation visual, polished sales operations environment, lead routing and appointment flow cues, dark navy and indigo palette with emerald accents, glass dashboards, executive consulting style, no readable text, no people, no cartoon style.",
    mobileCropNote:
      "Keep the center composition balanced around the main dashboard cluster.",
    usageNotes:
      "Should feel fast, polished, and sales-operations oriented.",
    sizes: "(max-width: 1280px) 100vw, 31vw",
  },
  "dashboard-reporting-automation.webp": {
    filename: "dashboard-reporting-automation.webp",
    sectionPlacement: "Homepage technology stack section",
    aspectRatio: "16:10",
    recommendedDimensions: "1600 x 1000",
    alt: "Premium analytics dashboard environment with layered reporting visuals and automation monitoring panels.",
    prompt:
      "Premium reporting and dashboard automation visual, layered analytics surfaces, elegant glass panels, executive operations intelligence feel, dark navy indigo and emerald palette, cinematic lighting, no readable text, no people, no cartoon style.",
    mobileCropNote:
      "Preserve the central analytics cluster and one high-contrast monitoring panel for smaller screens.",
    usageNotes:
      "Supports the technology stack area and future reporting-related sections.",
    sizes: "100vw",
  },
};

const assetDirectory = path.join(process.cwd(), "assets", "images");
const alternateExtensions = [".webp", ".png", ".jpg", ".jpeg"];

export function getImageAssetSpec(filename: string) {
  return imageAssetSpecs[filename];
}

export function getExistingAssetPath(filename: string) {
  const exactPath = path.join(assetDirectory, filename);
  if (fs.existsSync(exactPath)) {
    return exactPath;
  }

  const parsed = path.parse(filename);
  for (const extension of alternateExtensions) {
    const candidatePath = path.join(assetDirectory, `${parsed.name}${extension}`);
    if (fs.existsSync(candidatePath)) {
      return candidatePath;
    }
  }

  return null;
}

export function hasImageAsset(filename: string) {
  return Boolean(getExistingAssetPath(filename));
}
