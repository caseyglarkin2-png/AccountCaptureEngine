---
description: "Generate the full DWTB public-site strategy package and revised final plan before implementation"
name: "DWTB Public Site Plan"
argument-hint: "Optional constraints: timeline, stakeholder notes, offer details, proof assets"
agent: "agent"
---
Use [.github/copilot-instructions.md](../copilot-instructions.md) as the governing standard.

Task: produce the pre-implementation strategy package for the DWTB public-facing rebuild.

Hard constraints:
- This is a full rebuild, not a reskin.
- Core tension must remain: Quality or Quantity, that is the question.
- The work must feel premium, provocative, concise, and conversion-oriented.
- No implementation code in this output.
- No section sprawl, no duplicated messaging, no vanity-first proof framing.

If the user provided extra arguments with this prompt, treat them as additional constraints and incorporate them explicitly.

Return output in this exact sequence.

1. Alignment Snapshot
- Creative thesis in 3 to 5 lines.
- Public narrative arc in 6 steps.
- Recommended page structure with section count and intent.

2. Creative Direction Memo
- Emotional thesis.
- Strategic rationale.
- What the right buyer should feel, think, and do.
- What to avoid.

3. Information Architecture
- One-page structure or lean page system.
- For each section: goal, key message, proof element, CTA behavior.
- Rationale for proof placement and progression.

4. Design Direction
- Visual concept and art direction.
- Typography and layout hierarchy strategy.
- Motion and interaction philosophy.
- Component hierarchy and spacing discipline rules.
- Mobile-first behavior notes.

5. Copy Direction
- Hero headline options.
- Hero subhead options.
- Section-level copy blocks.
- Proof framing language tied to pipeline outcomes.
- CTA copy options with recommended primary CTA.
- Anti-jargon guardrails.

6. Atomic Build Plan
Provide a task table where each task includes:
- Task ID
- Objective
- Files or components likely touched
- Validation method
- Definition of done
- Dependencies
- Estimated effort

7. Sprint Plan
- Sequence of small, buildable sprints.
- Each sprint must end with demoable software.
- Include sprint objective, included tasks, demo scope, and exit criteria.
- Keep scope explicit and non-overlapping.

8. Critique Pass
Act as the UX Critic and challenge the package.
- Give 1 to 10 scores for messaging clarity, strategic tension, conversion logic, proof credibility, UX sharpness, and scope discipline.
- List weaknesses and risks in severity order.
- Propose concrete improvements.

9. Revised Final Plan For Approval
- Incorporate the critique.
- Show what changed and why.
- Present the revised final package ready for approval.
- End with an explicit approval gate question before implementation.

Quality bar:
- Opinionated, specific, and commercially literate.
- Tie claims to buyer behavior and pipeline impact.
- Avoid filler, soft agency language, and generic SaaS phrasing.
- Keep output concise but complete.
