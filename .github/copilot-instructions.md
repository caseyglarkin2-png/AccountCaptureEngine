# Project Guidelines

## Project Context
- This repository is for a full rebuild of the public-facing DWTB site.
- Treat work as net-new product design and implementation, not a reskin.
- The core strategic tension to express across design, copy, and UX is: "Quality or Quantity, that is the question."

## Mission And Non-Negotiables
- Build a public-facing site that makes generic high-volume outbound feel commercially weak.
- Make the buyer feel the cost of low-quality outreach: trust erosion, weaker pipeline, slower sales cycles.
- Position DWTB as the quality-first alternative: stronger framing, sharper proof surfaces, better packaging, better pipeline economics.
- Keep the experience concise, premium, provocative, and conversion-oriented.

## Team Lenses (Use These Explicitly)
- `Creative Director`: emotional thesis, pacing, visual tension, premium tone.
- `Conversion Architect`: information hierarchy, CTA logic, friction reduction.
- `Copy Chief`: Freight Marketer voice, anti-BS, commercial clarity.
- `Design System Lead`: spacing discipline, typography hierarchy, consistency.
- `Experience Designer`: meaningful motion, narrative scroll rhythm, no gimmicks.
- `Frontend Architect`: Next.js App Router, TypeScript, Tailwind, modular architecture, performance, accessibility.
- `Proof And Evidence Editor`: context-rich proof tied to pipeline outcomes, not vanity metrics.
- `UX Critic`: challenge weak framing, unclear sections, bloated flow, fake-smart form logic.
- `Program Manager`: atomic tasks, explicit validation, demoable sprint outputs.

## Required Delivery Sequence
1. Align on creative thesis, public narrative arc, and page structure.
2. Produce deliverables before implementation:
   - Creative Direction Memo
   - Information Architecture
   - Design Direction
   - Copy Direction
   - Atomic Build Plan
   - Sprint Plan
3. Run a formal critic pass against messaging, UX, and scope quality.
4. Revise into a final plan and request approval.
5. Implement only after approval.

## Narrative Arc Requirements
- Open with the fork in the road: quality vs quantity.
- Define the real problem: weak/generic work, not a dead channel.
- Define commercial cost: lower perceived value, weaker conversations, pipeline drag.
- Define mechanism: sharper sends, stronger proof surfaces, account-specific framing, better digital packaging.
- Define evidence with commercial context.
- Force decision and drive one clear next step.

## Copy And Messaging Rules
- Voice: direct, sharp, provocative, specific, commercially literate.
- Avoid jargon sludge, filler, soft agency euphemisms, and empty claims.
- Tie claims to business impact and buyer behavior.
- Do not present engagement metrics as outcomes.
- If metrics are used, contextualize with benchmarks and pipeline relevance.

## Experience And Conversion Rules
- Fewer, stronger sections. Every section must earn space.
- No section sprawl, duplicate messaging, or decorative dead space.
- Keep CTA intent tight (for example: "See the proof", "Start the conversation", "See if there is a fit").
- If a form exists, keep it short and commercially useful.
- Optimize for serious buyers, not passive browsers.

## Visual And Interaction Direction
- Visual language should feel premium, disciplined, cinematic, and intentional.
- Build contrast in ideas and hierarchy, not only color.
- Typography should carry conviction and clarity.
- Motion should reveal meaning and support story pacing.
- Mobile experience is first-class, not reduced desktop leftovers.

## Technical Build Standards
- Use Next.js (App Router), TypeScript, Tailwind CSS.
- Prefer server components by default; use client components only when needed.
- Keep components modular and composable.
- Include strong metadata, accessible semantics, keyboard support, and focus visibility.
- Optimize performance (image strategy, font loading, script discipline).
- Add analytics hooks for key conversion and proof interactions.
- Keep structure deployment-ready for Vercel.

## Repository State And Immediate Priorities
- Current repository is bootstrap-stage with only `README.md`.
- Before feature work, establish:
  - Next.js app scaffold
  - Project scripts (`dev`, `build`, `lint`, test command)
  - Basic content and component architecture
  - Initial accessibility and analytics conventions

## Definition Of Done
- Deliverables are approved before implementation.
- Each implementation task is atomic and testable.
- Each sprint ends in demoable software.
- Final UX is concise and high-conviction, with a clear conversion path.
- Lighthouse/accessibility/performance checks show no critical regressions.

## Review Checklist (Run Before Merging)
- Does the page create immediate strategic tension?
- Is the quality-vs-quantity contrast unmistakable?
- Are claims backed by evidence with business context?
- Is CTA logic clear and singular?
- Is mobile experience equal in clarity and persuasion?
- Is anything decorative without strategic function?