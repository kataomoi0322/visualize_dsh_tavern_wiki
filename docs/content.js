window.KNOWLEDGE = {
  "tiers": [
    "快速上手与排错",
    "模型与上下文",
    "核心资源与注入",
    "Agent 与 Harness",
    "DSH 功能与玩法",
    "人物卡生态",
    "性能与费用",
    "插件生态"
  ],
  "goals": [
    [
      "开始游玩",
      "安装、导卡、第一轮剧情",
      [
        "start",
        "card",
        "preset"
      ]
    ],
    [
      "制作或修改人物卡",
      "工作台、世界书、变量",
      [
        "workbench",
        "card",
        "worldbook",
        "mvu"
      ]
    ],
    [
      "改善游玩体验",
      "文风、剧情、长期记忆",
      [
        "guide",
        "style",
        "rewrite",
        "script",
        "memory"
      ]
    ],
    [
      "降低游玩成本",
      "Token、缓存、压缩",
      [
        "cost",
        "cache",
        "compact",
        "frequency",
        "settings"
      ]
    ],
    [
      "问题排查",
      "回复短、设定失效、状态栏",
      [
        "troubleshoot",
        "pressure",
        "assembly",
        "worldbook",
        "mvu"
      ]
    ],
    [
      "探索插件",
      "插件原理与目录",
      [
        "plugin",
        "registry"
      ]
    ]
  ],
  "articles": [
    {
      "id": "llm",
      "tier": 1,
      "title": "LLM：模型如何生成文字？",
      "quick": "模型根据已有信息预测后续 Token，逐步生成回复。酒馆负责提供角色设定、对话和工具。",
      "deep": "模型的训练知识与请求输入是两类信息。生成过程不是读取数据库中的固定答案，模型可能生成不准确的事实。聊天应用可以保存会话，但模型通常依赖每次请求提供的有效上下文。空白 Context 是教学假设，服务商仍可能提供内部指令。",
      "related": [
        "token",
        "message"
      ],
      "refs": []
    },
    {
      "id": "token",
      "tier": 1,
      "title": "Token 与 Context Window",
      "quick": "Token 是模型处理文本的基本单位。Context Window 是一次推理可容纳的信息容量。",
      "deep": "Token 与字数不能一比一换算，语言、模型 tokenizer、标点和代码都会改变数量。输入、输出及推理预算如何共享窗口由供应商决定。历史消息、工具定义、工具结果和动态设定可能占用输入预算。界面存档长度不等于有效 Context 长度。",
      "related": [
        "message",
        "pressure",
        "cost"
      ],
      "refs": []
    },
    {
      "id": "message",
      "tier": 1,
      "title": "Message、Role 与 Prompt",
      "quick": "酒馆把内容组织成带角色的消息，模型根据整个请求生成下一段内容。",
      "deep": "常见聊天 API 区分 system、user、assistant 等角色；工具结果可能使用 tool 或供应商专用结构。Prompt 是提供给模型的指令及相关输入，Context 还包括历史与工具信息。消息角色和位置都可能影响模型行为；不同 API 并不共享完全一致的消息格式。",
      "related": [
        "tool",
        "assembly",
        "card"
      ],
      "refs": []
    },
    {
      "id": "injection",
      "tier": 1,
      "title": "上下文注入",
      "quick": "给模型增加艾琳的身份、图书馆设定或写作要求，就能改变回复。",
      "deep": "注入是应用将额外内容放入请求的过程。固定设定、每轮动态信息、历史更新、按需读取都可以提供 Context。正常功能注入与攻击者试图操纵应用的 Prompt Injection 属于不同语境。验证注入应查看实际请求，而不能只依据界面的配置。",
      "related": [
        "card",
        "worldbook",
        "preset",
        "assembly"
      ],
      "refs": []
    },
    {
      "id": "card",
      "tier": 2,
      "title": "人物卡 Character Card",
      "quick": "人物卡存储角色、故事起点与相关游玩资源。PNG 卡不只是头像，也可能携带结构化数据。",
      "deep": "常见字段有 name、description、personality、scenario、first_mes、mes_example、alternate_greetings、system_prompt、post_history_instructions、character_book、extensions。不同格式支持范围不同。固定人物字段、玩家 Persona、开场白、扩展脚本各有处理路径。源码中的 play-card-snapshot 与 body 使用不同 include 参数，说明角色基本设定不需要在每轮动态部分再次加入。修改后的生效时间需检查实际会话，不要把整张卡当成一段 system message。",
      "related": [
        "phi",
        "worldbook",
        "preset",
        "assembly",
        "workbench"
      ],
      "refs": [
        "context",
        "prefix",
        "readme"
      ]
    },
    {
      "id": "phi",
      "tier": 2,
      "title": "PHI 与卡内 System Prompt",
      "quick": "PHI 是人物卡中的额外生成指令，可以写与这张卡有关的要求。",
      "deep": "常见字段 post_history_instructions。固定源码的 body planner 将 PHI 标记 required，生成 post_history section；卡内 system_prompt 则有独立更新逻辑。字段名含 history 不保证在最终 API 中紧随全部历史。用同一张测试卡分别更改两项、查看下一请求与实际输出，可验证生效时机和位置。",
      "related": [
        "card",
        "preset",
        "assembly"
      ],
      "refs": [
        "context",
        "adapter"
      ]
    },
    {
      "id": "worldbook",
      "tier": 2,
      "title": "世界书：按需提供设定",
      "quick": "将大量世界设定拆成条目，需要时再提供给模型。常驻适合持续需要的背景，条件激活适合场景资料。",
      "deep": "传统酒馆常用关键词、扫描深度、插入位置、递归等规则。DSH 原生策略还支持自动注入和主动检索。固定源码文档称：默认扫描最近两条符合条件的玩家或助手消息；关键词命中后用 BM25 排序，在预算内最多自动注入五条，非常驻静态条目有十个已完成剧情回合冷却。代码中的 MAX_ENTRIES 与 COOLDOWN_ROUNDS 与文档一致。未自动选中的内容仍可能被 Agent 主动读取；动态模板、MVU 与常驻内容另有路径。静态常驻条目按文档在请求固定前部读取最新原文。不要将 SillyTavern 的递归、深度等语义直接套用到 DSH；具体兼容性需测试。",
      "related": [
        "skill",
        "assembly",
        "cache",
        "troubleshoot"
      ],
      "refs": [
        "world",
        "rank"
      ]
    },
    {
      "id": "preset",
      "tier": 2,
      "title": "预设 Preset",
      "quick": "预设是可复用的生成要求，例如文风、人称、叙述节奏。DSH 有内置规则，外部预设并非必需。",
      "deep": "固定源码的 runtime-preset-lifecycle 将 front 放在前部；middle 参与本轮组装；back 位于本轮输入后、首次 assistant 回复前。发生工具循环时 back 保持在原位置，避免改变前一轮模型输出之前的前缀。导入的 Role 可能被运行时转换。不能根据位置直接宣称 back 一定最强；需同时检查角色、内容、模型与冲突。",
      "related": [
        "phi",
        "guide",
        "assembly",
        "cache"
      ],
      "refs": [
        "preset",
        "readme"
      ]
    },
    {
      "id": "agent",
      "tier": 3,
      "title": "Agent 与 Harness",
      "quick": "模型生成内容；Harness 组织请求、执行工具、管理会话；Agent 在这些能力下完成任务。",
      "deep": "一次玩家 Turn 可能涉及前台正文、工具循环、候选和后台任务等多个模型请求。DSH Tavern 的 README 介绍任务拆分，但分工不等于每个任务都有独立 Agent，也不保证更快或更便宜。区分任务、Session、模型调用和完整剧情回合。",
      "related": [
        "tool",
        "assembly",
        "settings",
        "cost"
      ],
      "refs": [
        "readme",
        "frame"
      ]
    },
    {
      "id": "prompt",
      "tier": 3,
      "title": "内置 System Prompt",
      "quick": "不用外部预设也能游玩，因为 Tavern 有自己的正文与辅助任务指令。",
      "deep": "固定源码 prompt-catalog 列出可编辑条目：system-append、story、script-story、polish、polish-guidance、candidate-story、candidate-script、story-compaction、card-workspace。各条目服务不同用途；改精修规则不会自动改变普通正文规则。system-append 的设计是跨前台、后台、卡片 Agent 提供附加指令；不要把每个名为 system 的设置都当成最终 API 的 system role。",
      "related": [
        "preset",
        "assembly",
        "workbench",
        "compact"
      ],
      "refs": [
        "prompt",
        "context"
      ]
    },
    {
      "id": "tool",
      "tier": 3,
      "title": "Tool Calling",
      "quick": "模型可以请求工具读取资料或提交结果，程序执行后将结果交回模型。",
      "deep": "Tool Definition 描述能力和参数；Tool Call 是模型提出的请求；Tool Result 是执行结果。工具是否真正执行由宿主验证。模型可能需要再次推理才能利用结果，因此一次 Turn 可以有多次请求。DSH 的世界书检索和插件结算工具是实际例子。",
      "related": [
        "skill",
        "worldbook",
        "agent",
        "plugin"
      ],
      "refs": [
        "world",
        "plugin"
      ]
    },
    {
      "id": "skill",
      "tier": 3,
      "title": "Skill：按需使用知识与方法",
      "quick": "Skill 可以把写作方法或相关资料组织起来，需要时再读正文。",
      "deep": "Skill 的名称和简介帮助模型发现能力，正文及 references 在适当时机读取。按需读取有助于减少无关常驻内容，但模型可能没有识别到需要读取的资料。DSH 世界书文档描述将符合条件的静态非常驻条目生成 Skill；原始世界书仍是事实来源。Skill 可以承载事实，也可承载方法；必须持续可见的内容需要额外设计。",
      "related": [
        "worldbook",
        "tool",
        "style",
        "cache"
      ],
      "refs": [
        "world",
        "readme"
      ]
    },
    {
      "id": "assembly",
      "tier": 3,
      "title": "Context Assembly：模型实际收到了什么？",
      "quick": "酒馆收集人物设定、规则、世界书、历史和本轮动态信息，再组织成模型请求。",
      "deep": "固定源码 agent-input-frame.js 的 ForegroundFrame 是内部对象，包含 frameId、turn、userInput、context、contributions、source、diagnostics 等，并非直接等价于一条 Message。foreground-frame-session-adapter.js 在第一步将内容投影为零条或多条消息，排除重复 frameId；世界书快照、写作规则变更、卡 system_prompt 更新及能力更新可以分开追加，剩余动态内容才形成 role=user 的 foreground-frame 消息。context-planner.js 将 Guide、PHI、剧本、变量等分类。适合用自然语言解释本轮动态信息，源码索引保留 Foreground Frame。实际 API 的完整顺序还受宿主、预设、模式、插件及工具循环影响。消息创建频率、可见性、费用、指令遵循是四个独立维度。",
      "related": [
        "message",
        "card",
        "phi",
        "worldbook",
        "preset",
        "cache",
        "compact",
        "plugin"
      ],
      "refs": [
        "frame",
        "adapter",
        "context",
        "prefix",
        "preset"
      ]
    },
    {
      "id": "guide",
      "tier": 4,
      "title": "Guide：控制当前对局的方向",
      "quick": "告诉酒馆这局接下来希望怎么发展，例如逐渐揭露地下室的秘密。",
      "deep": "Guide 是当前对局的持续指引；与可复用预设、人物固定设定的使用范围不同。固定源码的 planner 会把 Guide 整理为 user_guide section，并标记 required。它能够影响写作，但不保证每条指令都被模型遵循。插件也可以通过 guideSource 提供 Guide；不同任务可见范围需依据接口与日志判断。",
      "related": [
        "phi",
        "preset",
        "assembly",
        "plugin"
      ],
      "refs": [
        "context",
        "plugin"
      ]
    },
    {
      "id": "rewrite",
      "tier": 4,
      "title": "重新生成、重写与精修",
      "quick": "普通重试适合不满意的生成；带意见重写可保留具体要求；精修适合局部修改。",
      "deep": "README 描述按意见重写。prompt-catalog 中 polish 与 polish-guidance 是专门的精修规则，精修通过工具定位并提交修改。不同操作可能重跑部分任务或影响后续历史，不能保证缓存不变。重要剧情先保存副本，再核对修改后的正文和变量。",
      "related": [
        "prompt",
        "mvu",
        "troubleshoot"
      ],
      "refs": [
        "readme",
        "prompt"
      ]
    },
    {
      "id": "script",
      "tier": 4,
      "title": "剧本模式与候选项",
      "quick": "剧本为故事提供主线，候选项提供玩家下一步行动建议。",
      "deep": "README 表明剧本可按片段读取；context-planner 为正文添加 script-story 及 script_reference。候选生成有专用 Prompt。剧本是参考材料，未游玩的段落不能直接视为已经发生的事实。具体分支、进度及候选模式请按当前版本操作。",
      "related": [
        "guide",
        "agent",
        "prompt"
      ],
      "refs": [
        "readme",
        "context",
        "prompt"
      ]
    },
    {
      "id": "memory",
      "tier": 4,
      "title": "长期记忆与人物档案",
      "quick": "把历史原文保存起来，模型需要时可以回查；人物档案可以帮助维持 NPC 一致性。",
      "deep": "历史保存、当前 Context 与检索是三件事。README 声明支持历史原文检索与人物档案生成，压缩文档进一步描述按轮次和关键词查原文。检索是否命中取决于查询、索引和模型决策；不能保证永不忘记。",
      "related": [
        "compact",
        "skill",
        "worldbook"
      ],
      "refs": [
        "readme",
        "compact"
      ]
    },
    {
      "id": "workbench",
      "tier": 4,
      "title": "卡片工作台：创建与修改人物卡",
      "quick": "用自然语言告诉卡片 Agent 想改什么，例如让艾琳对陌生人更谨慎。",
      "deep": "官方 README 描述先提方案、确认后写入，以及基于游玩日志进行调试。开始前导出或复制原卡；明确修改字段、预期效果和不能变化的设定；应用后检查实际字段，再用新对局或当前对局的生效机制测试。工作台还能处理世界书和预设。",
      "related": [
        "card",
        "worldbook",
        "preset",
        "troubleshoot"
      ],
      "refs": [
        "readme",
        "prompt"
      ]
    },
    {
      "id": "style",
      "tier": 4,
      "title": "文风参考、写作 Skill 与辅助功能",
      "quick": "可以用写作样例、Skill、Guide 或预设改善正文风格；选择适合当前任务的方法。",
      "deep": "样例提供风格参考，指令描述要求，Skill 可组织具体写法。文风联想的功能归属与可用性会随版本变化，本项目不追踪每次迁移。人物姿势、剧情规划及判定同样按职责分类；具体开关和兼容状态以当期官方资料与实测为准。",
      "related": [
        "guide",
        "skill",
        "preset",
        "plugin"
      ],
      "refs": [
        "readme"
      ]
    },
    {
      "id": "macro",
      "tier": 5,
      "title": "Macro 与 EJS",
      "quick": "Macro 用于替换占位符；EJS 等模板可以根据数据和条件生成文本。",
      "deep": "例如 char 与 user 占位符替换成名称。模板渲染发生在应用层，并非让模型执行 JavaScript。脚本有副作用时不能把重复渲染当作安全的纯读取操作。DSH 世界书文档明确区分静态资料、宏、EJS 和动态条目。",
      "related": [
        "worldbook",
        "assembly",
        "mvu"
      ],
      "refs": [
        "world",
        "context"
      ]
    },
    {
      "id": "regex",
      "tier": 5,
      "title": "Regex：文本处理与显示",
      "quick": "正则匹配、提取或替换文本，可用于清理标记和前端美化。",
      "deep": "同一段文字可能有存档版本、发送给模型的版本与 UI 展示版本。排错时逐层检查原文、规则、处理阶段与最终结果；不要仅凭页面看起来正确就断定模型也收到了相同内容。DSH 兼容范围需用具体卡验证。",
      "related": [
        "card",
        "mvu",
        "troubleshoot"
      ],
      "refs": [
        "readme"
      ]
    },
    {
      "id": "mvu",
      "tier": 5,
      "title": "MVU 与交互式状态栏",
      "quick": "好感度等状态可以保存在变量里，界面根据变量渲染，而无需模型每轮重新写整个状态栏。",
      "deep": "变量初始化、更新规则、后台结算、校验与 UI 渲染需要分开理解。固定模板可以减少输出格式崩坏，但变量更新、脚本或显示仍可能出错。酒馆助手脚本与 HTML/CSS/JavaScript 可以实现小手机、状态面板等界面。官方 README 声明支持 MVU 与部分酒馆助手资源；具体运行能力须针对卡验证。",
      "related": [
        "macro",
        "regex",
        "agent",
        "plugin",
        "troubleshoot"
      ],
      "refs": [
        "readme",
        "world",
        "plugin"
      ]
    },
    {
      "id": "pressure",
      "tier": 6,
      "title": "为什么上下文越来越长，回复可能变短？",
      "quick": "对话历史与每轮附加信息不断增加，模型可用空间可能变少。回复变短还可能有其他原因。",
      "deep": "检查有效上下文估算、模型窗口、输出限制、结束原因、网络中断、规则与重写模式。上下文压力可能触发裁剪或压缩；required 是组装策略的标记，不是模型必定遵循的保证。先排除其他原因，再决定是否压缩或缩减背景。",
      "related": [
        "token",
        "assembly",
        "compact",
        "troubleshoot"
      ],
      "refs": [
        "compact",
        "context"
      ]
    },
    {
      "id": "cache",
      "tier": 6,
      "title": "Prompt Cache：重复输入为何可能更便宜？",
      "quick": "供应商可能复用相同前缀的计算，使重复输入成本或延迟降低。",
      "deep": "缓存命中依赖供应商、模型、请求前缀与缓存政策。相同内容在后续有效请求中仍占上下文；缓存不等于释放窗口。修改前缀、工具定义或系统规则可能降低命中。DSH 的预设 back 在工具循环中的稳定位置具有明确的缓存设计考虑。项目 README 的性能数字是项目方报告，不是用户保证。",
      "related": [
        "assembly",
        "compact",
        "cost"
      ],
      "refs": [
        "preset",
        "readme"
      ]
    },
    {
      "id": "compact",
      "tier": 6,
      "title": "Compact：上下文压缩",
      "quick": "把较早剧情整理成摘要，使后续推理使用更短的历史，同时保留原始存档。",
      "deep": "固定源码 docs/auto-compaction.md 描述默认手动模式、按轮数或窗口比例的互斥自动模式、安全边界联合压缩前台与绑定后台、原始记录保留。剧情摘要按卷保存，累计摘要超过窗口一定比例时才合并；具体值见研究表。prompt-catalog 描述最近十轮原文保留，story-compaction 指定剧情、人物、关系、世界、物品、伏笔、当前状态与玩家意图等摘要内容。压缩可能遗漏细节，并且通常需要额外模型请求。",
      "related": [
        "memory",
        "cache",
        "frequency",
        "cost"
      ],
      "refs": [
        "compact",
        "prompt",
        "summary"
      ]
    },
    {
      "id": "frequency",
      "tier": 6,
      "title": "多少 Turn 压缩一次？",
      "quick": "没有适合所有人的固定轮数。应该根据实际 Context 增长、费用和剧情质量来判断。",
      "deep": "对比不压缩与压缩方案：压缩请求本身的费用、后续节省的输入费、可能失去的缓存折扣及检索额外费用。每轮压缩可能得不偿失。按轮数适合容易预测的增长，比例模式适合长度变化大且窗口已知的情况。采用相同模型、卡和剧情长度记录多个回合再比较。",
      "related": [
        "compact",
        "cache",
        "cost",
        "settings"
      ],
      "refs": [
        "compact"
      ]
    },
    {
      "id": "cost",
      "tier": 6,
      "title": "Token 计费与省钱",
      "quick": "一轮游玩费用可能来自正文、工具循环、后台结算、候选项与压缩。",
      "deep": "按供应商实际 usage 和价格，将缓存命中输入、未命中输入、输出及其他计费项分别计算，再把所有请求相加。缓存输入可能低价但不一定免费；不同服务商统计口径不同。比较优化前后时同时记录质量和请求数量，勿将字数直接当 Token。",
      "related": [
        "frequency",
        "cache",
        "settings",
        "agent"
      ],
      "refs": []
    },
    {
      "id": "settings",
      "tier": 6,
      "title": "实际设置与模型搭配",
      "quick": "优先配置能使用的模型，再按需求调整后台任务及压缩模式。",
      "deep": "固定源码文档给出手动、每 N 轮、窗口比例自动压缩。可根据正文质量和后台结构化结算能力选择模型，但便宜模型可能降低结算准确性。设置是否开放、路径和默认值以当前版本为准。本项目不介绍缺乏实操场景的 Temperature、Top-P、Top-K 或惩罚参数。",
      "related": [
        "compact",
        "cost",
        "agent"
      ],
      "refs": [
        "compact",
        "readme"
      ]
    },
    {
      "id": "plugin",
      "tier": 7,
      "title": "Plugin、Tool 与 Skill",
      "quick": "插件扩展软件能力；Tool 是模型可调用的能力；Skill 是可读取和使用的知识或方法。",
      "deep": "DSH 插件与 Tavern 专属插件作用范围不同。固定接口文档列出 promptSection、turnSection、guideSource、worldbookSource、worldbookEntries、settlementTool 等；插件可扩展正文上下文、世界书、候选、结算或压缩。接口有模式和作用范围限制。安装前检查来源、权限、版本和数据处理；停用后用相同测试场景确认问题是否消失。",
      "related": [
        "assembly",
        "tool",
        "skill",
        "registry"
      ],
      "refs": [
        "plugin",
        "readme"
      ]
    },
    {
      "id": "registry",
      "tier": 7,
      "title": "插件目录与开发入口",
      "quick": "按用途寻找插件，而非按功能是否内置决定知识分类。",
      "deep": "官方 README 列出 dsh-pocket（远程访问）、dsh-webui-auth（认证）、dsh-tavern-image（场景插画）。目录只说明已公开的用途，不承诺最新版兼容。开发者可阅读官方 Plugin API、能力检查、事件、数据与工具接口。文风联想、叙事阻尼器、命运之骰、剧情罗盘的当前状态待独立核实。",
      "related": [
        "plugin",
        "style",
        "troubleshoot"
      ],
      "refs": [
        "readme",
        "plugin"
      ]
    },
    {
      "id": "start",
      "tier": 0,
      "title": "快速上手：导入人物卡开始玩",
      "quick": "安装 DSH Tavern、配置模型 API、导入人物卡、选择开场白，然后发送第一条消息。",
      "deep": "桌面、NEXT、Android 与 CLI 的安装方式不同，优先使用官方 README 的快速开始及 Wiki。先用简单卡测试模型连接；不必额外导入预设才能开始。人物卡可能已经内含世界书和扩展资源，复杂卡需检查兼容性。API key 只填写在信任的应用中，日志分享前删除凭证及私人内容。",
      "related": [
        "card",
        "preset",
        "workbench",
        "troubleshoot"
      ],
      "refs": [
        "readme"
      ]
    },
    {
      "id": "troubleshoot",
      "tier": 0,
      "title": "常见问题与日志排查",
      "quick": "先确定问题出现在正文、世界书、变量、界面还是网络，再查对应记录。",
      "deep": "回复短：核对输出结束原因和上下文。设定不生效：查看实际请求是否含该字段、是否有冲突、是否需要重建会话。状态栏异常：分开检查结算结果、变量与显示脚本。慢或贵：查看模型调用数量、缓存和后台任务。API 报错：检查服务商错误码、网络和限额。官方 README 提供日志下载与卡片 Agent 调试功能；修改前备份，测试单项变更。",
      "related": [
        "pressure",
        "assembly",
        "worldbook",
        "mvu",
        "cost",
        "workbench"
      ],
      "refs": [
        "readme"
      ]
    }
  ],
  "sources": {
    "readme": {
      "title": "README.md",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/README.md"
    },
    "context": {
      "title": "tavern-plugin/lib/domain/context-planner.js",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/context-planner.js"
    },
    "frame": {
      "title": "tavern-plugin/lib/domain/agent-input-frame.js",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/agent-input-frame.js"
    },
    "adapter": {
      "title": "tavern-plugin/lib/domain/foreground-frame-session-adapter.js",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/foreground-frame-session-adapter.js"
    },
    "prefix": {
      "title": "tavern-plugin/lib/domain/session-stable-prefix.js",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/session-stable-prefix.js"
    },
    "world": {
      "title": "docs/worldbook-search.md",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/worldbook-search.md"
    },
    "rank": {
      "title": "tavern-plugin/lib/domain/worldbook-auto-injection.js",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/worldbook-auto-injection.js"
    },
    "preset": {
      "title": "tavern-plugin/lib/domain/runtime-preset-lifecycle.js",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/runtime-preset-lifecycle.js"
    },
    "prompt": {
      "title": "tavern-plugin/lib/prompt-catalog.js",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/prompt-catalog.js"
    },
    "compact": {
      "title": "docs/auto-compaction.md",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/auto-compaction.md"
    },
    "summary": {
      "title": "tavern-plugin/prompts/story-compaction.md",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/prompts/story-compaction.md"
    },
    "plugin": {
      "title": "presets/tavern/skills/tavern-plugin/references/plugin-api-prompt.md",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/presets/tavern/skills/tavern-plugin/references/plugin-api-prompt.md"
    }
  },
  "commit": "ef7c46c111f4c075aa654100e035d4e23642b909"
};
