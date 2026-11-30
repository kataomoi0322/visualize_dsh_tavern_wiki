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
        "cardformat",
        "persona",
        "preset"
      ]
    ],
    [
      "制作或修改人物卡",
      "工作台、世界书、变量",
      [
        "workbench",
        "card",
        "phi",
        "worldbook",
        "writing-skill",
        "mvu",
        "ui"
      ]
    ],
    [
      "改善游玩体验",
      "文风、剧情、长期记忆",
      [
        "guide",
        "style",
        "writing-skill",
        "rewrite",
        "script",
        "choice",
        "memory",
        "npc"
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
        "settings",
        "pressure"
      ]
    ],
    [
      "问题排查",
      "回复短、设定失效、状态栏",
      [
        "troubleshoot",
        "pressure",
        "assembly",
        "lifecycle",
        "world-strategy",
        "mvu",
        "regex",
        "compat"
      ]
    ],
    [
      "探索插件",
      "插件原理与目录",
      [
        "plugin",
        "registry",
        "compat",
        "helper"
      ]
    ]
  ],
  "articles": [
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
        "troubleshoot",
        "cardformat",
        "persona"
      ],
      "refs": [
        "readme",
        "wiki"
      ],
      "example": "已经有一张人物卡？先选正确安装方式、配置可用模型、导入卡片并发送一条简单消息。",
      "sections": [
        {
          "heading": "第一步：安装与启动",
          "text": "使用官方 README 的 Quick Start，根据 Desktop、DSH NEXT、Android 或 CLI 选择相应方案。安装脚本及最新版本不在本站复制维护。"
        },
        {
          "heading": "第二步：配置模型",
          "text": "在模型设置中配置提供商、模型和 API 凭证；确认连接可用。密钥不要写进卡片、预设或公开日志。"
        },
        {
          "heading": "第三步：导入人物卡",
          "text": "通过人物卡库导入支持格式，查看是否含内嵌世界书、预设依赖、脚本或 MVU。普通卡可以先不使用外部预设。"
        },
        {
          "heading": "第四步：开始与保存",
          "text": "选择开场白，发送简单动作，检查正文是否正常生成。需要时使用重写、存档、导出或卡片调试。若复杂卡异常，先用简单卡验证连接。"
        }
      ],
      "practice": "完成一次从导入到第一轮正文生成，并确认退出再打开对局时能看到保存的剧情。"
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
        "workbench",
        "lifecycle",
        "round"
      ],
      "refs": [
        "readme",
        "modelLog",
        "performance",
        "workbench"
      ],
      "example": "先找出哪个层面失败，再用日志或卡片工作台验证。不要一次修改所有设定。",
      "sections": [
        {
          "heading": "正文变短或变慢",
          "text": "检查模型请求的结束原因、输出 Token、上下文占用、工具次数和后台任务。页面延迟与模型延迟需要分开看。"
        },
        {
          "heading": "设定没有生效",
          "text": "用实际请求搜索字段。若缺失，检查资源绑定、启用状态、注入路径及旧快照；若存在但生成不遵循，检查冲突与模型行为。"
        },
        {
          "heading": "状态栏和脚本异常",
          "text": "检查模型原文、Session 文字、显示正则、变量初值、后台更新回执和 UI 绑定。卡片工作台可协助定位后再修改。"
        },
        {
          "heading": "日志时效与隐私",
          "text": "model-request-log.js 定义完整请求原文的保留轮数与字节预算；旧请求可能已清理，只剩索引或统计。遇到问题应尽早导出；即使 transport metadata 有脱敏，Prompt 和正文仍可能含敏感数据，分享前必须检查。"
        }
      ],
      "practice": "记录版本、模型、卡片、发生轮次与错误现象；导出诊断包并删除凭证和私人资料，再用最小案例复现。"
    },
    {
      "id": "llm",
      "tier": 1,
      "title": "LLM：模型如何生成文字？",
      "quick": "模型根据已有信息预测后续 Token，逐步生成回复。酒馆负责提供角色设定、对话和工具。",
      "deep": "模型的训练知识与请求输入是两类信息。生成过程不是读取数据库中的固定答案，模型可能生成不准确的事实。聊天应用可以保存会话，但模型通常依赖每次请求提供的有效上下文。空白 Context 是教学假设，服务商仍可能提供内部指令。",
      "related": [
        "token",
        "message",
        "injection"
      ],
      "refs": [],
      "example": "同样问「你是谁」，不给人设时可能收到通用助手的回答；提供图书管理员设定后，回答可能符合艾琳的身份。",
      "sections": [
        {
          "heading": "模型训练与使用是两件事",
          "text": "训练阶段改变模型参数，使它学会语言和大量模式。使用时，一般不会因为导入人物卡就重新训练模型。角色设定通过本次请求影响生成。"
        },
        {
          "heading": "为什么模型会编造细节？",
          "text": "模型的生成目标是根据现有信息形成后续内容。小说创作允许虚构，但角色卡中的既定事实需要在上下文中被明确提供，并由提示词或程序帮助维持。模型没有自动获得卡作者所有隐藏设定的能力。"
        },
        {
          "heading": "酒馆负责什么",
          "text": "它读取本地资源，组织模型输入，保存输出，并提供角色扮演所需的界面与工具。模型供应商负责实际推理。"
        }
      ],
      "practice": "用同一个问题分别测试无设定与有设定的对话；观察结果差异。不要把一次生成结果当成固定规律。"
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
      "refs": [
        "modelLog"
      ],
      "example": "把 128k Token 窗口想象成可用空间。人物设定、历史和工具信息都会占用其中一部分，后续生成也需要容量。",
      "sections": [
        {
          "heading": "Token 不是字数",
          "text": "英文、中文、标点、代码的切分方式不同。模型真正使用的 Token 数要看对应 tokenizer 或供应商 usage。Tavern 本地估算用于触发或预算判断，不等同于账单。"
        },
        {
          "heading": "请求容量与历史存档",
          "text": "游戏存档可以保存远超过模型窗口的剧情。每次推理只处理当次提供的上下文，较早内容可能经过摘要或按需检索。"
        },
        {
          "heading": "输入与输出",
          "text": "当模型需要生成较长正文时，输入过长可能压缩可用输出空间；部分模型还有独立输出限制，不能仅凭总窗口判断。"
        }
      ],
      "practice": "打开已有对局的日志，记录实际输入、输出、缓存字段和本地估算；将它们分别记录。"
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
      "refs": [
        "modelLog",
        "adapter"
      ],
      "example": "玩家看到「我走进图书馆」和艾琳的回复，模型可能还收到系统规则、设定、历史以及工具定义。",
      "sections": [
        {
          "heading": "Role 的意义",
          "text": "role 标记消息来源及用途，content 是消息中的实际内容。常见角色包含 system、user、assistant；不同 API 对工具调用、tool result 以及 system 字段有各自表示。"
        },
        {
          "heading": "可见界面与真实请求",
          "text": "UI 可能隐藏内部消息、工具结果和展示标记。阅读聊天气泡不能完全还原模型请求；看日志中的实际请求才能判断某段设定是否存在。"
        },
        {
          "heading": "位置与冲突",
          "text": "同一角色中较近的指令有时更容易影响生成，但不能据此建立普遍强弱表。更高层角色、上下文长度、任务清晰程度和模型本身都会影响实际遵循。"
        }
      ],
      "practice": "在一张测试卡中加入独一无二的短句，搜索模型请求中的相同短句与 role。"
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
        "assembly",
        "prefix"
      ],
      "refs": [
        "context",
        "adapter"
      ],
      "example": "用一句「你是艾琳」改变默认回答，再加入「使用第三人称」控制叙事方式。",
      "sections": [
        {
          "heading": "信息来源",
          "text": "人物卡、世界书、预设、Guide 和插件都可能为本轮请求提供信息。它们未必拥有相同的生命周期。"
        },
        {
          "heading": "先筛选再提供",
          "text": "应用可以预先选择相关条目、展开宏、渲染模板，再将文字提供给模型。无关信息并不总需要常驻。"
        },
        {
          "heading": "验证时机",
          "text": "区分配置保存、内部快照更新、模型请求出现、模型遵循这四个阶段。任何一阶段都可能出现问题。"
        }
      ],
      "practice": "只修改一个字段，用前后两轮日志检查内容是否变化，再观察生成。"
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
        "workbench",
        "cardformat",
        "persona",
        "prefix"
      ],
      "refs": [
        "context",
        "prefix",
        "readme",
        "cardReading",
        "cardSnapshots",
        "cardFiles",
        "personas"
      ],
      "example": "艾琳人物卡可储存姓名、图书管理员身份、性格、开场白、示例对话及扩展数据。",
      "sections": [
        {
          "heading": "卡片字段如何分工",
          "text": "姓名与 description 说明人物及故事基础；personality 补充性格；scenario 定义场景；first_mes 与 alternate_greetings 提供不同开局；mes_example 提供语言或互动示例。creator_notes、tags 也可以是资源管理信息，不应一概视作模型指令。"
        },
        {
          "heading": "玩家与角色",
          "text": "玩家身份可以由卡内设定、玩家 Persona 或当前输入共同确定。不要把 {{user}} 当成固定角色名。"
        },
        {
          "heading": "导入后发生什么",
          "text": "软件读取原始文件、解析人物资料与扩展数据，保存可编辑资源；创建对局时再选择开场和相关配置。DSH 的读取模块列出常用可读字段，raw 搜索还能定位内嵌世界书、正则和脚本。"
        },
        {
          "heading": "什么会注入？",
          "text": "planner 的 play-card-snapshot 与 body 选择不同字段：前者包含角色固定资料，后者不重复加入 description、personality、scenario、mes_example 等，却保留 PHI。具体请求的完整位置见 Context Assembly。"
        }
      ],
      "practice": "创建简短卡片，分别设置描述、开场白、PHI 与示例；从开局日志确认每个字段如何使用。"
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
        "assembly",
        "guide",
        "prompt",
        "lifecycle"
      ],
      "refs": [
        "context",
        "adapter",
        "cardPrompt"
      ],
      "example": "把「正文不要替玩家决定关键行动」写成卡内补充要求，与「艾琳害怕陌生人」这种人物设定区分。",
      "sections": [
        {
          "heading": "字段而非消息角色",
          "text": "post_history_instructions 和 system_prompt 是人物卡的数据字段。字段名并不能保证最终请求中出现 tool、system 或 user 的固定位置。"
        },
        {
          "heading": "固定源码的处理",
          "text": "正文 planner 启用 PHI 并将其标记为 required；卡内 system_prompt 在独立逻辑中对比有效旧内容，发生变化才生成更新记录。该处理并不等价于每轮重发。"
        },
        {
          "heading": "何时适用",
          "text": "将卡特有的叙事要求写在卡内；跨卡写法可以用预设；当前对局的临时方向可以用 Guide。避免复制同一要求到多个资源，难以定位冲突。"
        }
      ],
      "practice": "测试卡 PHI 加入标记 A，卡内 system_prompt 加入标记 B；分别修改它们，比较后续请求与日志。"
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
        "troubleshoot",
        "world-strategy"
      ],
      "refs": [
        "world",
        "rank",
        "activation",
        "st"
      ],
      "example": "给地下室条目设置关键词「地下室」「禁书」。玩家探索地下室时，酒馆可以筛选资料或让 Agent 主动读取。",
      "sections": [
        {
          "heading": "先理解条目",
          "text": "一条条目通常包含标题、正文、触发关键词、常驻/启用状态、注入位置及其他控制字段。常驻条目与动态条目应按实际需要安排；高频且不可缺的事实适合保持可见，低频细节适合按需取用。"
        },
        {
          "heading": "DSH 原生策略",
          "text": "先按关键词及条件激活候选条目，再用 BM25 相关性排序。在估算预算内自动选择相关内容，剩余可作为标题提示或按需检索。符合条件的静态非常驻资料可以派生为 Skill；原始世界书仍是编辑与事实来源。"
        },
        {
          "heading": "递归不是一句能或不能",
          "text": "固定源码的 worldbook-activation.js 存在递归扫描、延迟与排除控制；自动注入调用这套激活机制后再排序和限制预算。是否完整复现某张 SillyTavern 卡的递归、EJS 与深度行为，必须根据模式与实测判断。"
        },
        {
          "heading": "预算与冷却",
          "text": "世界书预算使用程序估算，并非供应商实际 usage。常驻、动态、MVU 规则和静态候选并非都走同一通道。冷却阻止短期重复自动注入，但不必然阻止主动检索。"
        }
      ],
      "practice": "先使用仅有三条短条目的测试书。测试关键词命中、非命中、常驻、主动读取和同一条重复出现；通过请求原文确认。"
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
        "cache",
        "lifecycle"
      ],
      "refs": [
        "preset",
        "readme",
        "conversion",
        "runtimePresets",
        "st"
      ],
      "example": "同一位艾琳可以用轻小说风格或黑暗奇幻风格叙述。预设让写法容易跨卡复用。",
      "sections": [
        {
          "heading": "区分角色事实和写法",
          "text": "卡片描述确定艾琳的身份；预设控制叙事角度、对话比例、文风等。预设也可以包含其他信息，职责划分是维护建议而非格式限制。"
        },
        {
          "heading": "三段式预设",
          "text": "front 作为前部内容，middle 参与本轮动态组装，back 放在本轮输入之后与首次 assistant 回复之前。后续工具循环不把 back 移到结果之后，以保护请求前缀及某些模型推理签名。"
        },
        {
          "heading": "从 SillyTavern 转换",
          "text": "固定转换代码先看 injection_position === 1（深度注入）分配 middle；其他文本根据 chatHistory 前后分配 front 或 back。已知 material marker 由系统自行提供，未知 marker 需要检查；未编排条目不能简单假定都已注入。"
        },
        {
          "heading": "为何预设不生效",
          "text": "条目可能未启用、未编排、未选中预设、被模式转换、未支持宏或遭遇其他指令冲突。排查以请求为准，不直接把问题归因于预设位置。"
        }
      ],
      "practice": "在三段分别写唯一标记 FRONT_A、MIDDLE_B、BACK_C；检查请求原文。注意不同模式可能有不同路径。"
    },
    {
      "id": "cardformat",
      "tier": 2,
      "title": "人物卡格式：PNG、JSON 与打包资源",
      "quick": "人物卡是结构化数据，PNG 可以同时保存图片和卡片信息；JSON 便于阅读与编辑，打包格式可以携带额外资源。",
      "deep": "固定 card-files 源码显示导入由 cardImport 处理，并将 CHARX 以 PNG 或 JSON 保存其卡片信息。更复杂的素材包、归档或 DSH 专用格式存在独立处理路径。具体扩展名支持与包版本需依据实际版本验证。",
      "example": "一张普通头像不一定是一张人物卡；重新压缩或截图图片可能丢失原有嵌入数据。",
      "sections": [
        {
          "heading": "为什么图片能有文字",
          "text": "PNG 支持数据块，程序可以在其中存储额外的文本或编码后的结构化内容。人物卡工具识别相关数据块并解析，而普通看图软件只渲染图像。"
        },
        {
          "heading": "JSON 与扩展",
          "text": "JSON 中的 data 常见于 V2/V3 结构，extensions 可包含其他功能数据。卡片中有未知字段不等于宿主会执行；导入、保存、使用是不同过程。"
        },
        {
          "heading": "备份与来源",
          "text": "保存原始卡文件，工作版修改后重新导出。不要运行来源不明的脚本或包；复杂卡先用隔离的测试对局。"
        }
      ],
      "practice": "尝试打开一个已知的测试 JSON 卡并检查字段，与人物卡库显示比对。",
      "related": [
        "card",
        "start",
        "workbench",
        "compat"
      ],
      "refs": [
        "cardFiles",
        "cardReading",
        "workbench"
      ]
    },
    {
      "id": "persona",
      "tier": 2,
      "title": "Player Persona：玩家是谁？",
      "quick": "人物卡描述故事人物，Player Persona 可以补充玩家在故事中的名字、背景或身份。",
      "deep": "固定 player-personas.js 支持玩家设定库、全局默认、按卡绑定以及会话覆盖；描述可展开 user/char 宏。会话变更时机仍需通过运行路径验证。",
      "example": "艾琳是一名管理员，玩家可以是旅人、学生或侦探。同一张卡无需为每种玩家身份复制一份。",
      "sections": [
        {
          "heading": "身份与当前行动",
          "text": "Persona 定义较稳定的玩家信息；本轮输入定义当前想做的事。Guide 可补充当前剧情方向。"
        },
        {
          "heading": "数据替换",
          "text": "{{user}} 和 {{char}} 通常由运行时提供实际名字，具体来源与当前对局的玩家设定相关。"
        },
        {
          "heading": "冲突排查",
          "text": "人物卡可能已经规定玩家角色。如果外部 Persona 与卡内描述冲突，先检查实际 Context，再调整一处设定。"
        }
      ],
      "practice": "用相同卡创建两个不同玩家身份的对局，检查开场和实际请求。",
      "related": [
        "card",
        "macro",
        "guide",
        "assembly"
      ],
      "refs": [
        "personas",
        "context"
      ]
    },
    {
      "id": "world-strategy",
      "tier": 2,
      "title": "世界书自动注入、主动检索与兼容性",
      "quick": "自动注入由程序挑选相关条目；主动检索让 Agent 在需要资料时使用工具。两者可以一起工作。",
      "deep": "固定源码的原生世界书策略结合 activateWorldBook 与 BM25 排序；符合条件的静态资料可以派生成 Skill，动态规则、常驻和 MVU 另有处理链。旧的单纯关键词解释不能完整覆盖 DSH。",
      "example": "玩家说「去地下室」，自动匹配地下室条目；正文需要更早的历史细节时可以主动查阅相关条目。",
      "sections": [
        {
          "heading": "自动匹配的过程",
          "text": "扫描选定消息、检查关键词和附加条件、识别可激活条目、按相关性排序，再根据数量与估算预算选择。局部条目可以拥有自己的扫描深度。"
        },
        {
          "heading": "主动取用的过程",
          "text": "Agent 先识别需要的资料，再通过可用 Skill 或读取工具获得内容。符合条件的非常驻静态条目可派生为 Skill。没有命中自动注入也不等于永远无法取得。"
        },
        {
          "heading": "兼容性边界",
          "text": "固定 activation 代码包含递归处理，不代表与所有 ST 扩展完全一致。旧 Wiki 提到的每轮快照、插件特定上限及十四级顺序不能替代当前源码。"
        }
      ],
      "practice": "用三条条目测试常驻、关键词及递归条件，记录预算、冷却与实际注入；换兼容模式复测。",
      "related": [
        "worldbook",
        "skill",
        "cache",
        "compat"
      ],
      "refs": [
        "world",
        "activation",
        "rank"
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
        "cost",
        "round"
      ],
      "refs": [
        "readme",
        "frame",
        "architecture",
        "timeline"
      ],
      "example": "一轮剧情可以包含：生成艾琳的正文、读世界书、更新好感度，再生成下一步行动建议。",
      "sections": [
        {
          "heading": "三个职责",
          "text": "LLM 负责推理与生成；Agent 用任务规则和可调用能力完成工作；Harness 管理会话、请求、工具执行、权限和持久化。实际产品中的术语不完全统一。"
        },
        {
          "heading": "前后台分工",
          "text": "架构文档描述一个持续的前台主 Agent 和可承担多类任务的后台协作者；不能把每一种后台任务都误当成独立进程或独立模型。"
        },
        {
          "heading": "权威状态",
          "text": "模型的历史不等于权威剧情。项目 ADR 0006 记录正文成功后独立提交；后台结算失败时可保留正文并重试，过期 branch/revision 的结算结果不得覆盖新剧情。"
        },
        {
          "heading": "成本与质量",
          "text": "拆分能够让任务更集中、结果更易校验，也可能增加调用次数。是否更快、更省或更好，必须在真实模型和功能配置下测量。"
        }
      ],
      "practice": "从一次游玩日志中数出前台、工具循环和后台请求的数量；标记哪一次返回的是正文。"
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
        "compact",
        "round",
        "phi"
      ],
      "refs": [
        "prompt",
        "context",
        "architecture"
      ],
      "example": "修改正文规则可能改变叙事；修改 candidate-story 则面向候选项生成。",
      "sections": [
        {
          "heading": "提示词从哪里来",
          "text": "Harness 提供 Agent 基础规则，Tavern 读取自身 prompt 目录，人物卡和外部预设追加其他要求。系统附加指令的作用对象与某一个具体任务的专用指令不同。"
        },
        {
          "heading": "内置指令目录",
          "text": "源码中的 prompt-catalog 是可编辑条目清单，并非所有内部提示词的完整枚举。story、script-story、candidate-story、candidate-script、polish、polish-guidance、story-compaction、card-workspace、system-append 对应不同任务。"
        },
        {
          "heading": "修改原则",
          "text": "先找到目标任务和实际使用的 Prompt，再改一处。通用规则不必复制到每个任务；前台写法与后台变量规则也不宜混用。"
        }
      ],
      "practice": "在备份方案中只更改精修指令，运行普通生成与精修，对照两者的实际请求。"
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
        "plugin",
        "round"
      ],
      "refs": [
        "world",
        "plugin",
        "mvuSettlement",
        "modelLog"
      ],
      "example": "玩家问地下室有什么。模型发起检索，工具返回世界书内容，模型据此继续生成。",
      "sections": [
        {
          "heading": "定义、调用、执行、返回",
          "text": "工具定义告诉模型名称、用途与参数。模型提出结构化调用后，宿主验证并执行，将结果加入后续请求；模型并不是直接运行任意代码。"
        },
        {
          "heading": "读取和写入",
          "text": "检索世界书属于读取；提交变量更新属于写入。写入工具应校验数据结构、当前版本与权限。DSH 的 MVU 提交工具有 retryable、失败详情等反馈。"
        },
        {
          "heading": "为何一个 Turn 有多次请求",
          "text": "首次模型输出可能是 Tool Call 而非正文。宿主执行后再次请求模型，直到正文完成或流程结束。调用失败可能产生重试及成本。"
        }
      ],
      "practice": "使用需要查阅世界书的场景查看日志，确认调用参数、工具结果及其后的 assistant 回复。"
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
        "cache",
        "writing-skill",
        "world-strategy"
      ],
      "refs": [
        "world",
        "readme",
        "architecture"
      ],
      "example": "把悬疑写作的方法放入一个 Skill，需要悬疑场景时读取；把低频地点资料放进可检索的世界书。",
      "sections": [
        {
          "heading": "Skill 的价值",
          "text": "复用知识、工作方法、参考文档或任务指引。先展示简短说明，按需取得完整内容，避免所有资料都持续占据上下文。"
        },
        {
          "heading": "Skill 与 Tool",
          "text": "Tool 提供执行能力，Skill 可以教 Agent 何时、如何使用这些能力。一个 Skill 可能引用文件、说明和多个工具。"
        },
        {
          "heading": "世界书为什么能变成 Skill",
          "text": "DSH 的世界书文档描述静态资料的分组和派生文件，使用原生 skill/read 按需读取；这不会使 Skill 成为世界书的独立编辑来源。"
        },
        {
          "heading": "限制",
          "text": "模型可能忘记调用，也可能选择错误资料。必须每次生成都知道的关键事实应使用适合持续提供的通道。按需读取并非免费，也不保证正确理解。"
        }
      ],
      "practice": "将一条短方法从常驻预设拆到 Skill；记录未调用与调用场景的实际请求。"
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
        "plugin",
        "lifecycle",
        "prefix",
        "round"
      ],
      "refs": [
        "frame",
        "adapter",
        "context",
        "prefix",
        "preset",
        "modelLog",
        "cardPrompt",
        "runtimePresets"
      ],
      "example": "人物卡固定设定 + 本轮世界书 + Guide/PHI/变量 + 历史 + 玩家输入，经过组织后提供给模型。",
      "sections": [
        {
          "heading": "资源层与请求层",
          "text": "人物卡和世界书是用户管理的资源；程序先读取、筛选及渲染，再形成内部数据；Session Adapter 和宿主请求编排器将信息转成实际消息。资源字段不是 API 消息。"
        },
        {
          "heading": "Foreground Frame 到底是什么",
          "text": "固定源码 createForegroundFrameBuilder 收集玩家输入与 contributions，构造包含 frameId、chatId、branchId、basedOnRevision、operationId、turn、userInput、context、source 和 diagnostics 等信息的对象，并冻结它。Slot 只是内部分类键，contribution 才包含文本和来源。"
        },
        {
          "heading": "为什么不能把它直接翻译成一条消息",
          "text": "Session Adapter 仅在第一步处理并检查重复 frameId。它可单独产生世界书快照、正文固定规则变更、卡 system_prompt 变更及能力更新；其余动态 contribution 拼成 user message，若没有动态文本则不生成该条消息。因此内部 Frame 与最终 Message 不是一对一。"
        },
        {
          "heading": "固定内容和变化内容",
          "text": "卡片快照、实时资料、每轮输入、工具返回与历史更新具有不同创建频率。固定内容可被后续请求继续使用；变化内容可能通过追加消息更新。压缩或回退可能改变有效历史。"
        },
        {
          "heading": "如何验证实际顺序",
          "text": "先记录无预设、无插件的普通对局，再分别开启预设、Guide、世界书、工具循环和插件。搜索唯一标记、role 及请求序号。不要将历史 Wiki 的十四条表视为任何版本都固定的顺序。"
        }
      ],
      "practice": "使用实际日志检查固定背景、动态 user message、snapshots 和玩家输入。对比两个连续请求，而不是仅看一次。"
    },
    {
      "id": "prefix",
      "tier": 3,
      "title": "Stable Prefix：稳定前缀",
      "quick": "对局中的固定背景和部分长期设定可以被保存为稳定内容，在之后的请求继续使用。",
      "deep": "固定 session-stable-prefix 源码以带 section 的 snapshot 管理固定内容；play-card-snapshots 负责建立及同步卡片/世界书快照。世界书文档同时指出静态常驻资料的最新原文在固定前部读取。不同来源不应被笼统归成一次写入且永不更新。",
      "example": "艾琳的身份在第一轮建立，下一轮仍能看到它。重新创建消息与每轮使用消息是两件事。",
      "sections": [
        {
          "heading": "三个概念必须区分",
          "text": "存档中的固定快照、有效请求前缀、模型供应商缓存。固定快照帮助程序维持状态，前缀是实际模型输入的一部分，缓存是供应商计算复用。"
        },
        {
          "heading": "为什么变更有代价",
          "text": "更新早期内容可能改变后续请求前缀，引起缓存未命中；若程序采用变更通知或增量更新，可能保留原有前缀。具体行为由实现决定。"
        },
        {
          "heading": "压缩与恢复",
          "text": "早期正文可能被摘要替换，但必要固定背景可能由稳定前缀保留或恢复。完整原始存档与有效模型 Context 依然不同。"
        }
      ],
      "practice": "连续发送两轮并保存请求；比较固定字段和前缀；修改测试卡后再观察下一请求。",
      "related": [
        "assembly",
        "cache",
        "compact",
        "card",
        "lifecycle"
      ],
      "refs": [
        "prefix",
        "cardSnapshots",
        "world",
        "preset"
      ]
    },
    {
      "id": "lifecycle",
      "tier": 3,
      "title": "信息什么时候进入 Context，修改何时生效？",
      "quick": "有的内容开局建立，有的每轮重组，有的变化时才追加，还有的需要模型主动读取。",
      "deep": "固定 adapter 会比较有效旧规则并产生变更消息；cardSystemPromptSnapshot 同样检查有效上下文。宏与模板可能由不同处理链展开，程序状态与模型所见不一定同步。",
      "example": "修改 Guide 后可能在下一轮出现新内容；修改固定角色背景则可能涉及快照同步。不要只看设置是否已保存。",
      "sections": [
        {
          "heading": "四个检查问题",
          "text": "内容何时创建？本轮模型是否看得到？以什么价格计费？模型是否遵循？四者没有必然等价关系。"
        },
        {
          "heading": "每轮更新与变化更新",
          "text": "Guide、变量和动态模板可能按本轮条件重新组装；固定规则内容改变时可追加更新，旧消息可能仍在历史中，但新消息明确替代旧版本。"
        },
        {
          "heading": "压缩、回退、重写",
          "text": "有效 Session 历史会变化，旧更新可能从有效 Context 中移除。源码会基于当前有效内容判断是否需要补发部分更新。"
        },
        {
          "heading": "验证方法",
          "text": "在不同阶段给字段放唯一标记，检查真实请求及 source/trace；对比保存后的第一轮、下一轮、重开、压缩及重写。"
        }
      ],
      "practice": "执行一张只包含唯一标记的测试卡，分别改 description、PHI、Guide 与 system_prompt。",
      "related": [
        "assembly",
        "card",
        "phi",
        "guide",
        "prefix",
        "compact"
      ],
      "refs": [
        "adapter",
        "cardPrompt",
        "cardSnapshots",
        "context",
        "modelLog"
      ]
    },
    {
      "id": "round",
      "tier": 3,
      "title": "一轮游玩的生命周期",
      "quick": "玩家提交输入，酒馆准备上下文，前台生成正文，可能再执行变量结算、候选或其他任务，最后等待下一轮。",
      "deep": "架构文档与 ADR 0006 明确区分正文提交和派生结算。正文可以在后台失败时保留，过期结果通过 branch/revision 校验阻止回写。实际异步与并行路径因功能和版本而异。",
      "example": "一轮故事正文生成成功，但好感度结算失败。正文仍可保留，后台需要重新验证或重试。",
      "sections": [
        {
          "heading": "生成前",
          "text": "解析输入、读取设定、准备世界书和动态内容，形成实际请求；需要时模型发起 Tool Call。"
        },
        {
          "heading": "正文完成后",
          "text": "程序保存正文与剧情 revision。后台可根据这轮正文和当前状态生成变量更新、人物档案或候选项。"
        },
        {
          "heading": "重写与回退",
          "text": "重新生成或回退可能产生新的 branch/revision。旧结算的结果需要检查是否仍属于当前剧情。"
        },
        {
          "heading": "如何看日志",
          "text": "不要把所有日志中的请求都称为玩家回合。按任务、模型、turn 与请求 ID 关联。"
        }
      ],
      "practice": "找一个包含候选或 MVU 的对局，逐项标记正文、后台和工具请求；查看是否有失败或迟到结果。",
      "related": [
        "agent",
        "assembly",
        "tool",
        "mvu",
        "rewrite",
        "cost"
      ],
      "refs": [
        "architecture",
        "timeline",
        "frame",
        "modelLog"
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
        "plugin",
        "lifecycle"
      ],
      "refs": [
        "context",
        "plugin",
        "guideContent"
      ],
      "example": "Guide 可以写「接下来逐渐揭示图书馆地下室的秘密，保持探索节奏」。",
      "sections": [
        {
          "heading": "作用范围",
          "text": "Guide 面向当前游玩会话，用于持续的方向与偏好；跨卡通用写法可考虑预设，需要永久成立的设定可保存在人物卡或世界书。"
        },
        {
          "heading": "程序如何处理",
          "text": "planner 将有效 Guide 整理成编号列表，使用 user_guide section，标记 required。guide-content 校验非空、长度与数量；具体参数见版本事实表。"
        },
        {
          "heading": "后台与插件",
          "text": "插件的 guideSource 接口文档说明正文、候选、舞台导演和后台结算可读取其 Guide；不同任务可能采用不同材料和截断策略，不能将全文可见性作统一保证。"
        }
      ],
      "practice": "加入一条明确、可观察的 Guide，生成两轮，再删除并观察下一轮请求中的变化。"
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
        "troubleshoot",
        "round",
        "cost"
      ],
      "refs": [
        "readme",
        "prompt",
        "timeline"
      ],
      "example": "正文写得过于概括时，可以提出「保留事件与行动，只增加环境细节」再重写。",
      "sections": [
        {
          "heading": "重试与精修",
          "text": "重新生成产生新的正文；带意见重写增加本次要求；精修根据专门 Prompt 对内容进行局部审读和提交。具体按钮名以版本为准。"
        },
        {
          "heading": "状态与时间线",
          "text": "ADR 0006 描述新正文提交后成为权威正文，后台结算依附当前 branch/revision。旧结果不能直接覆盖新的剧情。"
        },
        {
          "heading": "注意成本",
          "text": "重写或精修可能新增请求。不能因保留历史就保证完全命中缓存；查看实际请求、用量和回执。"
        }
      ],
      "practice": "备份存档，对同一短剧情重写一次，检查正文、变量及请求记录是否一致。"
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
        "prompt",
        "choice"
      ],
      "refs": [
        "readme",
        "context",
        "prompt",
        "architecture"
      ],
      "example": "导入一份关于禁书的故事大纲，绑定艾琳卡，让玩家沿主线探索，也可偏离。",
      "sections": [
        {
          "heading": "剧本与 Scenario 的区别",
          "text": "Scenario 通常描述开局处境；剧本用于长期结构，可按片段提供。未发生的剧本内容只能作为参考，不能当成已经发生的历史事实。"
        },
        {
          "heading": "剧本游标",
          "text": "架构文档说明程序维护下一轮默认参考的剧本块，成功正文提交后更新。具体跳转或偏离逻辑仍需结合实际版本。"
        },
        {
          "heading": "玩家意图",
          "text": "主线帮助稳定节奏，但玩家可能提出不同的行动。不要把故事分支当成必须逐字照演的固定文本。"
        }
      ],
      "practice": "绑定小型三段式剧本，分别正常推进和改变主意；观察当前剧本参考与实际正文。"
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
        "worldbook",
        "npc"
      ],
      "refs": [
        "readme",
        "compact",
        "historyRecall",
        "storyRetention"
      ],
      "example": "在第二轮记下钥匙放在桌下，压缩很多轮后再询问。Agent 可利用摘要，必要时检索原文。",
      "sections": [
        {
          "heading": "三个存储层面",
          "text": "完整剧情保存、当前模型上下文、摘要及检索索引各有用途。模型没有自动看到所有保存的剧情。"
        },
        {
          "heading": "历史查询",
          "text": "固定 history-recall.js 对已提交剧情进行组织；源文件显示 BM25 排序与片段返回等机制，摘要规则提示通过 tavern_recall_history 检索原话或轮次。搜索结果和全文读取是不同操作。"
        },
        {
          "heading": "为何还是忘记",
          "text": "检索未调用、查询过于模糊、条目未命中、摘要遗漏或生成不遵循，都可能造成前后矛盾。"
        }
      ],
      "practice": "用一条罕见词和准确轮次分别查找原文，对照工具结果以及正文。"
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
        "troubleshoot",
        "cardformat"
      ],
      "refs": [
        "readme",
        "prompt",
        "workbench",
        "cardReading"
      ],
      "example": "告诉卡片 Agent：「保留艾琳的开场和背景，只让她对陌生人的反应更谨慎。」",
      "sections": [
        {
          "heading": "工作台做什么",
          "text": "官方规格提供修改人物卡、从剧本新建卡、修改剧本/世界书/预设、空白开始和调试游玩对话等任务入口。它们共享卡片 Agent，但拥有任务专用指令和工具。"
        },
        {
          "heading": "导入原版与工作版",
          "text": "规格描述导入原版与可编辑工作版分开保存。引用资源表示提供读取对象，不自动把所有全文加入上下文，也不自动建立剧本绑定。"
        },
        {
          "heading": "安全修改",
          "text": "先要求 Agent 读取相关字段和说明修改范围；确认后提交最小修改。再检查实际字段、世界书条目、正则或 raw 路径；测试新旧会话是否同步。"
        },
        {
          "heading": "调试工作台",
          "text": "可让 Agent 比较历史原文、Session 中的文字、显示文字和当前卡重新计算的正则诊断。区分历史事实与当前规则推导。"
        }
      ],
      "practice": "导出原卡，发出一次只读检查要求；确认方案后修改一处并重新测试。"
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
        "plugin",
        "writing-skill"
      ],
      "refs": [
        "readme",
        "ecosystem"
      ],
      "example": "为了改善悬疑感，可用一句 Guide、合适的预设、写作 Skill，或提供几段相关样文。",
      "sections": [
        {
          "heading": "样例与指令",
          "text": "指令告诉模型目标；样文展示目标的实际写法。二者可以结合，但长样文可能携带不希望保留的人物与剧情信息。"
        },
        {
          "heading": "按需选择",
          "text": "可以按场景找到相关写作样例，避免每轮发送整本参考文本。是否有内置文风联想、具体检索策略及版本状态需要独立核实。"
        },
        {
          "heading": "稳定分类",
          "text": "无论功能通过内置代码还是插件提供，它的知识章节都留在写作体验分类下；版本事实集中维护。"
        }
      ],
      "practice": "用同一小场景对比无样例、短样例、Guide 三种输入，记录正文与输入成本。"
    },
    {
      "id": "choice",
      "tier": 4,
      "title": "Choice：候选项与玩家决定",
      "quick": "候选项是给玩家的下一步行动建议，可以选择、修改或忽略。",
      "deep": "项目架构定义候选项为正文结束后生成的建议；固定 prompt-catalog 为普通剧情和剧本候选提供专用指令。具体候选数量、前后台路径及触发模式随设置变化。",
      "example": "艾琳带玩家来到地下室门前，候选项可以包括询问禁书、查看门锁或暂时离开。",
      "sections": [
        {
          "heading": "候选不是预先发生的剧情",
          "text": "它描述可能行动，只有玩家选择并产生正文后，结果才成为故事事实。"
        },
        {
          "heading": "为什么拆分生成",
          "text": "正文模型专注叙事，候选任务专注设计可行后续行动。它可能新增一次请求，也可能引入不合适的选项。"
        },
        {
          "heading": "怎样使用",
          "text": "把候选看作建议；不喜欢时直接输入自己的行动。需要改善候选质量时检查相应任务 Prompt 与提供的资料。"
        }
      ],
      "practice": "生成一轮带候选的剧情，查看候选任务与正文任务的不同输入。",
      "related": [
        "script",
        "guide",
        "prompt",
        "round",
        "cost"
      ],
      "refs": [
        "architecture",
        "prompt",
        "readme"
      ]
    },
    {
      "id": "npc",
      "tier": 4,
      "title": "人物档案与状态维护",
      "quick": "故事出现的新角色可以拥有独立档案，帮助后续生成保持姓名、外貌、性格和关系一致。",
      "deep": "项目 README 描述背景人物自动建档；具体何时触发、字段结构、人物资料如何注入及现版本姿势功能状态仍待源码运行链核实。",
      "example": "艾琳的同事诺亚出现后，记录其身份、说话习惯与和玩家的关系。再次出场时可引用资料。",
      "sections": [
        {
          "heading": "稳定身份与动态状态",
          "text": "身份、经历、长期关系较适合长期资料；位置、姿势、物品及当前关系变化需要随着故事更新。"
        },
        {
          "heading": "为什么程序记录重要",
          "text": "正文很长时，模型未必每次看到所有细节。状态记录与主动检索帮助回查，但错误的记录也会持续影响后续剧情。"
        },
        {
          "heading": "与 MVU 的关系",
          "text": "档案可以是文字资料；MVU 适合维护结构化状态。两者可以配合，不应把所有人物信息强行变成数值。"
        }
      ],
      "practice": "创建一个简短的配角场景，检查生成后是否存在人物档案及其后续读取。",
      "related": [
        "memory",
        "mvu",
        "worldbook",
        "round"
      ],
      "refs": [
        "readme",
        "architecture",
        "timeline"
      ]
    },
    {
      "id": "writing-skill",
      "tier": 4,
      "title": "写作 Skill：把写法变成可复用资源",
      "quick": "让写作方法按需要出现。例如悬疑场景读取悬疑写作 Skill，日常对话不必每次提供完整教程。",
      "deep": "官方 README 介绍从样文或写作教程生成 Skill。工作台规格提到 create-writing-skill；游玩时具体加载策略需要与写作 Skill 和世界书 Skill 的各自作用范围区分。",
      "example": "把「延迟揭示关键线索、用环境细节制造悬念」整理成一份短小的方法。",
      "sections": [
        {
          "heading": "何时适合 Skill",
          "text": "低频、大体积、可跨场景复用的方法适合按需读取。必须每轮都成立的叙事要求则需要合适的持续指令。"
        },
        {
          "heading": "如何创建",
          "text": "准备短样文和明确目标，在卡片工作台中要求提炼方法；检查 Skill 是否包含有用说明、适用条件和参考。"
        },
        {
          "heading": "验证与维护",
          "text": "用实际场景测试是否调用、读取了哪些内容、结果是否符合目标。Skill 过多或说明模糊可能增加选择困难。"
        }
      ],
      "practice": "写一个只针对悬疑场景的小 Skill，用普通交谈和地下室探索做两组对照。",
      "related": [
        "skill",
        "style",
        "guide",
        "workbench"
      ],
      "refs": [
        "readme",
        "workbench"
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
        "mvu",
        "ejs",
        "helper"
      ],
      "refs": [
        "world",
        "context",
        "projection",
        "personas"
      ],
      "example": "「{{char}} 向 {{user}} 点头」在运行时可能替换成实际角色名称。",
      "sections": [
        {
          "heading": "Macro 是替换",
          "text": "Macro 在程序发送模型请求或渲染界面前展开，占位符可以引用身份及变量。应用层替换不同于模型根据提示词自行猜测。"
        },
        {
          "heading": "模板是生成文字的程序逻辑",
          "text": "EJS 允许条件、循环等逻辑生成不同文本。动态模板可以读取变量或世界书状态；有副作用时不能随意重复运行。"
        },
        {
          "heading": "何时处理",
          "text": "runtime-content-projection 显示原始内容、sessionText、agentText 与 displayText 的区别。具体阶段会影响宏、正则和 HTML 的处理结果。"
        }
      ],
      "practice": "在测试卡中使用 char/user 占位符，查看开场、实际请求和显示内容是否正确。"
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
        "troubleshoot",
        "ui"
      ],
      "refs": [
        "readme",
        "projection",
        "helper",
        "workbench"
      ],
      "example": "模型输出「[状态:紧张]」，正则可以在界面中把该段改成状态标签，也可从发送给模型的历史中去掉标记。",
      "sections": [
        {
          "heading": "匹配与替换",
          "text": "Regex 描述字符串模式，匹配后可通过捕获组、替换字符串等方式处理。应用可分别针对输入、输出、显示或 prompt 生效。"
        },
        {
          "heading": "三种内容层",
          "text": "原始模型输出用于追查生成；Session 文本是后续模型可能看到的内容；显示文本用于渲染。任何一层出问题，都可能造成同样的视觉症状。"
        },
        {
          "heading": "兼容性",
          "text": "旧卡可能依赖某个正则执行时机或特殊语法。不要仅凭导入成功推断完全兼容。"
        }
      ],
      "practice": "用一条固定测试字符串分别开启和关闭正则，比较模型原文、Session 文本和显示文本。"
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
        "troubleshoot",
        "helper",
        "ui"
      ],
      "refs": [
        "readme",
        "world",
        "plugin",
        "mvuFormat",
        "mvuSettlement"
      ],
      "example": "艾琳初始好感度 30，收到书籍后按规则加 5，界面只需读取 35 更新数字和进度条。",
      "sections": [
        {
          "heading": "定义状态和初值",
          "text": "变量是程序保存的结构化状态，例如 affection、location 或 inventory。每个开场可以有自己的初值；变量结构与可扩展规则应清楚定义。"
        },
        {
          "heading": "根据正文结算",
          "text": "后台读取当前变量、规则与本轮已经发生的剧情，使用 mvu_submit_update 提交变化。固定源码包含结构化操作、失败回执、校验与重试机制；它不会保证模型判断永远正确。"
        },
        {
          "heading": "面板如何工作",
          "text": "官方格式参考使用 <initvar> 初始化、[mvu_update] 描述更新规则、<mvu-status/> 提供显示入口，并通过正则与 HTML 面板读取变量。状态栏模板与实际变量可分别排错。"
        },
        {
          "heading": "不等于每轮生成界面",
          "text": "固定模板只需要根据数据重新显示。复杂卡仍可能需要脚本、事件和宿主兼容能力。"
        }
      ],
      "practice": "先制作一个只含好感度的最小卡，测试一次增加与减少；检查后台回执，再检查面板。"
    },
    {
      "id": "ejs",
      "tier": 5,
      "title": "EJS 与动态模板",
      "quick": "模板根据状态、条件或变量生成需要发送的文字，避免在每轮手工编辑所有内容。",
      "deep": "固定世界书文档明确 EJS、宏、预处理和可识别脚本不作为普通静态资料转换。复杂动态模板可能有执行时机、副作用及兼容性问题。",
      "example": "如果好感度高于 50，模板可以提供较亲近的称呼；否则使用普通称呼。",
      "sections": [
        {
          "heading": "静态内容与动态生成",
          "text": "静态世界书正文固定；模板每次根据输入数据渲染。模型看到的是渲染后的文本或未支持时的原始内容。"
        },
        {
          "heading": "执行副作用",
          "text": "模板有时不只是读取，也可能改变状态。重复执行可能导致不一致，不能假设所有模板都可以安全地多次渲染。"
        },
        {
          "heading": "测试重点",
          "text": "分别核对变量值、激活条件、渲染结果与最终请求。SillyTavern 模板兼容不等同于所有 API 完全一致。"
        }
      ],
      "practice": "使用只读条件模板，改变一个变量后查看渲染内容；再独立检查脚本行为。",
      "related": [
        "macro",
        "worldbook",
        "mvu",
        "compat"
      ],
      "refs": [
        "world",
        "projection",
        "helper"
      ]
    },
    {
      "id": "helper",
      "tier": 5,
      "title": "Tavern Helper 与人物卡脚本",
      "quick": "酒馆助手为复杂卡提供可调用的界面、消息、变量和事件接口，让脚本与游戏互动。",
      "deep": "项目的 Tavern Helper 兼容报告采用固定历史基线，区分共享脚本、消息 iframe 和开场预览。支持某个函数名不代表所有运行环境具有相同行为，当前版本需实测。",
      "example": "在状态栏按钮中把「检查地下室」填进输入框；也可以通过事件让面板随变量更新。",
      "sections": [
        {
          "heading": "脚本在哪里运行",
          "text": "脚本由宿主或 iframe 环境执行，可能通过 API 读取当前对局的数据；模型生成的 JavaScript 字符串本身不会自动成为可信程序。"
        },
        {
          "heading": "常见能力",
          "text": "读取消息、访问变量、订阅事件、触发命令、显示 UI 等。不同环境可能有独立权限、生命周期与兼容边界。"
        },
        {
          "heading": "安全原则",
          "text": "只运行信任来源的脚本；检查网络、外部资源、权限和数据修改。不要直接把私密日志或 API key 交给卡内脚本。"
        }
      ],
      "practice": "先测试一个仅显示变量的无副作用面板，再尝试输入框快捷操作，检查两者的权限。",
      "related": [
        "mvu",
        "ui",
        "regex",
        "compat",
        "plugin"
      ],
      "refs": [
        "helper",
        "mvuFormat",
        "readme"
      ]
    },
    {
      "id": "ui",
      "tier": 5,
      "title": "小手机、状态栏与交互式 UI",
      "quick": "界面可以用固定 HTML/CSS/JavaScript 模板，再根据变量和剧情数据更新。",
      "deep": "官方 MVU 格式参考展示通过 Mvu.getMvuData 读取变量并订阅更新事件，按绑定路径重新渲染。具体 UI 沙箱、主题和助手能力随宿主环境变化。",
      "example": "小手机显示联系人、消息和好感度。变量发生变化时只刷新相应区域，而非让模型重写全部 HTML。",
      "sections": [
        {
          "heading": "HTML、CSS、JavaScript 分工",
          "text": "HTML 描述元素结构，CSS 控制外观，JavaScript 处理行为并读取数据。模型可以生成故事或数据，但界面可由程序持续维护。"
        },
        {
          "heading": "数据与模板分离",
          "text": "例如 affection=35，模板读取数值后显示进度。数据错误需要修结算，样式错误需要修 UI，绑定路径错误需要修数据连接。"
        },
        {
          "heading": "为什么会空白",
          "text": "脚本语法、缺失全局接口、错误字段路径、正则替换或权限限制都可能导致渲染失败。先用最小模板确定环境。"
        }
      ],
      "practice": "创建只显示一个变量的界面，确认更新成功后逐步增加按钮、列表与样式。",
      "related": [
        "mvu",
        "regex",
        "helper",
        "troubleshoot"
      ],
      "refs": [
        "mvuFormat",
        "helper"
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
        "troubleshoot",
        "settings"
      ],
      "refs": [
        "compact",
        "context",
        "modelLog",
        "performance"
      ],
      "example": "长背景加上大量历史可能让输入占用接近模型窗口。此时生成或上下文管理可能受到限制。",
      "sections": [
        {
          "heading": "什么增加空间压力",
          "text": "每轮新增玩家输入、正文、动态资料、工具结果；固定背景也可能已经占很大空间。后台 Agent 还可能有自己的上下文。"
        },
        {
          "heading": "为什么字数变短",
          "text": "可能是输入空间占用、模型输出限制、任务要求、生成停止、网络异常或不同的写作策略。不能用单一原因解释所有短回复。"
        },
        {
          "heading": "判断顺序",
          "text": "先确认实际输出 Token、结束原因和调用状态，再看有效输入与窗口。如果背景极长，单纯压缩历史可能不能解决。"
        }
      ],
      "practice": "对比早期与近期的请求长度、输出长度及缓存数据，找出实际变化。"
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
        "cost",
        "frequency"
      ],
      "refs": [
        "preset",
        "readme",
        "modelLog",
        "runtimePresets",
        "prefix"
      ],
      "example": "固定人物设定没有变化时，供应商可能复用相同请求前缀的计算。",
      "sections": [
        {
          "heading": "为什么是前缀",
          "text": "许多供应商按连续相同的 Token 前缀计算可复用部分。改变靠前的内容可能影响后面能复用的范围。具体规则由服务商决定。"
        },
        {
          "heading": "缓存不减少 Context",
          "text": "一个内容在本轮仍有效，即使缓存命中也可能占窗口；它只是改变计算或计费方式。Session 存储与供应商缓存也不是同一个概念。"
        },
        {
          "heading": "如何看成本",
          "text": "固定源码的日志保留 inputTokens、outputTokens、cacheReadTokens、cacheWriteTokens 以及按 TTL 分类的写入字段。代码注释说明这些输入桶是分开的；按供应商真实 usage 和价格计算。"
        },
        {
          "heading": "为什么 DSH 重视稳定前缀",
          "text": "追加式历史、动态更新及 back 位置稳定有助于避免无意义地改变前缀。不过插件、预设、模型与供应商变化都可能导致缓存表现不同。"
        }
      ],
      "practice": "记录两轮只增加历史的请求，再修改一项前部规则，比较 cacheRead 与未缓存输入；不要只看命中率。"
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
        "cost",
        "prefix",
        "settings"
      ],
      "refs": [
        "compact",
        "prompt",
        "summary",
        "compactionPolicy",
        "storyRetention",
        "modelLog"
      ],
      "example": "把很早的剧情整理为摘要，最近的关键情节保留原文；以后需要详细信息时再查历史。",
      "sections": [
        {
          "heading": "为什么压缩",
          "text": "历史持续增长时，需要为新内容与生成保留空间；压缩把不必每次逐字提供的早期信息整理为较短摘要。它会丢失一部分细节。"
        },
        {
          "heading": "三种模式",
          "text": "手动模式、按已完成剧情回合数自动压缩、按窗口占用估算比例自动压缩。自动模式互斥；比例模式缺乏模型窗口信息时暂停判断。具体默认和范围见本页版本事实。"
        },
        {
          "heading": "保留原文与分卷",
          "text": "固定源码的默认原文保留数量为 10 轮，同时受模型窗口预算约束；真实保留轮数可能更少。分卷摘要避免每次重复总结所有旧故事；当旧卷超预算时，才合并一部分早期摘要。"
        },
        {
          "heading": "原始存档与额外请求",
          "text": "官方文档说明原始 Session 事件和剧情记录保留。摘要生成及必要的旧卷合并可能各自消耗模型请求。历史检索可帮助找回细节，但不是无损记忆保证。"
        },
        {
          "heading": "前后台与失败处理",
          "text": "文档描述在安全边界联合压缩前台与绑定剧情后台；部分失败可重试失败侧。独立任务如生图、手机与卡片编辑不一定跟随压缩。"
        }
      ],
      "practice": "在测试对局中进行一次手动压缩，保存压缩前后日志、摘要、原文保留数量及额外请求用量。"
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
        "compact",
        "compactionPolicy",
        "modelLog"
      ],
      "example": "如果每轮压缩额外花费 1 单位，而后续每轮省 0.2 单位，需要约 5 轮才能抵消这次额外开销；这只是教学假设。",
      "sections": [
        {
          "heading": "为什么固定轮数不通用",
          "text": "每轮正文、世界书和工具结果长度不同；模型窗口和供应商价格也不同。固定轮数只能作为方便的运行策略。"
        },
        {
          "heading": "判断是否值得提前压缩",
          "text": "估计一次压缩成本、压缩后的后续请求节省、缓存变化和可能的历史检索开销。如果会话很快结束，压缩可能没有足够时间回本。"
        },
        {
          "heading": "选轮数还是比例",
          "text": "轮数模式适合输入增长较规律的对局；比例模式针对实际估算占用，但依赖模型窗口数据。不能仅根据一次日志给所有玩家推荐黄金值。"
        },
        {
          "heading": "可复现实验",
          "text": "同模型、同人物卡、相近输入和输出长度，分别记录手动、按轮和按比例方案；比较总成本、失败与剧情连续性。"
        }
      ],
      "practice": "使用下面的假设数据工具测试回本逻辑，再把自己的真实 usage 与价格代入。"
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
      "refs": [
        "modelLog"
      ],
      "example": "一轮正文可能产生多次请求，费用要把正文、工具循环、后台及压缩的所有请求加起来。",
      "sections": [
        {
          "heading": "分别计价",
          "text": "按供应商价格表对未缓存输入、缓存读取、缓存写入、输出等分别计算。若供应商使用不同字段或把缓存 Token 计入总输入，先统一统计口径，避免重复加总。"
        },
        {
          "heading": "公式",
          "text": "以每百万 Token 单价为例：总费用 = 各类别 Token × 对应单价 ÷ 1,000,000 的加总。跨多个模型按每个请求的实际模型价格分别计算。"
        },
        {
          "heading": "省钱与体验",
          "text": "减少不必要的上下文，按需使用资料，选择适合任务的模型，比较压缩开销，并检查重复调用。便宜的结算模型可能产生更多失败和重试。"
        },
        {
          "heading": "数据优先",
          "text": "模型供应商账单是实际付费记录；本地估算仅用于判断。下面计算器的数字全部是假设值，必须自行填入真实价格。"
        }
      ],
      "practice": "选取完整的 10 个剧情回合，汇总每个请求的 usage，分别统计前台与后台再对账。"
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
        "agent",
        "round"
      ],
      "refs": [
        "compact",
        "readme",
        "settings",
        "compactionPolicy",
        "modelLog"
      ],
      "example": "配置文字模型和 API，之后根据实际需要选择前台、后台、工作台或压缩模型，以及压缩模式。",
      "sections": [
        {
          "heading": "源码确认的模型设置",
          "text": "tavern-settings.js 处理 defaultForegroundModel、defaultBackgroundModel、defaultWorkbenchModel、defaultCompactionModel、polishModel 等模型配置键，并支持部分会话级配置。配置键存在不等于所有平台 UI 入口完全相同。"
        },
        {
          "heading": "任务如何选模型",
          "text": "正文模型以叙事能力和稳定性为主要考量；后台结算重视结构化结果与规则遵循；压缩重视保留事实；工作台重视资源读取和修改能力。没有通用最佳组合。"
        },
        {
          "heading": "运行设置优先级",
          "text": "核对全局默认、对局覆盖、插件配置以及模型实际支持范围。版本参数事实集中记录。用户已确认不讲通用采样参数的所谓黄金区间。"
        }
      ],
      "practice": "调整一个实际可用的模型设置；从后续日志确认对应任务使用的模型确实改变。"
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
        "registry",
        "compat"
      ],
      "refs": [
        "plugin",
        "readme",
        "ecosystem",
        "architecture"
      ],
      "example": "远程访问插件扩展访问方式；剧情插件可以提供本轮规则或数据；Skill 可教模型怎样使用相关能力。",
      "sections": [
        {
          "heading": "插件属于程序扩展",
          "text": "插件可注册界面、事件、模型任务、数据、工具等能力。它未必直接注入 Prompt，也未必消耗模型 Token。"
        },
        {
          "heading": "两个生态",
          "text": "DSH Harness 插件依赖宿主能力；DSH Tavern 专属插件面向酒馆领域 API。SillyTavern 扩展、内嵌脚本与兼容资源属于不同层次，不能简单互装。"
        },
        {
          "heading": "固定 API 示例",
          "text": "promptSection 用于正文中较稳定的提示内容；turnSection 提供本轮动态信息；guideSource 提供 Guide；worldbookEntries 将条目交给世界书召回；settlementTool 给后台注册工具。具体模式、权限和时机见接口文档。"
        },
        {
          "heading": "维护与安全",
          "text": "检查来源、兼容版本、访问数据和网络行为；先在测试对局启用。排错时一次只关闭或修改一个插件，保留日志。"
        }
      ],
      "practice": "从官方插件目录选择一个非关键插件，在测试会话启用并确认实际功能及日志。"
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
        "troubleshoot",
        "compat"
      ],
      "refs": [
        "readme",
        "plugin",
        "ecosystem"
      ],
      "example": "插件目录按用途分类；功能转为内置时，原有科普文章不需要搬家。",
      "sections": [
        {
          "heading": "已公开的初始研究对象",
          "text": "README 提到 dsh-pocket（远程访问）、dsh-webui-auth（访问认证）和 dsh-tavern-image（剧情配图）。这些用途来自项目说明，不代表当前兼容状态已实测。"
        },
        {
          "heading": "查看当前状态",
          "text": "插件可能更名、转正、移除或停止维护。目录记录来源及核实状态，不重复跟踪全部版本变化。"
        },
        {
          "heading": "开发入口",
          "text": "先理解宿主与 Tavern 的扩展职责，再阅读对应 Plugin API 和 Capability；新接口尽量使用能力检查，避免依赖私有实现。"
        }
      ],
      "practice": "查阅目标插件 README、版本、许可证和权限；使用前确认与自己的宿主版本匹配。"
    },
    {
      "id": "compat",
      "tier": 7,
      "title": "SillyTavern 资源兼容边界",
      "quick": "支持人物卡、世界书或正则，不等于可以直接安装全部 SillyTavern 扩展。",
      "deep": "项目 README 描述支持多类卡片资源，但 DSH 有自身运行机制和插件生态；历史 helper 兼容报告区分不同执行环境。应逐项核对实际卡片的功能，而非计算一个总兼容百分比。",
      "example": "简单 JSON 人物卡正常游玩，不意味着依赖复杂世界书递归、EJS 与扩展接口的小手机卡也正常。",
      "sections": [
        {
          "heading": "把兼容性拆开",
          "text": "文件能否导入、字段能否读取、规则是否激活、脚本能否运行、界面能否显示、状态是否正确更新，是六种不同结果。"
        },
        {
          "heading": "原生与兼容模式",
          "text": "预设转换及世界书运行策略可能不同；插件 API 文档也明确部分注入接口在 SillyTavern 兼容请求模式不生效。"
        },
        {
          "heading": "最小案例验证",
          "text": "记录卡片依赖，使用测试副本逐项启用，从简单正文开始再测试模板、变量、脚本和插件。"
        }
      ],
      "practice": "把一个复杂卡的依赖分成世界书、预设、正则、MVU、脚本，逐项确认。",
      "related": [
        "plugin",
        "registry",
        "worldbook",
        "preset",
        "mvu",
        "helper"
      ],
      "refs": [
        "readme",
        "plugin",
        "helper",
        "conversion",
        "world"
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
    },
    "architecture": {
      "title": "Architecture · 项目架构",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/architecture.md"
    },
    "timeline": {
      "title": "ADR 0006 · 正文独立提交",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/adr/0006-foreground-commits-before-derived-settlement.md"
    },
    "workbench": {
      "title": "卡片工作台产品设计",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/specs/card-workbench.md"
    },
    "cardReading": {
      "title": "人物卡字段读取",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/card-reading.js"
    },
    "cardFiles": {
      "title": "人物卡导入存储",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/card-files.js"
    },
    "cardSnapshots": {
      "title": "会话人物卡快照",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/play-card-snapshots.js"
    },
    "cardPrompt": {
      "title": "卡内 System Prompt 更新",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/card-system-prompt.js"
    },
    "personas": {
      "title": "玩家 Persona",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/player-personas.js"
    },
    "activation": {
      "title": "世界书激活与预算",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/worldbook-activation.js"
    },
    "conversion": {
      "title": "SillyTavern 预设转换",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/preset-conversion-preview.js"
    },
    "runtimePresets": {
      "title": "运行时预设",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/runtime-presets.js"
    },
    "compactionPolicy": {
      "title": "自动压缩策略校验",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/auto-compaction.js"
    },
    "storyRetention": {
      "title": "原文保留与分卷摘要",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/story-compaction.js"
    },
    "settings": {
      "title": "Tavern 运行设置",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/tavern-settings.js"
    },
    "historyRecall": {
      "title": "原文历史检索",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/history-recall.js"
    },
    "guideContent": {
      "title": "Guide 数据与校验",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/guide-content.js"
    },
    "mvuFormat": {
      "title": "MVU 卡格式参考",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/presets/tavern/skills/card-to-mvu/references/mvu-format.md"
    },
    "mvuSettlement": {
      "title": "MVU 后台结算",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/mvu-background-settlement.js"
    },
    "projection": {
      "title": "宏、正则与内容投影",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/runtime-content-projection.js"
    },
    "helper": {
      "title": "Tavern Helper API 兼容报告（历史）",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/tavern-helper-api-coverage.md"
    },
    "performance": {
      "title": "页面与开局性能诊断",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/request-performance-diagnostics.md"
    },
    "modelLog": {
      "title": "模型请求日志",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/model-request-log.js"
    },
    "ecosystem": {
      "title": "插件生态设计理念",
      "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/plugin-ecosystem.md"
    },
    "st": {
      "title": "SillyTavern 官方文档（通用参考入口，待逐项核查）",
      "url": "https://docs.sillytavern.app/"
    },
    "wiki": {
      "title": "DSH Tavern 官方 Wiki（操作路径以当前版本为准）",
      "url": "https://github.com/flizzywine/dsh-tavern/wiki"
    },
    "oldWiki": {
      "title": "历史 Wiki · 提示层装配（DSHT 3.4.0）",
      "url": "https://github.com/flizzywine/dsh-tavern/wiki/%E6%8F%90%E7%A4%BA%E5%B1%82%E8%A3%85%E9%85%8D/f06f70e9e20beb0463f7c2adb8c1873767af658f"
    }
  },
  "commit": "ef7c46c111f4c075aa654100e035d4e23642b909",
  "glossary": [
    [
      "LLM",
      "大语言模型；根据输入生成后续 Token。",
      "llm"
    ],
    [
      "Token",
      "模型处理文本的单位，保留英文。",
      "token"
    ],
    [
      "Context Window",
      "上下文窗口，一次推理可用的信息容量。",
      "token"
    ],
    [
      "Message / Role",
      "消息及其角色。",
      "message"
    ],
    [
      "Prompt",
      "提供给模型的提示词或要求。",
      "message"
    ],
    [
      "Context Assembly",
      "上下文组装：软件如何准备模型输入。",
      "assembly"
    ],
    [
      "Agent / Harness",
      "执行任务的 Agent 与支持其运行的软件系统。",
      "agent"
    ],
    [
      "Tool Call / Result",
      "工具调用及执行结果。",
      "tool"
    ],
    [
      "Skill",
      "可以按需使用的知识、方法与资源。",
      "skill"
    ],
    [
      "Character Card",
      "人物卡。",
      "card"
    ],
    [
      "Player Persona",
      "玩家身份与描述。",
      "persona"
    ],
    [
      "PHI",
      "Post History Instructions，人物卡补充指令字段。",
      "phi"
    ],
    [
      "Worldbook / Lorebook",
      "世界书，管理背景知识条目。",
      "worldbook"
    ],
    [
      "Preset",
      "预设，可复用的生成规则。",
      "preset"
    ],
    [
      "Guide",
      "持续指引，面向当前对局。",
      "guide"
    ],
    [
      "Foreground Frame",
      "DSH 项目内部对象；收集本轮输入和贡献内容，经 Adapter 转成消息。保留原名，不额外创造同义术语。",
      "assembly"
    ],
    [
      "Stable Prefix",
      "稳定前缀。",
      "prefix"
    ],
    [
      "Snapshot",
      "快照，需结合具体对象和生命周期解释。",
      "lifecycle"
    ],
    [
      "Turn / Session",
      "回合与会话；不一定等于一次模型调用。",
      "round"
    ],
    [
      "Cache Hit / Miss",
      "缓存命中与未命中。",
      "cache"
    ],
    [
      "Compact",
      "上下文压缩。",
      "compact"
    ],
    [
      "MVU",
      "人物卡生态中的变量更新机制。",
      "mvu"
    ],
    [
      "Macro",
      "宏，用于运行时占位替换。",
      "macro"
    ],
    [
      "Regex",
      "正则表达式。",
      "regex"
    ],
    [
      "EJS",
      "动态模板技术。",
      "ejs"
    ],
    [
      "OOC",
      "角色行为偏离原设定。",
      "card"
    ],
    [
      "Plugin",
      "程序插件，扩展宿主或 Tavern 能力。",
      "plugin"
    ]
  ],
  "facts": {
    "worldbook": [
      [
        "默认扫描深度",
        "2 条消息；条目可以覆盖",
        "activation"
      ],
      [
        "默认 Token 预算",
        "8192（本地估算）",
        "activation"
      ],
      [
        "自动注入上限",
        "5 条符合策略的静态条目",
        "rank"
      ],
      [
        "自动注入冷却",
        "10 个已完成剧情回合；资料版本变化等可影响冷却",
        "rank"
      ],
      [
        "递归",
        "激活代码支持递归条件；模式和复杂卡兼容性待测",
        "activation"
      ],
      [
        "按需资料",
        "静态非常驻条目可派生为 Skill；原 JSON 为编辑来源",
        "world"
      ]
    ],
    "compact": [
      [
        "默认压缩模式",
        "手动；源码同时设有 rounds=20、percent=80 默认配置值，手动模式不据此自动触发",
        "compactionPolicy"
      ],
      [
        "按轮自动压缩",
        "1–1000 个已完成的不同剧情回合",
        "compactionPolicy"
      ],
      [
        "按比例自动压缩",
        "10–95%；窗口未知时暂停判断",
        "compactionPolicy"
      ],
      [
        "最近原文保留",
        "默认 10 轮；内部 retainRounds 接受 0–100，源码注明无对应设置 UI",
        "compactionPolicy"
      ],
      [
        "原文预算",
        "模型窗口的 25% 为保留原文预算，实际轮数受长度影响",
        "storyRetention"
      ],
      [
        "分卷摘要预算",
        "模型窗口的 15%；超过后计划合并较早卷",
        "storyRetention"
      ]
    ],
    "guide": [
      [
        "单条 Guide",
        "最多 2000 个 JS 字符单位",
        "guideContent"
      ],
      [
        "方案条目及本局累计",
        "1–20 条；本局累计最多 20 条",
        "guideContent"
      ],
      [
        "方案名称",
        "1–80 个 JS 字符单位",
        "guideContent"
      ]
    ],
    "troubleshoot": [
      [
        "模型完整请求原文保留",
        "源码常量 3 轮、每局 8 MiB 预算；最新 Session 请求有保留例外，索引和响应等可继续保存",
        "modelLog"
      ],
      [
        "隐私",
        "transport metadata 脱敏；messages、tools、system 等证据保留原文",
        "modelLog"
      ]
    ]
  },
  "plugins": [
    {
      "title": "dsh-pocket",
      "purpose": "手机远程访问",
      "ecosystem": "DSH",
      "url": "https://github.com/shaobeichen/dsh-pocket",
      "status": "官方 README 列举；未实测"
    },
    {
      "title": "dsh-webui-auth",
      "purpose": "远程访问认证",
      "ecosystem": "DSH",
      "url": "https://github.com/Yuuz12/dsh-webui-auth",
      "status": "官方 README 列举；未实测"
    },
    {
      "title": "dsh-tavern-image",
      "purpose": "场景配图",
      "ecosystem": "Tavern",
      "url": "https://github.com/weixinlll/dsh-tavern-image",
      "status": "官方 README 列举；未实测"
    }
  ],
  "faq": [
    [
      "急急急，我要玩人物卡！",
      "start"
    ],
    [
      "卡片工作台怎么用？",
      "workbench"
    ],
    [
      "为什么回复字数越来越少？",
      "pressure"
    ],
    [
      "什么是压缩？为什么需要压缩？",
      "compact"
    ],
    [
      "多少 Turn 压缩一次？",
      "frequency"
    ],
    [
      "怎么省钱？",
      "cost"
    ],
    [
      "为什么世界书没有生效？",
      "world-strategy"
    ],
    [
      "为什么我修改了规则还没效果？",
      "lifecycle"
    ],
    [
      "状态栏或小手机显示异常怎么办？",
      "troubleshoot"
    ],
    [
      "插件在哪里？能直接用原版酒馆插件吗？",
      "compat"
    ]
  ]
};
