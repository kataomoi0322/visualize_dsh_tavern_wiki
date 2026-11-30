# Project blueprint V0.5

Goal: non-official interactive DSH Tavern education. Dual navigation: goal-driven (play, create, improve, reduce cost, troubleshoot, plugins) and Tier 1–7 systematic learning. Quick Version + Deep Dive, linked articles. Keep stable concepts separate from version-dependent implementation; no duplicated fact registry.

## P01–P18
1. P01 Goal-driven navigation: no mandatory learning path.
2. P02 Quick / Deep reading depth, shared evidence.
3. P03 Interactive visualization of knowledge: readers manipulate inputs, conditions, quantities or state and observe the resulting mechanism. Ordinary navigation, paging, cards and animations do not count as a teaching experiment.
4. P04 Traceable source and version for implementation claims.
5. P05 Natural terms; retain English when useful.
6. P06 Consistent minimal glossary.
7. P07 Separate enduring principles from implementation.
8. P08 Single source of truth.
9. P09 Link official Wiki for operation details.
10. P10 No duplicate changelog; update changes that matter.
11. P11 Practical relevance; exclude sampling parameters without use cases.
12. P12 Distinguish facts, documentation, source reasoning, tests and simulations.
13. P13 Terminology minimalism: explain behavior in plain language. Foreground Frame only when discussing source; no invented replacement jargon.
14. P14 Learning Outcome: each lesson must enable a concrete explanation, prediction or action.
15. P15 Progressive Learning: connect prior knowledge to the next problem; preserve optional paths.
16. P16 Learning by Doing: use relevant inline interactive examples and realistic verification steps; show the causal relationship between inputs and results. Quick Version is continuous, scannable prose, not mandatory flash cards.
17. P17 Implementation Depth: explain actual data structures, flow, algorithms where relevant, design reasons, limits and evidence.
18. P18 Explain the Why: explain the problem, motivation and consequences of implementation choices.

## Curriculum
T1 LLM, Token, Context Window, messages/roles, prompt/injection, tool basics.
T2 Character Card (formats, fields, PHI, injection, extensions), Worldbook (ST vs DSH, trigger, retrieval, compatibility), Preset (front/middle/back), combined context.
T3 Agent/Harness/turn, task split, system prompts, tool calling, skill, lifecycle, Context Assembly (structure, stable prefix, dynamic messages, updates, snapshots, role/position, actual request analysis).
T4 Guide, rewrite/polish, script, choice, memory, NPC records, writing Skill, workbench, style reference, state and narrative aids.
T5 Macro, Regex, EJS, MVU, helper scripts, interactive UI.
T6 Context pressure, cache, compact, frequency, billing, actual settings, optimization.
T7 Plugin basics, DSH/Tavern distinction, ST compatibility, installation and debugging, registry, developer references.

## Maintenance
Evergreen knowledge / DSH implementation / feature reference. Categorize by purpose rather than built-in vs plugin. Historical wiki is a research lead, not current authority. Never claim fixed prompt-strength hierarchy or guaranteed cost/speed/quality. Preserve original story example (艾琳 / 银月图书馆) for visual teaching.

## Implementation decisions
Static HTML/CSS/JS in docs/ avoids dependencies and backend; article data in docs/content.js is canonical. Hash navigation supports GitHub Pages project subpaths and direct linking. No deployment enabled in this pass. Initial short article drafts combine some planned subchapters; full-length chapters remain future work.

## Responsive design
Mobile support is a required deliverable. Collapse the knowledge sidebar into an explicit touch-friendly navigation/search control, keep reading and interactive demos within the viewport, preserve deep links and desktop navigation. Verify on real mobile browsers before declaring device compatibility.

## V0.6 acceptance contract
The user-supplied full outline is retained in CURRICULUM.md (68 numbered headings, 388 list entries, plus field and prompt tables). Existing article IDs remain stable; mapping in docs/outline.js is a cross-reference, not coverage certification. Do not silently delete or merge learning objectives. P19 is a proposed principle, not yet explicitly approved; retaining the original outline is part of the requested correction.

Each reviewed sample must have a concrete outcome, a continuous, scannable Quick lesson, a mechanism-focused Deep Dive, relevant examples, source/verification limits, a practical self-check, prerequisites and next-step links. Full coverage requires per-objective evidence; placeholders and links do not count. User-provided request examples must be sanitized and limited to necessary structural metadata; no raw prompts, private story, credentials, reasoning or session identifiers in the public repository.

UI: Apple-inspired restrained visual hierarchy, mobile first, large touch targets, visible reading state, optional focus mode, no autoplay, short interruptible transitions, prefers-reduced-motion support. Do not claim ADHD suitability without user testing.
