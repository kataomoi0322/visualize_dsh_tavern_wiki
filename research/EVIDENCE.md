# Research evidence — 2026-11-30

Pinned upstream: [ef7c46c111f4c075aa654100e035d4e23642b909](https://github.com/flizzywine/dsh-tavern/commit/ef7c46c111f4c075aa654100e035d4e23642b909). This is a source review, not an installation or live-model test.

| Claim | Status | Evidence / boundary |
|---|---|---|
| Frame is an internal structured object, not a synonym for a Message | source confirmed | [agent-input-frame.js](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/agent-input-frame.js); builder deep-freezes userInput, contributions, context, trace identifiers |
| Adapter runs only at first step, deduplicates frameId, can emit snapshots plus dynamic user message | source confirmed | [adapter](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/foreground-frame-session-adapter.js); empty dynamic text may produce no frame message |
| Card fields and PHI have distinct treatment | source confirmed at planner | [planner](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/context-planner.js); final provider request not captured |
| Stable card/persona sections persist as snapshots | source confirmed | [stable prefix](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/session-stable-prefix.js); exact rebuild behavior across modes remains to test |
| Worldbook default scan 2 messages; BM25 ranking; max 5 automatic entries; cooldown 10 completed turns | docs + code partial | [docs](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/worldbook-search.md), [ranker](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/worldbook-auto-injection.js); default scan depth not separately traced |
| Worldbook static constants are read in fixed prefix each request, and eligible static nonconstant entries can become skills | documented | [worldbook](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/worldbook-search.md); runtime projection not exhaustively traced |
| Preset back follows input, precedes first response, stays there for later tool steps | source confirmed | [preset lifecycle](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/runtime-preset-lifecycle.js); no absolute strength ranking |
| 9 configurable system prompt entries at this commit | source confirmed | [catalog](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/prompt-catalog.js); not all internal prompts, not permanent count |
| Manual compaction default; auto modes N=1–1000 turns or X=10–95% | documented | [auto-compaction](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/auto-compaction.md); UI/setting validation not independently executed |
| Summary volumes merge at 15% of window; original events retained; most recent 10 turns retained per catalog | documented/source description | [auto-compaction](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/auto-compaction.md), [catalog](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/prompt-catalog.js), [summary prompt](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/prompts/story-compaction.md); exact retention under pressure requires test |
| Plugins can add per-turn and static prompts, worldbook sources and settlement tools | documented interface | [plugin API](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/presets/tavern/skills/tavern-plugin/references/plugin-api-prompt.md); execution and compatibility not tested |
| Front/back task split, card editor, memory retrieval, MVU, script mode | project documentation | [README](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/README.md); speed/quality claims are not benchmarks |
| 95% cache and 10 seconds per round | project claim only | README; no independent benchmark |

## Historical Wiki
The supplied Prompt Assembly Wiki uses DSHT 3.4.0. Do not reuse its fourteen-level absolute prompt ranking, its claim that fixed messages incur one-time input costs, or its claim that Skill cannot carry facts. Its plugin-specific cutoffs and implementation details are historical, not verified at the pinned commit.

## Remaining verification
- End-to-end provider request traces (native, compatibility, plugin modes, initial/continued/tool-loop/compacted turns).
- Complete current field import support; card/preset mutation and stable prefix rebuild behavior.
- Worldbook recursion, dynamic/EJS/MVU compatibility, source-code defaults and cooldown behavior after compaction.
- Settings UI/defaults, background model configuration and actual usage accounting.
- Current feature status (style reference, posture, narrative plugins), plugin compatibility, real installation.
- Live cost experiments with equal-length comparable sessions and provider usage data.
- Browser accessibility and GitHub Pages deployment checks for this independent site.

## Test protocol
Use a synthetic card with unique marker strings per field; record request before and after changing exactly one setting. Redact keys and private content. Repeat with no preset, preset enabled, tool call, compaction and plugins. Record provider, model, app version and commit. Check both message role and content. Store metrics separately from conclusions. Do not infer model obedience merely from ordering.
