window.OUTLINE = {
  "version": "0.6",
  "nodes": [
    {
      "id": "1.1",
      "title": "LLM 大语言模型",
      "items": [
        "什么是 LLM？",
        "模型训练阶段学到了什么？",
        "模型如何逐步生成 Token？",
        "模型与聊天应用的区别。",
        "为什么没有人物设定时，模型通常表现得像通用助手？",
        "模型自身知识与外部提供的信息。"
      ],
      "notes": [],
      "articles": [
        "llm"
      ],
      "state": "draft"
    },
    {
      "id": "1.2",
      "title": "Token 与 Context Window",
      "items": [
        "Token 是什么？",
        "Token 数量与字数的区别。",
        "Input Token 与 Output Token。",
        "Context Window 的容量与实际占用。",
        "从没有额外应用层信息的空白 Context 开始。",
        "对话持续增长时，上下文发生了什么变化？",
        "模型上下文与完整聊天记录的区别。"
      ],
      "notes": [],
      "articles": [
        "token"
      ],
      "state": "sample"
    },
    {
      "id": "1.3",
      "title": "Message 与 Role",
      "items": [
        "什么是 Message？",
        "System、User、Assistant、Tool。",
        "Message Role 与 Content 的区别。",
        "单轮对话与多轮对话。",
        "历史消息如何被提供给模型？",
        "玩家界面与模型实际接收内容的差异。"
      ],
      "notes": [],
      "articles": [
        "message"
      ],
      "state": "draft"
    },
    {
      "id": "1.4",
      "title": "Prompt 与上下文注入",
      "items": [
        "Prompt 是什么？",
        "Prompt 与 Context 的关系。",
        "如何让通用模型扮演一个指定人物？",
        "什么是 Injection？",
        "静态信息与动态信息。",
        "上下文注入与安全领域 Prompt Injection 的区别。",
        "指令之间可能出现的冲突。"
      ],
      "notes": [],
      "articles": [
        "injection"
      ],
      "state": "draft"
    },
    {
      "id": "1.5",
      "title": "Tool 的初步认识",
      "items": [
        "为什么模型可以请求调用工具？",
        "Tool Definition、Tool Call、Tool Result。",
        "工具返回结果如何进入后续上下文？",
        "一次模型生成与多步骤执行的区别。"
      ],
      "notes": [],
      "articles": [
        "tool"
      ],
      "state": "draft"
    },
    {
      "id": "2.1",
      "title": "人物卡 Character Card",
      "items": [],
      "notes": [],
      "articles": [
        "card"
      ],
      "state": "group"
    },
    {
      "id": "2.1.1",
      "title": "人物卡的定位",
      "items": [
        "为什么需要人物卡？",
        "人物卡与 Persona 的关系。",
        "人物卡如何描述单个角色、多个角色或整个世界？",
        "人物卡与玩家身份之间的关系。"
      ],
      "notes": [],
      "articles": [
        "card",
        "persona"
      ],
      "state": "draft"
    },
    {
      "id": "2.1.2",
      "title": "文件格式与数据结构",
      "items": [
        "PNG 人物卡如何储存文字设定？",
        "JSON 人物卡。",
        "DSH 原生人物卡格式。",
        "图片、角色数据与扩展资源。",
        "SillyTavern 人物卡兼容性。"
      ],
      "notes": [],
      "articles": [
        "cardformat"
      ],
      "state": "draft"
    },
    {
      "id": "2.1.3",
      "title": "核心字段",
      "items": [],
      "notes": [
        "| 字段                  | 内容         |",
        "| ------------------- | ---------- |",
        "| Name                | 人物名称       |",
        "| Description         | 人物描述与核心设定  |",
        "| Personality         | 性格         |",
        "| Scenario            | 故事场景       |",
        "| First Message       | 开场白        |",
        "| Alternate Greetings | 备选开场白      |",
        "| Mes Example         | 对话示例       |",
        "| System Prompt       | 人物卡附带的系统指令 |",
        "| PHI                 | 历史后补充指令    |",
        "| Character Book      | 内嵌世界书      |",
        "| Extensions          | 扩展数据       |"
      ],
      "articles": [
        "card"
      ],
      "state": "draft"
    },
    {
      "id": "2.1.4",
      "title": "人物卡注入机制",
      "items": [
        "导入人物卡时发生了什么？",
        "新建对局时如何读取人物卡？",
        "哪些字段属于长期设定？",
        "哪些字段成为对话历史？",
        "游玩过程中修改人物卡何时生效？",
        "人物卡与 OOC 的关系。"
      ],
      "notes": [],
      "articles": [
        "card",
        "lifecycle"
      ],
      "state": "draft"
    },
    {
      "id": "2.1.5",
      "title": "PHI 专题",
      "items": [
        "Post History Instructions 的定位。",
        "PHI 与人物卡 System Prompt 的区别。",
        "PHI 与预设、Guide 的关系。",
        "DSH Tavern 如何处理 PHI？",
        "PHI 适合承载哪些内容？"
      ],
      "notes": [],
      "articles": [
        "phi"
      ],
      "state": "draft"
    },
    {
      "id": "2.1.6",
      "title": "复杂人物卡",
      "items": [
        "内嵌世界书。",
        "正则脚本。",
        "MVU。",
        "酒馆助手。",
        "交互式界面及其他扩展资源。"
      ],
      "notes": [],
      "articles": [
        "card",
        "mvu",
        "helper",
        "ui"
      ],
      "state": "draft"
    },
    {
      "id": "2.2",
      "title": "世界书 Worldbook / Lorebook",
      "items": [],
      "notes": [],
      "articles": [
        "worldbook"
      ],
      "state": "group"
    },
    {
      "id": "2.2.1",
      "title": "世界书的定位",
      "items": [
        "为什么长篇世界设定需要拆分？",
        "世界书如何管理大量背景知识？",
        "世界书与人物描述的职责划分。",
        "人物、地点、组织、历史、物品和世界规则。"
      ],
      "notes": [],
      "articles": [
        "worldbook"
      ],
      "state": "sample"
    },
    {
      "id": "2.2.2",
      "title": "世界书条目结构",
      "items": [
        "标题与正文。",
        "主关键词及辅助关键词。",
        "启用与停用。",
        "常驻与条件触发。",
        "Scan Depth。",
        "Injection Depth。",
        "注入顺序。",
        "Token Budget。",
        "冷却与递归触发。"
      ],
      "notes": [],
      "articles": [
        "worldbook",
        "world-strategy"
      ],
      "state": "sample"
    },
    {
      "id": "2.2.3",
      "title": "SillyTavern 世界书机制",
      "items": [
        "蓝灯与绿灯。",
        "关键词扫描及激活。",
        "条目筛选和注入位置。",
        "递归扫描。",
        "世界书如何进入上下文？"
      ],
      "notes": [],
      "articles": [
        "world-strategy",
        "compat"
      ],
      "state": "sample"
    },
    {
      "id": "2.2.4",
      "title": "DSH Tavern 世界书机制",
      "items": [
        "自动注入与主动检索。",
        "常驻静态条目。",
        "非常驻静态条目。",
        "相关性排序，例如 BM25。",
        "注入预算及冷却。",
        "世界书向 Skill 的派生转换。",
        "动态条目、EJS 与 MVU 的处理。",
        "世界书修改后的同步机制。"
      ],
      "notes": [],
      "articles": [
        "world-strategy",
        "worldbook"
      ],
      "state": "sample"
    },
    {
      "id": "2.2.5",
      "title": "DSH Tavern 与 SillyTavern 的差异",
      "items": [
        "相同人物卡在不同平台可能产生不同结果的原因。",
        "世界书与 Prompt Cache 的关系。",
        "主动检索与传统自动注入的区别。",
        "动态模板及复杂触发规则的兼容性。",
        "如何判断人物卡是否需要适配？"
      ],
      "notes": [],
      "articles": [
        "world-strategy",
        "compat"
      ],
      "state": "sample"
    },
    {
      "id": "2.2.6",
      "title": "当前实现与已知限制",
      "items": [],
      "notes": [],
      "articles": [
        "worldbook",
        "world-strategy"
      ],
      "state": "sample"
    },
    {
      "id": "2.3",
      "title": "预设 Preset",
      "items": [],
      "notes": [],
      "articles": [
        "preset"
      ],
      "state": "group"
    },
    {
      "id": "2.3.1",
      "title": "预设的定位",
      "items": [
        "为什么需要预设？",
        "预设如何影响文风、篇幅、人称与叙事方式？",
        "人物卡、世界书与预设的职责区别。",
        "内置 System Prompt 与外部预设的关系。",
        "为什么 DSH Tavern 不使用外部预设也能游玩？"
      ],
      "notes": [],
      "articles": [
        "preset"
      ],
      "state": "draft"
    },
    {
      "id": "2.3.2",
      "title": "预设结构",
      "items": [
        "Prompt Entry。",
        "条目启用与停用。",
        "Message Role。",
        "条目顺序。",
        "注入位置。",
        "Marker 占位条目。",
        "Macro 与扩展内容。"
      ],
      "notes": [],
      "articles": [
        "preset"
      ],
      "state": "draft"
    },
    {
      "id": "2.3.3",
      "title": "DSH Tavern 三段式预设",
      "items": [
        "Front。",
        "Middle。",
        "Back。",
        "SillyTavern 预设的导入与转换。",
        "预设的 Role 转换。",
        "固定内容、动态内容与缓存。",
        "修改预设后何时生效？"
      ],
      "notes": [],
      "articles": [
        "preset",
        "prefix"
      ],
      "state": "draft"
    },
    {
      "id": "2.3.4",
      "title": "预设冲突与适配",
      "items": [
        "多条指令发生冲突时会怎样？",
        "为什么长预设不一定更有效？",
        "消息位置对生成的影响。",
        "为什么同一份预设在不同平台表现不同？",
        "如何验证预设是否实际生效？"
      ],
      "notes": [],
      "articles": [
        "preset",
        "lifecycle"
      ],
      "state": "draft"
    },
    {
      "id": "2.4",
      "title": "三件套的完整组合",
      "items": [
        "从同一个简单人物卡开始。",
        "逐步加入世界书。",
        "加入不同预设。",
        "对比模型输入与生成结果。",
        "理解资源如何共同参与上下文组装。"
      ],
      "notes": [],
      "articles": [
        "assembly",
        "card",
        "worldbook",
        "preset"
      ],
      "state": "draft"
    },
    {
      "id": "3.1",
      "title": "LLM、Agent 与 Harness",
      "items": [
        "LLM 的职责。",
        "Agent 的定位。",
        "Harness 的定位。",
        "Agent Loop。",
        "Session 与 Turn。",
        "一轮剧情是否等于一次模型请求？",
        "为什么同一模型在不同 Harness 中可能表现不同？"
      ],
      "notes": [],
      "articles": [
        "agent"
      ],
      "state": "draft"
    },
    {
      "id": "3.2",
      "title": "DSH Tavern 的任务分工",
      "items": [
        "前台正文生成。",
        "后台变量结算。",
        "候选项生成。",
        "人物档案生成。",
        "人物状态维护。",
        "卡片工作台 Agent。",
        "调试 Agent。",
        "不同任务的 Context 范围。",
        "任务之间的数据传递。",
        "前后台分离的收益与成本。"
      ],
      "notes": [],
      "articles": [
        "agent",
        "round"
      ],
      "state": "draft"
    },
    {
      "id": "3.3",
      "title": "内置 Agent System Prompt",
      "items": [],
      "notes": [
        "| Prompt ID          | 研究对象          |",
        "| ------------------ | ------------- |",
        "| `system-append`    | 多种任务共用的附加指令   |",
        "| `story`            | 正文 Agent 核心规则 |",
        "| `script-story`     | 剧本模式补充        |",
        "| `polish`           | 正文精修          |",
        "| `polish-guidance`  | 按意见精修         |",
        "| `candidate-story`  | 普通候选项         |",
        "| `candidate-script` | 剧本候选项         |",
        "| `story-compaction` | 前台上下文压缩       |",
        "| `card-workspace`   | 卡片工作台         |"
      ],
      "articles": [
        "prompt"
      ],
      "state": "draft"
    },
    {
      "id": "3.4",
      "title": "Tool Calling",
      "items": [
        "Tool Definition。",
        "工具参数与结构。",
        "模型如何发起 Tool Call？",
        "Harness 如何执行工具？",
        "Tool Result 如何提供给模型？",
        "为什么工具调用可能增加模型请求次数？",
        "主动检索世界书。",
        "主动检索历史记录。",
        "通过工具提交结构化结果。",
        "工具执行失败与重试。"
      ],
      "notes": [],
      "articles": [
        "tool"
      ],
      "state": "draft"
    },
    {
      "id": "3.5",
      "title": "Skill",
      "items": [
        "Skill 是什么？",
        "Skill 如何组织可复用知识及方法？",
        "常驻 Prompt 与按需读取的区别。",
        "Skill 的发现、选择和读取。",
        "`SKILL.md` 与 References。",
        "Skill 与 Tool 的关系。",
        "为什么世界书可以组织成 Skill？",
        "Skill 能够承载哪些事实及方法？",
        "Skill 的 Token 成本与局限。"
      ],
      "notes": [],
      "articles": [
        "skill"
      ],
      "state": "draft"
    },
    {
      "id": "3.6",
      "title": "一轮游玩的完整生命周期",
      "items": [
        "接收玩家输入。",
        "准备上下文。",
        "前台正文生成。",
        "按需调用 Tool 与 Skill。",
        "生成并保存正文。",
        "后台变量结算及辅助任务。",
        "候选项生成。",
        "会话及状态更新。",
        "进入下一 Turn。"
      ],
      "notes": [],
      "articles": [
        "round"
      ],
      "state": "draft"
    },
    {
      "id": "3.7",
      "title": "Context Assembly 上下文组装机制",
      "items": [],
      "notes": [],
      "articles": [
        "assembly"
      ],
      "state": "group"
    },
    {
      "id": "3.7.1",
      "title": "上下文的组成",
      "items": [
        "Message。",
        "Role。",
        "Content。",
        "DSH Tavern 内部使用的 Section 与 Slot。",
        "每轮动态信息如何被整理成一条 Message？",
        "源码中的 Foreground Frame。"
      ],
      "notes": [],
      "articles": [
        "assembly",
        "message"
      ],
      "state": "draft"
    },
    {
      "id": "3.7.2",
      "title": "内容如何进入上下文？",
      "items": [
        "Stable Prefix。",
        "每轮动态注入。",
        "内容变化时追加更新。",
        "Snapshot。",
        "Tool Result。",
        "Skill 按需读取。"
      ],
      "notes": [],
      "articles": [
        "prefix",
        "assembly",
        "skill"
      ],
      "state": "draft"
    },
    {
      "id": "3.7.3",
      "title": "内容生命周期",
      "items": [
        "会话初始化。",
        "每轮重新组装。",
        "内容变化时更新。",
        "资源修改后的同步。",
        "压缩后的上下文恢复。",
        "不同 Agent 的信息可见范围。"
      ],
      "notes": [],
      "articles": [
        "lifecycle"
      ],
      "state": "draft"
    },
    {
      "id": "3.7.4",
      "title": "Prompt 的影响因素",
      "items": [
        "Message Role。",
        "Position Effect。",
        "Recency Effect。",
        "Instruction Conflict。",
        "Required 与可裁剪内容。",
        "指令可见性与模型遵循能力。"
      ],
      "notes": [],
      "articles": [
        "message",
        "assembly"
      ],
      "state": "draft"
    },
    {
      "id": "3.7.5",
      "title": "DSH Tavern 的完整上下文组装",
      "items": [
        "Harness System Prompt。",
        "Tavern System Prompt。",
        "人物卡字段。",
        "预设 Front、Middle、Back。",
        "PHI 与 Guide。",
        "世界书。",
        "人物状态及变量。",
        "剧本相关信息。",
        "文风参考。",
        "插件注入。",
        "历史消息。",
        "玩家本轮输入。"
      ],
      "notes": [],
      "articles": [
        "assembly"
      ],
      "state": "draft"
    },
    {
      "id": "3.7.6",
      "title": "实际请求分析",
      "items": [
        "如何读取真实模型请求？",
        "如何确认某项内容是否进入 Context？",
        "如何确认实际 Message Role？",
        "修改内容后何时生效？",
        "如何识别缺失、重复及冲突指令？",
        "如何对照源码与实际运行结果？"
      ],
      "notes": [],
      "articles": [
        "assembly",
        "troubleshoot"
      ],
      "state": "sample"
    },
    {
      "id": "4.1",
      "title": "Guide 持续指引",
      "items": [
        "Guide 的定位及作用范围。",
        "Guide 与预设、PHI 的区别。",
        "如何引导文风、剧情节奏及角色关系？",
        "Guide 如何参与前后台任务？",
        "Guide 库与当前对局。"
      ],
      "notes": [],
      "articles": [
        "guide"
      ],
      "state": "draft"
    },
    {
      "id": "4.2",
      "title": "重新生成、带意见重写与精修",
      "items": [
        "普通重新生成。",
        "带意见重写。",
        "正文精修。",
        "三种操作的区别及适用场景。",
        "对历史、变量及缓存可能产生的影响。"
      ],
      "notes": [],
      "articles": [
        "rewrite"
      ],
      "state": "draft"
    },
    {
      "id": "4.3",
      "title": "剧本模式 Script Mode",
      "items": [
        "剧本模式的定位。",
        "与人物卡 Scenario 的区别。",
        "导入小说、大纲或剧本。",
        "剧本片段按需读取。",
        "主线推进与玩家自由。",
        "剧本进度及候选项。"
      ],
      "notes": [],
      "articles": [
        "script"
      ],
      "state": "draft"
    },
    {
      "id": "4.4",
      "title": "候选项 Choice",
      "items": [
        "为什么需要候选项？",
        "正文与候选项生成的职责区别。",
        "候选项如何形成？",
        "如何减少剧情停滞？",
        "不同候选项模式的适用场景。"
      ],
      "notes": [],
      "articles": [
        "choice"
      ],
      "state": "draft"
    },
    {
      "id": "4.5",
      "title": "长期记忆 Memory",
      "items": [
        "原始聊天记录、摘要与长期记忆。",
        "Agent 如何检索历史剧情？",
        "为什么保存了历史仍可能忘记剧情？",
        "主动检索的作用及局限。",
        "与 Compact 的关系。"
      ],
      "notes": [],
      "articles": [
        "memory"
      ],
      "state": "draft"
    },
    {
      "id": "4.6",
      "title": "后台人物档案",
      "items": [
        "新增 NPC 为什么需要独立档案？",
        "外貌、性格、动机与人物关系。",
        "档案生成、读取与复用。",
        "人物档案与人物卡、世界书的关系。"
      ],
      "notes": [],
      "articles": [
        "npc"
      ],
      "state": "draft"
    },
    {
      "id": "4.7",
      "title": "写作 Skill",
      "items": [
        "如何将写作知识组织为 Skill？",
        "从写作教程或样文创建 Skill。",
        "不同场景的写作 Skill。",
        "写作 Skill 与常驻预设的适用边界。",
        "按需调用与 Token 成本。"
      ],
      "notes": [],
      "articles": [
        "writing-skill"
      ],
      "state": "draft"
    },
    {
      "id": "4.8",
      "title": "卡片工作台",
      "items": [
        "卡片 Agent 的定位。",
        "从零创建人物卡。",
        "从小说提取人物设定。",
        "对话式修改人物卡。",
        "修改世界书与预设。",
        "审查、测试及调试结果。"
      ],
      "notes": [],
      "articles": [
        "workbench"
      ],
      "state": "draft"
    },
    {
      "id": "4.9",
      "title": "文风参考与联想 Style Reference",
      "items": [
        "写作样例如何影响生成？",
        "如何检索相关的文风样例？",
        "样例与直接写作指令的区别。",
        "与写作 Skill、Preset 的关系。",
        "Token 及性能开销。",
        "DSH Tavern 当前实现与可用状态。"
      ],
      "notes": [],
      "articles": [
        "style"
      ],
      "state": "draft"
    },
    {
      "id": "4.10",
      "title": "剧情辅助与状态维护",
      "items": [
        "人物姿势及状态记录。",
        "剧情推进辅助。",
        "行动结果与规则判定。",
        "其他具有实际使用价值的辅助功能。"
      ],
      "notes": [],
      "articles": [
        "npc",
        "plugin"
      ],
      "state": "draft"
    },
    {
      "id": "5.1",
      "title": "Macro",
      "items": [
        "Macro 的定位。",
        "`{{char}}` 与 `{{user}}`。",
        "占位符与动态内容替换。",
        "变量作用范围。",
        "Macro 如何参与上下文组装？"
      ],
      "notes": [],
      "articles": [
        "macro"
      ],
      "state": "draft"
    },
    {
      "id": "5.2",
      "title": "Regex 正则表达式",
      "items": [
        "Regex 是什么？",
        "文本匹配、提取与替换。",
        "输入侧与输出侧处理。",
        "模型实际接收的文字与界面显示内容。",
        "正则美化及常见问题。"
      ],
      "notes": [],
      "articles": [
        "regex"
      ],
      "state": "draft"
    },
    {
      "id": "5.3",
      "title": "EJS 与动态模板",
      "items": [
        "什么是动态模板？",
        "条件判断与变量读取。",
        "静态文本与模板渲染的区别。",
        "EJS 如何影响世界书及 Prompt？",
        "动态模板兼容性。"
      ],
      "notes": [],
      "articles": [
        "ejs"
      ],
      "state": "draft"
    },
    {
      "id": "5.4",
      "title": "MVU",
      "items": [
        "为什么剧情需要结构化状态？",
        "变量与变量类型。",
        "变量初始化。",
        "变量更新规则。",
        "后台结算。",
        "状态栏与变量数据的关系。",
        "传统状态栏与 MVU 状态栏。",
        "人物卡转 MVU。",
        "变量更新失败与调试。"
      ],
      "notes": [],
      "articles": [
        "mvu"
      ],
      "state": "draft"
    },
    {
      "id": "5.5",
      "title": "酒馆助手与脚本",
      "items": [
        "酒馆助手的定位。",
        "脚本与模型生成的区别。",
        "脚本如何读取及修改变量？",
        "脚本运行环境。",
        "SillyTavern 生态兼容性。",
        "交互式人物卡。"
      ],
      "notes": [],
      "articles": [
        "helper"
      ],
      "state": "draft"
    },
    {
      "id": "5.6",
      "title": "小手机及交互式界面",
      "items": [
        "HTML、CSS、JavaScript 的基本定位。",
        "固定 UI 模板与动态数据。",
        "小手机、状态面板、交互式小游戏。",
        "模型负责生成什么？",
        "程序负责渲染什么？",
        "为什么不需要每轮重新生成整个界面？"
      ],
      "notes": [],
      "articles": [
        "ui"
      ],
      "state": "draft"
    },
    {
      "id": "6.1",
      "title": "Context Pressure 上下文压力",
      "items": [
        "为什么上下文持续增长？",
        "每一轮增加了哪些信息？",
        "固定信息与持续增长的信息。",
        "模型支持的容量与 Harness 可使用的容量。",
        "Required 与可裁剪内容。",
        "上下文压力可能如何影响生成？",
        "回复越来越短的可能原因。",
        "如何利用日志判断实际情况？"
      ],
      "notes": [],
      "articles": [
        "pressure"
      ],
      "state": "draft"
    },
    {
      "id": "6.2",
      "title": "Prompt Cache",
      "items": [
        "Cache 是什么？",
        "Cache Hit 与 Cache Miss。",
        "模型供应商的前缀缓存机制。",
        "Stable Prefix 如何帮助缓存复用？",
        "人物卡、预设、世界书变化对缓存的影响。",
        "DSH Tavern 的上下文组织与缓存。",
        "如何观察缓存命中率？",
        "缓存成本与上下文容量的区别。"
      ],
      "notes": [],
      "articles": [
        "cache"
      ],
      "state": "draft"
    },
    {
      "id": "6.3",
      "title": "Compact 上下文压缩",
      "items": [
        "什么是 Compact？",
        "为什么需要压缩？",
        "压缩前后上下文发生了什么变化？",
        "压缩与删除聊天记录的区别。",
        "压缩是否消耗 Token？",
        "压缩模型与提示词。",
        "手动压缩与自动压缩。",
        "DSH Tavern 的压缩触发条件。",
        "压缩后的资料恢复。",
        "压缩与长期记忆的关系。"
      ],
      "notes": [],
      "articles": [
        "compact"
      ],
      "state": "sample"
    },
    {
      "id": "6.4",
      "title": "压缩策略与频率",
      "items": [
        "Turn 与 Token 增长的关系。",
        "多少 Turn 压缩一次？",
        "为什么固定轮数无法适用于所有对局？",
        "每轮压缩的收益与开销。",
        "压缩过早及过晚的影响。",
        "压缩与 Cache 的相互作用。",
        "如何结合实际游玩记录制定策略？"
      ],
      "notes": [],
      "articles": [
        "frequency"
      ],
      "state": "draft"
    },
    {
      "id": "6.5",
      "title": "Token 计费与成本",
      "items": [
        "Input Token。",
        "Output Token。",
        "Cache Hit / Miss 计费。",
        "Tool Calling 的额外请求成本。",
        "前台正文生成费用。",
        "后台任务费用。",
        "Compact 费用。",
        "一轮游玩的实际总成本。"
      ],
      "notes": [],
      "articles": [
        "cost"
      ],
      "state": "draft"
    },
    {
      "id": "6.6",
      "title": "DSH Tavern 实际运行设置",
      "items": [
        "模型及服务商配置。",
        "前后台模型配置。",
        "上下文容量相关设置。",
        "自动压缩相关设置。",
        "世界书策略及预算。",
        "后台任务和功能开关。",
        "其他具有实际使用价值的运行参数。"
      ],
      "notes": [],
      "articles": [
        "settings"
      ],
      "state": "draft"
    },
    {
      "id": "6.7",
      "title": "综合优化实践",
      "items": [
        "如何选择前后台模型？",
        "如何平衡剧情质量与费用？",
        "如何减少不必要的上下文？",
        "如何优化人物卡及预设？",
        "如何合理利用世界书与 Skill？",
        "如何利用 Prompt Cache？",
        "如何制定压缩策略？",
        "如何通过实际账单验证优化效果？"
      ],
      "notes": [],
      "articles": [
        "cost",
        "frequency",
        "settings"
      ],
      "state": "draft"
    },
    {
      "id": "7.1",
      "title": "插件基础",
      "items": [
        "Plugin 是什么？",
        "为什么软件需要插件？",
        "Plugin、Tool、Skill 的区别。",
        "内置功能与外部插件。",
        "插件如何参与软件运行？"
      ],
      "notes": [],
      "articles": [
        "plugin"
      ],
      "state": "draft"
    },
    {
      "id": "7.2",
      "title": "DSH Harness 插件",
      "items": [
        "DSH 插件的作用范围。",
        "安装、启用、停用与卸载。",
        "远程访问与认证。",
        "自定义工具及能力扩展。",
        "宿主环境及权限。"
      ],
      "notes": [],
      "articles": [
        "plugin",
        "registry"
      ],
      "state": "draft"
    },
    {
      "id": "7.3",
      "title": "DSH Tavern 专属插件",
      "items": [
        "酒馆专属插件的定位。",
        "插件如何与剧情交互？",
        "插件如何向模型提供信息？",
        "插件如何扩展 UI？",
        "插件如何参与后台任务？",
        "插件与 Context Assembly。"
      ],
      "notes": [],
      "articles": [
        "plugin"
      ],
      "state": "draft"
    },
    {
      "id": "7.4",
      "title": "SillyTavern 生态兼容",
      "items": [
        "SillyTavern Extension。",
        "酒馆助手脚本。",
        "人物卡内嵌扩展。",
        "可以直接兼容的资源。",
        "需要适配的功能。",
        "兼容人物卡与兼容插件的区别。"
      ],
      "notes": [],
      "articles": [
        "compat"
      ],
      "state": "draft"
    },
    {
      "id": "7.5",
      "title": "插件实战",
      "items": [
        "如何寻找插件？",
        "如何安装及配置？",
        "如何判断适用版本？",
        "插件权限及数据安全。",
        "插件冲突与故障排查。",
        "插件的 Token 与性能开销。"
      ],
      "notes": [],
      "articles": [
        "plugin",
        "compat"
      ],
      "state": "draft"
    },
    {
      "id": "7.6",
      "title": "Plugin Registry 插件目录",
      "items": [
        "远程访问与认证。",
        "场景插画。",
        "语音及音频。",
        "界面扩展与美化。",
        "文风与写作辅助。",
        "剧情规划及判定。",
        "数据处理与工具扩展。"
      ],
      "notes": [
        "| 项目               | 用途     |",
        "| ---------------- | ------ |",
        "| dsh-pocket       | 手机远程访问 |",
        "| dsh-webui-auth   | 远程认证   |",
        "| dsh-tavern-image | 剧情配图   |"
      ],
      "articles": [
        "registry"
      ],
      "state": "draft"
    },
    {
      "id": "7.7",
      "title": "插件开发（扩展阅读）",
      "items": [
        "Plugin Lifecycle。",
        "Plugin API。",
        "Event 与 Hook。",
        "自定义 Tool。",
        "Prompt 扩展。",
        "UI 扩展。",
        "数据访问。",
        "插件测试与发布。"
      ],
      "notes": [],
      "articles": [
        "registry",
        "plugin"
      ],
      "state": "draft"
    }
  ],
  "counts": {
    "chapters": 68,
    "items": 388
  },
  "note": "保留原始大纲的所有编号、列表及原始 Markdown。映射表示已有参考内容，不等于每一知识点已覆盖。"
};
