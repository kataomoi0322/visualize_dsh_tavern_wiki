# DSH Tavern 项目蓝图 V0.6 · 教学大纲基准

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
Static HTML/CSS/JS in docs/ avoids dependencies and backend. CURRICULUM.md is the canonical teaching scope; docs/outline.js maps its stable section IDs to the website. docs/lessons.js holds revised sample lessons; docs/content.js holds draft articles and shared version facts. Hash navigation supports GitHub Pages project subpaths and direct linking. No deployment enabled in this pass. Initial short article drafts combine some planned subchapters; full-length chapters remain future work.

## Responsive design
Mobile support is a required deliverable. Collapse the knowledge sidebar into an explicit touch-friendly navigation/search control, keep reading and interactive demos within the viewport, preserve deep links and desktop navigation. Verify on real mobile browsers before declaring device compatibility.

## V0.6 acceptance contract
The user-supplied full outline is retained and expanded with learning questions and outcomes in CURRICULUM.md (68 numbered headings, 388 list entries, plus field and prompt tables). Existing article IDs remain stable; mapping in docs/outline.js is a cross-reference, not coverage certification. Do not silently delete or merge learning objectives. P19 is a proposed principle, not yet explicitly approved; retaining the original outline is part of the requested correction.

Each reviewed sample must have a concrete outcome, a continuous, scannable Quick lesson, a mechanism-focused Deep Dive, relevant examples, source/verification limits, a practical self-check, prerequisites and next-step links. Full coverage requires per-objective evidence; placeholders and links do not count. User-provided request examples must be sanitized and limited to necessary structural metadata; no raw prompts, private story, credentials, reasoning or session identifiers in the public repository.

UI: Apple-inspired restrained visual hierarchy, mobile first, large touch targets, visible reading state, optional focus mode, no autoplay, short interruptible transitions, prefers-reduced-motion support. Do not claim ADHD suitability without user testing.

## 已确认的教学与内容设计

Quick Version 负责建立可应用的基本认知；文字连续、可扫描，不能以字数或固定阅读时间替代教学成果。Deep Dive 在相应主题中解释数据结构、执行逻辑、算法、设计理由、边界与验证，只有源码或实测支持的结论才能相应标记。章节的递进由核心问题及知识依赖体现，不强制阅读顺序。

交互教学的目标是让读者改变输入、条件、数量或状态，并看到知识机制的输出如何变化。普通分页、Flash Card、进度条、动画和导航不是知识实验。是否需要图解、模拟、对照、真实日志或静态说明，由每个章节的学习成果决定；不要求每个知识点都有独立交互组件。详细互动、布局、动画形式及视觉风格在逐章内容细化时决定。

设计要求：Apple-inspired 的克制视觉层级、平滑且短暂的状态过渡；手机优先，正常滚动阅读，触控面积充分；提供专注阅读和减少动画选择。不强制答题解锁或重复点击。是否真正改善 ADHD 用户体验，需实际读者验证。

## 需求驱动入口（与完整知识树共用内容）

| 入口 | 问题与操作范围 | 主要知识章节 |
| --- | --- | --- |
| A 我要开始玩人物卡 | A.1 DSH 与 DSH Tavern 是什么；A.2 安装、更新与启动；A.3 模型与 API；A.4 导入人物卡；A.5 是否需要世界书和预设；A.6 选择开场白与游玩；A.7 对话、重新生成与存档 | T1、2.1、2.2、2.3、4.2、6.6 |
| B 我要制作或修改人物卡 | B.1 工作台定位；B.2 从零创建；B.3 修改现有卡；B.4 世界书与预设；B.5 从小说提取人物；B.6 测试；B.7 卡片 Agent 调试 | 2.1–2.4、3.7.6、4.8、T5 |
| C 我要改善游玩体验 | C.1 文风；C.2 OOC；C.3 剧情停滞；C.4 引导剧情；C.5 长期记忆；C.6 状态栏与界面；C.7 辅助功能 | 2.1.4、2.3、T4、5.4–5.6 |
| D 我要减少游玩成本 | D.1 越玩越贵；D.2 缓存；D.3 压缩；D.4 压缩频率；D.5 每轮压缩是否省钱；D.6 前后台模型；D.7 减少不必要上下文；D.8 实际费用 | 1.2、3.2、T6 |
| E 我遇到了问题 | E.1 回复越来越短；E.2 越来越慢；E.3 忘记剧情；E.4 世界书未生效；E.5 预设未生效；E.6 状态栏不更新；E.7 美化异常；E.8 API、网络及模型错误；E.9 日志和调试 Agent；E.10 修改后未生效 | 2.1.4、2.2.6、2.3.4、3.7.3、3.7.6、4.5、4.8、T5、T6 |
| F 我想探索插件生态 | F.1 插件类型；F.2 寻找及安装；F.3 改善体验；F.4 兼容性；F.5 冲突排查；F.6 开发 | T7 |

上表为需求导航的完整规划，不代表 45 个旧节点或目前网站的入口已经全部覆盖。操作路径优先引用核实后的官方文档。

## 研究与维护

采用三个维护层级：通用原理、DSH 架构实现、功能版本资料。按功能职责保留文章；例如文风联想即使由插件转为内置、移除或恢复，也只需更新版本事实。官方 Wiki（包括历史《提示层装配》）是研究材料，需对照固定源码及运行记录；不直接继承历史绝对 Prompt 强弱表或未经核查的默认值。常用英文术语保留，Foreground Frame 仅在需要源码定位时解释其内部结构，Quick 直接描述本轮动态信息如何提供给模型。

研究资料见 [research/EVIDENCE.md](research/EVIDENCE.md)，匿名请求案例见 [research/REQUEST_CASE.md](research/REQUEST_CASE.md)。贯穿教学使用艾琳与银月图书馆，真实请求只展示必要脱敏结构、非敏感教学改写与已确认的统计，不发布私人游戏正文。真实运行、源码事实、官方说明及教学模拟必须明确区分。

## 内容建设与验收顺序

1. 依据 [CURRICULUM.md](CURRICULUM.md) 的编号、原始知识点、核心问题和学习成果确定章节范围，保留知识之间的关系。
2. 对需要版本依据的内容进行针对性研究，记录固定源码、证据级别及未验证问题。
3. 写好 Quick 与 Deep 的连续正文，选择真正有助于理解的图解或交互；无需预先锁定组件形式。
4. 对照学习成果、原始列表与表格逐项检查内容；实际案例和自测用于验证理解，不能仅因存在链接或关键词就标记完成。
5. 实现与测试手机/桌面阅读、互动及可访问性，最后核对线上部署；不同验证状态独立记录于 [review/ACCEPTANCE.md](review/ACCEPTANCE.md)。

本轮确立大纲和写作要求，不改变网站实现、已发布样板或现有研究状态。P19 仍未单独编号确认，大纲完整性作为既有明确要求执行。
