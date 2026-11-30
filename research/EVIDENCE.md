# Technical research / 技术核查记录

研究日期：2026-11-30。固定 upstream：[ef7c46c111f4c075aa654100e035d4e23642b909](https://github.com/flizzywine/dsh-tavern/commit/ef7c46c111f4c075aa654100e035d4e23642b909)。源码中的日期、文档本身所述基准与本次阅读日期应区分。没有安装或连接真实 Tavern 环境，未使用付费模型，不能宣称实机验证。

## 证据级别

- S：直接阅读固定源码，确认所列代码路径的实现；不保证已追踪所有宿主/API 分支。
- D：阅读固定项目文档或规格，了解公开行为与设计目的；不等于运行实测。
- H：历史版本资料，需重新核实。
- E：教学示例或待执行实验，不是实测。

版本参数在 [docs/content.js](../docs/content.js) 的 facts 中集中维护；正文和页面通过引用呈现。下表侧重研究路径与结论边界。

| 知识点 | 证据 | 文件与定位 | 结论 / 边界 |
|---|---|---|---|
| Foreground Frame | S | [agent-input-frame.js](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/agent-input-frame.js)，createForegroundFrameBuilder | 内部对象包含 userInput、contributions、context、追踪信息；不是最终 API 消息。|
| Frame 投影 | S | foreground-frame-session-adapter.js，append | 首 step 检查 frameId 去重；可追加独立 snapshots 与动态 user message；动态为空时可能不生成该消息。|
| 人物卡字段 | S | card-reading.js；context-planner.js，play-card-snapshot/body | 可读字段清单与各用途 include 标记已检查。最终供应商序列及全部格式支持仍需测试。|
| Player Persona | S | player-personas.js，selectPlayerPersona / boundPlayerPersonaChange | 全局、卡绑定、对局覆盖及身份宏处理存在；完整 UI 与同步效果待测。|
| 固定背景 | S+D | session-stable-prefix.js；play-card-snapshots.js；docs/worldbook-search.md | 卡片稳定快照与世界书原文更新路径需要区分；不能说所有固定内容只注入一次或修改必须重开。|
| PHI 与卡 System Prompt | S | context-planner.js；card-system-prompt.js，cardSystemPromptSnapshot | PHI 在正文计划中标记 required；卡内 system_prompt 比较有效旧版本再生成变更。|
| 世界书基础规则 | S | worldbook-activation.js，worldBookSettings / activateWorldBook | 默认 scanDepth、预算、递归处理、局部条件与预算估算已读；具体值见世界书 facts。|
| 自动注入 | S+D | worldbook-auto-injection.js，rankBuiltIn/project；docs/worldbook-search.md | 关键词匹配、BM25、预算、冷却及标题提示；原生/插件路径可不同。|
| 世界书 Skill | D | docs/worldbook-search.md | 静态非常驻资料派生 Skill，动态/EJS/MVU 另行处理；需继续跟踪 host/worldbook.js 和实际工具加载。|
| 预设转换 | S | preset-conversion-preview.js，targetPhase | depth 注入优先中段，其他文本按 chatHistory 前后划分；材料 marker 不简单当文本重复。|
| 预设 runtime | S | runtime-presets.js；runtime-preset-lifecycle.js，withBack | front/middle/back；back 在本轮输入后、首次回复前，后续工具循环维持位置。无绝对强弱排名。|
| 内置 Prompt | S | prompt-catalog.js，SYSTEM_PROMPT_DEFINITIONS | 当前可自定义目录已检查；并非所有内部提示词，实际生效与角色需请求验证。|
| Agent 分工 | D | docs/architecture.md；docs/adr/0006-foreground-commits-before-derived-settlement.md | 架构设计描述前台和共享后台协作者，正文独立提交、派生任务版本校验；未执行测试。|
| Guide | S+D | guide-content.js；context-planner.js；plugin-api-prompt.md | 长度、数量校验与 user_guide 分类已检查，插件 Guide 的作用范围来自接口说明。|
| 原文记忆 | S+D | history-recall.js；story-compaction.js；docs/auto-compaction.md | 历史组织、BM25 及摘要中的原文检索提示；检索命中率没有实测。|
| 工作台 | D+S | docs/specs/card-workbench.md；card-reading.js | 五种入口、原版与工作版、字段及 raw 查阅；规格的旧兼容描述不能覆盖当前代码。|
| MVU | S+D | mvu-background-settlement.js；mvu-format.md | 结构化提交工具、校验、初值与面板约定；卡片具体脚本兼容性待测试。|
| Macro/Regex/模板 | S+D | runtime-content-projection.js；docs/worldbook-search.md | 原文、Session 与显示内容分层；动态条目需分处理链；完整兼容矩阵待测。|
| Tavern Helper | H | docs/tavern-helper-api-coverage.md | 报告有自身 2026-10-04 源码基准及后续补注；只能作为兼容研究入口。|
| 自动压缩 | S+D | auto-compaction.js，compactionPolicy；docs/auto-compaction.md | 默认手动，两种自动模式及边界校验；窗口未知暂停，真实 UI 未操作。|
| 原文保留/分卷 | S | story-compaction.js，retentionPlan、retainRecentStoryRounds、storyVolumePlan | 默认轮数受预算限制；分卷超过预算时合并较早卷；具体参数见 Compact facts。|
| 运行模型选择 | S | tavern-settings.js，defaultForegroundModel/defaultBackgroundModel/defaultWorkbenchModel/defaultCompactionModel/polishModel | 配置字段存在，UI、服务商支持与实际任务选用待实测。|
| 缓存与 usage | S | model-request-log.js，providerUsage；runtime-preset-lifecycle.js | 记录 disjoint usage buckets、缓存写入 TTL 分项；不将项目宣传数字视为保证。|
| 模型请求日志 | S | model-request-log.js，MODEL_REQUEST_KEEP_TURNS/BYTES、serializableRequest | 请求原文有保留边界；元数据脱敏不代表 messages/tools/system 已清除敏感信息。|
| UI/页面诊断 | D | docs/request-performance-diagnostics.md | 浏览器与服务端时间分段含义，需按 id 对齐，不能简单相加父子阶段或跨设备绝对时间。|
| 插件接口 | D | presets/tavern/skills/tavern-plugin/references/plugin-api-prompt.md | 文档给出 promptSection、turnSection、guideSource、worldbookSource/Entries、settlementTool 等及模式限制；实际执行未测。|
| 插件归属变化 | D | docs/plugin-ecosystem.md；README.md | 项目设计允许吸收插件思路；本项目按功能职责分类。具体文风联想、叙事插件状态待核实。|
| 速度、缓存率、文风质量 | D（项目陈述） | README.md | 不将项目方自述的 95% 以上命中、约 10 秒或质量优势当作独立测量。|

所有相对路径均在固定 upstream commit 下，可由 [网站研究依据](../docs/index.html#sources) 或 docs/content.js 的 sources 映射获取完整链接。

## 历史 Wiki 处理

用户提供的 [提示层装配历史版本](https://github.com/flizzywine/dsh-tavern/wiki/%E6%8F%90%E7%A4%BA%E5%B1%82%E8%A3%85%E9%85%8D/f06f70e9e20beb0463f7c2adb8c1873767af658f) 自述基准 DSHT 3.4.0。它是 Context Assembly 的研究线索，不是固定 commit 的完整规格。

不沿用十四级绝对强弱、固定十四条 Message、常驻内容只产生一次费用、Skill 不能承载事实等结论。Foreground Frame 的开发者命名词源尚未证实；Quick 用自然语言解释其行为，Deep 保留源码名称。历史插件截断值不公开当作现行参数。

## 后续实验（未运行）

1. 基础请求：建立最小卡，每个字段使用唯一标记。分别在普通、预设、Guide、插件、工具循环、兼容模式观察实际 role/content 与序列。
2. 生效测试：一次改一个字段；记录保存前后、同局下一轮、重开及压缩后的实际请求。特别区分固定卡背景、PHI、卡 system_prompt、静态/动态世界书。
3. 世界书：固定数据集验证主/次关键词、递归、预算、冷却、条目更新、压缩后恢复与 Skill 读取；比较原生和兼容路径。
4. 历史与压缩：记录模式、模型窗口、输入估算、实际使用量、压缩新增请求、摘要卷与原文保留数量。测试失败重试及检索。
5. MVU/脚本：最小好感度卡验证初始化、更新、拒绝非法字段、回退及面板刷新；复测复杂卡与不同 iframe/脚本环境。
6. 插件与设置：实际安装版本、可见设置项、来源/权限、模式支持；不根据旧 Wiki 推测当前可用状态。
7. 费用：同一模型供应商、卡与相近剧情长度，使用实际 usage 对账，比较压缩频率与缓存。价格另取当期官方 API 价格表。
8. 站点：静态验证已设置；真实浏览器、手机、GitHub Pages 发布仍需执行。

实验保存版本、commit、模型、设置、请求、结果、异常；日志脱敏。程序逻辑与模型遵循分开评估。

## V0.6 targeted research
- [worldbook-auto-injection.js](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/worldbook-auto-injection.js#L7-L89): native ranker activates with ignoreBudget, ranks multi-match candidates, stable sort, max five, skips oversized entries; receipts tied to epoch, versions and recently completed rounds. Plugin strategy can return references.
- [bm25.js](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/bm25.js#L1-L66): CJK unigrams/bigrams, Latin words, k1=1.5, b=0.75, term-frequency saturation and length normalization. The browser demo reproduces scoring mathematics on a small synthetic corpus but not the entire activation engine.
- [story-compaction.js](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/story-compaction.js#L66-L238): recent default 10, 25% window budget, volume budget 15%; older volumes only merged when over budget. [auto-compaction.js](https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/auto-compaction.js#L10-L112) validates modes and thresholds, tracks baseline, suppresses no-progress repetition.
- [ST World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/) and [DeepSeek cache](https://api-docs.deepseek.com/zh-cn/guides/kv_cache/) consulted for generic comparison and usage explanation (2026-11-30). No live comparison or costs verified.
- [Anonymized request case](REQUEST_CASE.md) is observed evidence for one request only. No private prompt, reasoning, conversation text, session IDs or credentials are published.
