window.LESSONS = {
  "1.2": {
    "outcome": "能够画出一轮模型请求的组成，解释历史为什么会增长，并区分字符、Token、窗口、存档和费用。",
    "question": "为什么只输入一句「你好」，模型却可能收到几十万字符？",
    "quick": [
      {
        "title": "从空白开始",
        "body": "想象一个没有附加人物设定、历史或工具的应用。你发送「图书馆的地下室在哪里？」。模型可以依据训练知识组织文字，却没有艾琳或银月图书馆的专属资料。这里的空白指应用层；实际服务商可能仍有默认指令。"
      },
      {
        "title": "加入一种信息，观察变化",
        "body": "先告诉模型艾琳是管理员，再给地下室的资料，最后加入上一轮对话。每种信息解决不同的问题：身份、虚构事实、对话连续性。试验中保持问题不变，只切换提供的材料。"
      },
      {
        "title": "为什么越聊越长",
        "body": "应用通常保存对话，每轮可能将有效历史与本轮输入一起发送。即使玩家只打十个字，整个模型输入也可能很长。Context Window 是模型一次推理可用的容量；它不等于聊天记录总长度。"
      },
      {
        "title": "Token 到底是什么",
        "body": "模型通过 tokenizer 将内容切成可处理的单位。一个 Token 可能对应字、词的一部分、标点或代码片段；不能用统一的字数比例。输入 Token 与生成 Token 分别统计。"
      },
      {
        "title": "把它用在酒馆里",
        "body": "长卡、世界书、历史、预设、工具定义和结果都可能占输入。缓存可以降低某些重复输入的计算或价格，却不使这些内容从窗口消失；当有效历史太长，就需要筛选、检索或 Compact。"
      }
    ],
    "deep": [
      {
        "title": "1. 请求与模型的边界",
        "body": "聊天应用把资源、运行时状态和历史组织为模型请求。常见聊天 API 有 messages 和 tools；本案例的原始 JSON 是 DSH 侧组装结构，不能保证与供应商最终 HTTP payload 字节一致。模型通常不会因为对局增加而改变权重。每次推理依据本次有效输入生成后续 Token。"
      },
      {
        "title": "2. 三种不同的长度",
        "body": "字符数是字符串长度，Token 数是 tokenizer 处理后的数量，文件字节数包含编码、字段、转义及元数据。实际账单应取供应商 usage；应用自己的估算主要用于预算和触发。即使两个请求有相同字符数，语言、标记与工具 schema 不同也可能有不同 Token 数。"
      },
      {
        "title": "3. 计算有效窗口占用",
        "body": "教学假设窗口 W=128,000，固定背景 F=20,000，近期历史 H=80,000，动态资料 D=8,000，工具定义 T=2,000，则示意输入 I=F+H+D+T=110,000。若模型共享输入与输出预算，最多剩 18,000；实际生成还受独立输出上限、保留预算和供应商协议影响。不能把剩余量直接当保证输出。"
      },
      {
        "title": "4. 一次 Turn 与一次请求",
        "body": "如果模型先发出 Tool Call，程序返回 Tool Result 后再请求模型，一个玩家 Turn 可以有多个输入、多个输出及多份 usage。历史还可能包含应用插入的 user role 消息。role 描述协议角色；source.kind 可以帮助区分玩家与应用的来源。"
      },
      {
        "title": "5. 真实请求对照",
        "body": "本局捕获的 DSH 请求有 45 条消息：1 system、19 user、13 assistant、12 tool。只有 4 条 user 消息来自玩家，其余 15 条来自应用。text 内容共 135,950 个 Unicode code point；这不是 135,950 Tokens，且不含 reasoning、工具参数和定义。maxTokens=256000 是捕获对象中的字段，不能推定为真实输入容量。"
      },
      {
        "title": "6. 存档、Context 与检索",
        "body": "完整存档保存故事；当前 Context 可能包含完整最近历史、摘要、固定信息及选取的工具结果。早期存档仍可供检索，但模型未读取时无法保证知道所有细节。删除存档与从当前请求移除旧历史是不同操作。"
      },
      {
        "title": "7. 用证据排查",
        "body": "如果输出变短，查看输出 Token 与 finish_reason、模型输出限制、上下文估算、生成任务和网络异常。不要只看字数。对于 DeepSeek 的 Chat Completions usage，prompt_tokens 与 hit/miss 字段有对应关系；不要再把总输入与子项相加。"
      }
    ],
    "test": {
      "question": "日志显示 19 条 user 消息，能否断定玩家发送了 19 次？",
      "options": [
        "可以，role=user 就是玩家",
        "不能，还要检查消息来源",
        "只能看字符数"
      ],
      "answer": 1,
      "explanation": "该真实请求只有 4 条 source.kind=user，其余 15 条是应用提供的上下文。"
    },
    "next": [
      "1.3",
      "1.4",
      "3.7.6",
      "6.1",
      "6.3"
    ],
    "sources": [
      {
        "title": "DeepSeek Chat Completions usage",
        "url": "https://api-docs.deepseek.com/zh-cn/api/create-chat-completion/"
      },
      {
        "title": "DSH 模型请求日志",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/model-request-log.js"
      }
    ],
    "lab": "context",
    "limits": "示例回复及窗口数字均为教学假设。真实请求只证明捕获对象的结构，未提供供应商 usage、最终 payload 或实际账单。"
  },
  "2.2.1": {
    "outcome": "能够判断什么资料适合常驻，什么资料适合按需提供，并为自己的卡设计世界书条目。",
    "question": "为什么不把整个世界观都写进人物卡？",
    "quick": [
      {
        "title": "问题来自规模",
        "body": "艾琳的身份每轮都可能重要，但赤龙帝国的税法只有旅行到那里才相关。若每轮提供所有国家、历史和地点，既占窗口又增加无关信息。"
      },
      {
        "title": "像查资料一样提供背景",
        "body": "世界书将独立知识组织为条目。玩家到地下室时需要禁书和钥匙的信息；谈论帝国时才需要帝国背景。关键事实是否每轮需要可见，决定采用常驻还是按需方式。"
      },
      {
        "title": "写出可以独立阅读的条目",
        "body": "条目正文应写清对象及事实。不要只写「她有钥匙」，而应写「银月图书馆管理员艾琳持有地下室钥匙」。模型取得单条资料时仍能理解。"
      }
    ],
    "deep": [
      {
        "title": "1. 从人物设定拆出世界知识",
        "body": "人物卡负责角色身份、性格、初始故事和资源。世界书更适合分散的地点、组织、规则、物品、历史。二者都可以包含规则，职责划分是可维护性建议而非硬格式限制。"
      },
      {
        "title": "2. 常驻与条件的决策",
        "body": "必须保持可见的核心法则可以放常驻；只在特定场景出现的细节适合触发或主动读取。常驻越多，固定输入越大。动态模板、状态更新与规则执行还需要考虑真实程序行为。"
      },
      {
        "title": "3. 真实案例中的规则",
        "body": "真实请求的常驻世界书含货币规则：Z 是抽象计价单位，不是实体货币。这个例子说明跨场景的经济规则可以持续提供。某座城的具体住宿资料则可以拆成单独条目。这里只保留一个非敏感规则，不发布原卡全文。"
      },
      {
        "title": "4. 写作与排错",
        "body": "先按事实边界拆分，避免一个条目包含大量不相关内容；给同一概念使用稳定命名及合理同义词。通过实际请求确认相关条目是否出现；出现并不等于模型一定遵循。"
      }
    ],
    "test": {
      "question": "某个国家的港口税法只有在玩家到港时使用，应该优先考虑？",
      "options": [
        "把全文永久复制到人物描述",
        "设计独立条目，按需提供",
        "删除全部设定"
      ],
      "answer": 1,
      "explanation": "低频细节适合独立条目；跨场景的硬性规则另行安排。"
    },
    "next": [
      "2.2.2",
      "2.2.3",
      "2.2.4"
    ],
    "sources": [
      {
        "title": "DSH 世界书设计",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/worldbook-search.md"
      }
    ],
    "lab": "world",
    "limits": "例子为改写教学。原始游戏请求含插件，不代表所有世界书的默认行为。"
  },
  "2.2.2": {
    "outcome": "能够阅读一个世界书条目的字段，区分触发范围、插入位置、排序、预算和递归。",
    "question": "为什么关键词命中了，正文里却找不到那个世界设定？",
    "quick": [
      {
        "title": "触发条件不是全部",
        "body": "一个条目要先启用，再满足常驻或关键词条件，然后可能受到预算、优先级、冷却及策略影响。命中只是部分条件。"
      },
      {
        "title": "Scan Depth 与 Injection Depth",
        "body": "Scan Depth 决定往回查几条消息来寻找关键词。Injection Depth 决定选中的资料放到上下文哪里。调大前者不等于让内容出现在更靠前或更靠后的位置。"
      },
      {
        "title": "预算与递归",
        "body": "预算限制能加入多少资料。递归则允许已激活条目的正文触发其他条目。两者一起使用时，要检查连锁激活是否消耗了预算。"
      }
    ],
    "deep": [
      {
        "title": "1. 字段与结构",
        "body": "以 Character Card V2 风格的教学 JSON 为例：keys、secondary_keys、content、enabled、constant、selective、insertion_order、position。ST 独立世界书或 DSH 内部标准化对象的字段名不同；不要将这段示例直接当作 DSH 文件格式。"
      },
      {
        "title": "2. 主关键词与辅助关键词",
        "body": "主关键词确定初步匹配。辅助关键词结合 selective 条件缩小范围，例如必须同时提到地下室与钥匙。不同模式可能支持 ANY/ALL 等条件；查真实导入结果。"
      },
      {
        "title": "3. 开关、常驻、优先级",
        "body": "enabled 决定条目能否参与；constant 代表无需一般关键词命中。排序和位置是不同概念：选中顺序影响预算，插入位置影响最终上下文的位置。"
      },
      {
        "title": "4. 扫描和注入的区别",
        "body": "历史里第二条消息包含「地下室」，Scan Depth=1 时可能看不到它；Scan Depth=2 时可能命中。若命中，再按照实际策略确定插入位置。DSH 原生静态资料走自己的组装路径，不保证保留 ST 的所有深度语义。"
      },
      {
        "title": "5. 预算、冷却与递归",
        "body": "预算不足时可跳过大条目；冷却是针对近期激活的控制；递归从其他条目正文寻找触发词。三者并非同一个设置。DSH 的原生策略冷却及上限参见 2.2.4。"
      },
      {
        "title": "6. 最小复现",
        "body": "创建 A（关键词地下室）与 B（关键词钥匙）。A 正文包含钥匙。只输入地下室，分别关闭与开启递归，再调整预算。记录实际注入结果，而非仅看条目列表。"
      },
      {
        "title": "7. 真实捕获数据中的快照结构",
        "body": "实际 DSH 侧 JSON 的 source.worldbookSnapshot 有 schemaVersion、text、entries、rendered；其 entries 元素包含 ref 和 text；worldbookEntrySnapshots 以条目引用为键，值含 text、hash、rendered。四次快照的 entrySnapshots 键数分别为 11、5、3、4。它们属于运行时快照结构，不是可直接导入的世界书格式，也不能被直接视作原生 BM25 全文注入条数。匿名观察说明资源文件、运行时快照与最终消息需要分别理解。"
      }
    ],
    "test": {
      "question": "条目位于较早历史的关键词没有被找到，优先核对？",
      "options": [
        "Injection Depth",
        "Scan Depth",
        "界面颜色"
      ],
      "answer": 1,
      "explanation": "Scan Depth 是扫描历史范围；Insertion/Injection Depth 是插入位置。"
    },
    "next": [
      "2.2.3",
      "2.2.4",
      "2.2.5"
    ],
    "sources": [
      {
        "title": "SillyTavern World Info 文档",
        "url": "https://docs.sillytavern.app/usage/core-concepts/worldinfo/"
      },
      {
        "title": "DSH 激活与预算源码",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/worldbook-activation.js"
      }
    ],
    "lab": "world",
    "limits": "教学 JSON 仅代表常见字段概念，非 DSH 导出样本。不同格式及模式需核对导入后的实际结构。",
    "code": "{\n  \"name\": \"示例世界书\",\n  \"entries\": [\n    {\n      \"keys\": [\n        \"地下室\"\n      ],\n      \"secondary_keys\": [\n        \"钥匙\"\n      ],\n      \"content\": \"银月图书馆管理员艾琳持有地下室钥匙。\",\n      \"enabled\": true,\n      \"constant\": false,\n      \"selective\": true,\n      \"insertion_order\": 10,\n      \"position\": \"before_char\"\n    }\n  ]\n}"
  },
  "2.2.3": {
    "outcome": "理解 SillyTavern 的关键词、常驻、预算、位置和递归基础机制，为理解 DSH 差异建立参照。",
    "question": "传统酒馆怎样决定哪些世界书信息出现在 Prompt？",
    "quick": [
      {
        "title": "蓝灯与绿灯",
        "body": "常驻条目通常以蓝色标记，条件激活条目通常以绿色标记。不同界面版本可能变化；认清实际状态比记颜色更重要。"
      },
      {
        "title": "从扫描到插入",
        "body": "程序检查扫描文本与关键词，根据条件及预算筛选，再按照位置配置放入请求。递归开启时，条目可以相互触发。"
      },
      {
        "title": "看一个连锁例子",
        "body": "输入「地下室」触发地点条目；地点正文提到「钥匙」，递归可能进一步触发钥匙条目。关闭递归或预算不足就可能改变结果。"
      }
    ],
    "deep": [
      {
        "title": "1. 扫描来源",
        "body": "ST 文档说明 Scan Depth 可按条目覆盖；普通深度从最近的聊天消息向前计算，深度为零时常规历史扫描不执行，但其他来源仍可能触发。向量检索是另一种激活路径，不等于关键词扫描。"
      },
      {
        "title": "2. 条件与排序",
        "body": "关键词、辅助条件、启用状态、概率及其他控制可能共同决定资格。预算用于限制世界书内容；常驻和直接激活等优先规则见官方文档。条目优先级与插入位置不应混淆。"
      },
      {
        "title": "3. 插入位置",
        "body": "常见位置包括人物定义前后、示例消息前后、作者注释附近和指定聊天深度。不同模型及 API 的行为并不由位置单独决定；没有通用强弱排名。"
      },
      {
        "title": "4. 递归与限制",
        "body": "开启递归后，已激活条目可能令其他条目成为候选。单条目可以控制被递归触发或阻止继续触发；预算和递归次数仍限制链条。最小激活数与某些递归控制互斥，实际以 ST 设置为准。"
      },
      {
        "title": "5. 与 DSH 的比较准备",
        "body": "先用传统流程理解扫描、激活、筛选、插入四个问题，再进入 DSH 的相关性排序、Skill 派生和冷却。不能将原版 UI 的字段直接推断为 DSH 原生路径的行为。"
      }
    ],
    "test": {
      "question": "递归开启后，条目 A 的正文提到条目 B 的关键词，B 是否必然注入？",
      "options": [
        "必然",
        "不必然，还受条件和预算限制",
        "从不可能"
      ],
      "answer": 1,
      "explanation": "递归提供另一种激活机会，并不跳过其他限制。"
    },
    "next": [
      "2.2.4",
      "2.2.5"
    ],
    "sources": [
      {
        "title": "SillyTavern 官方 World Info",
        "url": "https://docs.sillytavern.app/usage/core-concepts/worldinfo/"
      }
    ],
    "lab": "world",
    "limits": "ST 依据公开文档，未在其客户端运行对照；颜色和细节以安装版本为准。"
  },
  "2.2.4": {
    "outcome": "能够推演 DSH 原生静态世界书的关键词激活、BM25 排序、预算筛选、冷却与按需读取，并找出候选未注入的原因。",
    "question": "同一轮命中了十条世界书，为什么 DSH 不会把十条全文全塞进去？",
    "quick": [
      {
        "title": "问题一：命中太多",
        "body": "「艾琳走向地下室」可能命中地点、人物、钥匙、图书馆历史等多条资料。全部发送会浪费空间，还可能让不重要的细节占据注意力。"
      },
      {
        "title": "问题二：选择更相关的条目",
        "body": "DSH 原生自动策略先激活候选，再根据词语相关性排序。BM25 用于比较候选，不是生成文本的 AI，也不是理解所有同义语的语义模型。"
      },
      {
        "title": "问题三：预算、冷却与主动读取",
        "body": "排序后按预算及条数选入全文。最近已经自动提供过、且版本未改变的条目可进入冷却。剩余符合条件的资料仍可能通过标题提示、Skill 或其他读取方式取得。"
      },
      {
        "title": "你应该检查什么",
        "body": "先问：有候选吗？再问：排序、预算、冷却是否让它未选中？最后问：Agent 有没有实际读取？只有实际请求能确定本轮模型看到什么。"
      }
    ],
    "deep": [
      {
        "title": "1. 数据从哪里来",
        "body": "原始世界书是编辑来源。原生静态非常驻条目可派生按需资料；常驻静态、动态 EJS/MVU 和其他非普通静态内容有不同处理路径。不能把所有条目套入同一个 BM25 过程。"
      },
      {
        "title": "2. 固定源码调用链",
        "body": "worldbook-auto-injection.js 的 rankBuiltIn 调用 activateWorldBook（ignoreBudget=true），形成候选；对多个命中条目，用扫描消息和 scanText 形成 query；用标题、主/辅助关键词及原文建立文档索引，计算相关分数，再降序排序。分数相同保留原有激活优先级。只有一个候选时源码不必执行排序计算。"
      },
      {
        "title": "3. BM25 是怎样算的",
        "body": "词频 TF 衡量词在条目出现几次；DF 衡量有多少文档包含词；IDF=ln(1+(N−DF+0.5)/(DF+0.5)) 让少见词通常拥有更大区分度。条目长度归一化 norm=1−b+b×dl/avgdl。每词贡献 IDF×TF×(k1+1)/(TF+k1×norm)，再求和。固定源码 k1=1.5、b=0.75。英文数字按词，中文拆单字和相邻双字；这些检索词与模型 Token 计量无关。"
      },
      {
        "title": "4. 示例推算",
        "body": "若索引 4 个条目，词「钥匙」仅出现在 1 个，IDF≈1.204；词「图书馆」出现在 3 个，IDF≈0.357。假设文档长度等于平均长度、TF=1，贡献恰为 IDF；若 TF=3，贡献乘 7.5/4.5≈1.667，而非简单乘三。常见词与重复词无法无限抬高排名。下方实验按相同公式计算示例 corpus，预算与触发条件则简化。"
      },
      {
        "title": "5. 排序不是最后一步",
        "body": "源码设 MAX_ENTRIES=5。对已排序候选逐条计算带标题包装的估算成本并加 2；超过剩余预算则跳过，后面的短条目仍可能被选中。默认世界书预算在版本事实中记录；预算估算不是供应商 usage。"
      },
      {
        "title": "6. 冷却生命周期",
        "body": "源码从近期已完成、非 placeholder、非 greeting 的 assistant 剧情轮提取至多十个不同 turn。旧 receipt 在 epoch 一致、旧轮仍属于该集合、版本一致时继续生效。改变资料或有效历史的变化可能使旧 receipt 不再有效。不能直接把冷却解释成每十条消息或绝对十次 API 请求。"
      },
      {
        "title": "7. 标题提示与主动读取",
        "body": "自动选中的条目才提供该路径的全文。未选中且不在 recentlyReadRefs 中的候选可形成标题提示，提示本身不等于正文。项目文档说明原生静态非常驻资料可以派生 Skill，Agent 按需读取；当前模式和插件也可能提供其他工具。"
      },
      {
        "title": "8. 插件策略与实况",
        "body": "源码允许 strategy.select 接收历史、扫描文本、条目及 coolingDown 状态，返回条目引用；返回 null 时使用内置策略。你的真实请求包含四个 worldbook-snapshot、两条 foreground-frame，以及 query_lorebook 调用四次。这证明捕获的插件启用对局同时存在自动提供与主动工具读取痕迹，不能单凭这些数量断言 BM25 在该局每次运行。"
      },
      {
        "title": "9. 动态资料与修改",
        "body": "动态 EJS、变量及常驻规则走各自路径。修改世界书后应对照生效的资源快照、版本 digest 以及实际请求；原始资料已经修改不等于每条旧历史消息都重写。"
      },
      {
        "title": "10. 排错流程",
        "body": "在无插件测试卡中，创建两个相同主词、不同正文的条目，令其中一个超预算。连续多轮记录候选、全文、提示与工具读取。然后单独测试修改内容、压缩和插件策略。不要用真实长篇对局做第一次最小验证。"
      }
    ],
    "test": {
      "question": "排名第一条太长，超过剩余预算；源码可能怎样处理下一条？",
      "options": [
        "整轮立即终止",
        "跳过大条目，继续尝试后面的候选",
        "一定完整插入第一条"
      ],
      "answer": 1,
      "explanation": "固定源码在超预算时 continue，只有已选数量达到上限等条件才停止循环。"
    },
    "next": [
      "2.2.5",
      "2.2.6",
      "3.5",
      "3.7.6",
      "6.2"
    ],
    "sources": [
      {
        "title": "自动注入实际源码",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/worldbook-auto-injection.js"
      },
      {
        "title": "BM25 实现",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/bm25.js"
      },
      {
        "title": "世界书检索设计",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/worldbook-search.md"
      }
    ],
    "lab": "bm25",
    "limits": "内置路径已源码核查；实验复用 BM25 数学公式，但仅简化主关键词激活、预算估算与冷却。未运行 DSH、插件或供应商模型。"
  },
  "2.2.5": {
    "outcome": "能够解释为什么同一世界书在 ST 与 DSH 中表现不同，并制定迁移测试。",
    "question": "导入成功，是否代表世界书会以原来的方式工作？",
    "quick": [
      {
        "title": "兼容分多个环节",
        "body": "文件导入成功、字段被保存、触发成功、实际插入、脚本执行和结果符合预期，是不同的检查点。"
      },
      {
        "title": "比较机制再修改",
        "body": "ST 的传统世界书围绕扫描条件、优先级与插入位置。DSH 的原生静态路径还做相关性排序、预算、冷却及按需检索。其他模式与插件可能改变行为。"
      },
      {
        "title": "实际迁移办法",
        "body": "用同一张小卡分别运行两个客户端，记录相同输入下的真实请求。先测试常驻和关键词，再测试递归、EJS、MVU 与复杂卡。"
      }
    ],
    "deep": [
      {
        "title": "1. 同样的输入可能产生不同输出",
        "body": "固定 DSH 原生源码先激活再排序与限制数量；ST 官方文档描述自己的激活、预算与插入机制。两者都可具备递归或其他检索能力，因此差异必须限定策略和版本。"
      },
      {
        "title": "2. 缓存的设计目的",
        "body": "稳定背景可帮助供应商复用请求前缀；在历史中增量添加变化内容可能减少前部改变。但缓存仍依赖供应商和最终请求；不能保证特定命中率。"
      },
      {
        "title": "3. 动态资料与兼容性",
        "body": "复杂卡可能要求特殊宏、模板运行时机、消息角色或 UI API。逐项核对而非把兼容性当作一个总百分比。"
      },
      {
        "title": "4. 迁移测试矩阵",
        "body": "记录卡文件、版本、模式、同一玩家输入、实际提供的条目、位置、工具结果及后续变量。先用纯静态条目作基线，再一次打开一种复杂能力；比较变化并保留原卡。"
      }
    ],
    "test": {
      "question": "同一 PNG 卡能在 DSH 导入并开局，但 EJS 状态栏异常，可以宣称完全兼容吗？",
      "options": [
        "可以",
        "不可以，应独立测试动态模板及 UI",
        "只要模型相同就可以"
      ],
      "answer": 1,
      "explanation": "导入与运行是不同层面，复杂功能需要独立核查。"
    },
    "next": [
      "2.2.6",
      "5.3",
      "5.4",
      "7.4"
    ],
    "sources": [
      {
        "title": "ST World Info",
        "url": "https://docs.sillytavern.app/usage/core-concepts/worldinfo/"
      },
      {
        "title": "DSH 世界书设计",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/worldbook-search.md"
      },
      {
        "title": "DSH 自动注入源码",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/worldbook-auto-injection.js"
      }
    ],
    "lab": null,
    "limits": "比较基于文档及固定源码；尚无 ST 与 DSH 实际并行测试。"
  },
  "2.2.6": {
    "outcome": "能够区分固定源码已经证实的事实与仍需要运行验证的内容。",
    "question": "如何知道一个教程描述的是当前版本，还是历史实现？",
    "quick": [
      {
        "title": "版本先于数字",
        "body": "世界书的具体参数可能改变。理解激活、排名、预算与检索的机制可以长期保留，具体参数以研究 commit 为准。"
      },
      {
        "title": "看证据级别",
        "body": "源码说明程序的逻辑；文档说明设计或功能；实际请求说明某次运行提供了什么；对照实验才能支持实际效果判断。"
      }
    ],
    "deep": [
      {
        "title": "1. 已核查",
        "body": "自动注入源码明确上限 5、近期完成轮集合最多 10、版本和 epoch 判断、预算跳过与标题提示。BM25 源码明确分词及 k1/b 值。"
      },
      {
        "title": "2. 版本集中维护",
        "body": "具体默认扫描与估算预算、自动注入参数等由统一版本事实表维护，其他页面链接此处。"
      },
      {
        "title": "3. 尚待验证",
        "body": "不同策略模式的全路径、递归与 EJS/MVU 的具体卡兼容性、压缩后冷却恢复、原始世界书编辑后如何同步至现有对局，以及当前插件状态仍需真实环境实验。"
      },
      {
        "title": "4. 复查触发条件",
        "body": "当 upstream 变更激活、自动排名、动态模板、Skill 派生或请求 Adapter 时，重新核对该专题。无须因普通按钮位置变化重写原理。"
      }
    ],
    "test": {
      "question": "源代码表明自动注入上限为五条，能否保证任意插件、任意模式都只收到五条世界书？",
      "options": [
        "能",
        "不能，这只是核查路径的上限",
        "无需看路径"
      ],
      "answer": 1,
      "explanation": "常驻、主动读取和其他策略可能使用不同通道。"
    },
    "next": [
      "3.7.5",
      "3.7.6",
      "6.2"
    ],
    "sources": [
      {
        "title": "版本固定自动注入",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/worldbook-auto-injection.js"
      },
      {
        "title": "世界书设置",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/worldbook-activation.js"
      }
    ],
    "lab": null,
    "limits": "本项目尚未运行真实 Tavern；版本事实与文章原理分开。"
  },
  "6.3": {
    "outcome": "能够解释 Compact 前后保留的内容、丢失的细节与额外费用，判断何时应当考虑压缩。",
    "question": "如果每轮把旧剧情压缩一次，会不会一直保持便宜又记得清楚？",
    "quick": [
      {
        "title": "先理解为什么需要压缩",
        "body": "随着历史增长，模型需要处理更多信息；固定窗口无法无限装下所有对话。即使缓存便宜，仍然有容量限制。"
      },
      {
        "title": "压缩的是有效历史",
        "body": "将较早剧情浓缩成摘要，保留部分近期原文。举例：原文三段描述艾琳在桌下找到钥匙、与玩家约定归还；摘要可保留约定和钥匙位置，但失去详细措辞。"
      },
      {
        "title": "为什么还可以查原文",
        "body": "完整游戏存档可以独立保存。需要细节时，Agent 可以主动检索历史，但是否成功取决于查询和读取。压缩并不是无损记忆。"
      },
      {
        "title": "压缩本身也要花费",
        "body": "摘要通常需要额外生成请求。后续输入可能变短，但前缀改变可能降低缓存命中，且旧细节可能需要额外检索。频繁压缩需要比较实际账单。"
      }
    ],
    "deep": [
      {
        "title": "1. 模型窗口与触发策略",
        "body": "固定 auto-compaction.js 定义 manual、rounds、percent 三种模式。默认手动；rounds 与 percent 有各自默认配置值，但手动不因它们自动触发。轮数策略基于相对于 baseline 的新已完成轮键；比例策略需要有效 pressure，达到阈值后才具备触发条件，并防止无进展循环。具体值见事实表。"
      },
      {
        "title": "2. 为什么保留近期原文",
        "body": "story-compaction.js 的 RETAINED_STORY_ROUNDS 默认 10，保留预算为模型窗口的 25%。retentionPlan 从最新轮向前估算，当累计预算无法容纳下一轮时停止。因此十轮是目标上限，非承诺。若已由原生 engine 保留部分轮，处理还需避免重复。"
      },
      {
        "title": "3. 分卷摘要的意义",
        "body": "旧卷通常保留，新的待压缩历史形成新增摘要；旧卷占用超过窗口预算（源码常量 15%）时，计划合并最旧的一批摘要，使余下较新卷落入约半预算，再用单独调用生成前情总览。不是每轮把全部摘要重新总结。具体合并输入和完成后大小仍取决于实际生成。"
      },
      {
        "title": "4. 前后台和安全边界",
        "body": "自动压缩使用锁、历史 revision 与失败状态等检查。绑定的前后台可共同进入协调压缩；独立任务不必同时压缩。固定源码有失败侧重试、无新进展抑制及压缩后仍高压的提醒。原始剧情仍需独立保存。"
      },
      {
        "title": "5. 压缩 Prompt 与事实损失",
        "body": "story-compaction Prompt 指导总结人物、剧情、关系、世界事实、物品、伏笔和未完成目标等。模型摘要会选择信息，遗漏某个道具细节或原话并不罕见。用同一段原文和摘要检查哪些事实能够恢复，不能把摘要当作逐字备份。"
      },
      {
        "title": "6. 成本推演",
        "body": "令 C 为本次压缩及可能的合并请求费用，S 为每轮后续输入/缓存/输出净节省，R 为平均额外检索费用。若假设 S−R 恒定为正，至少 ceil(C/(S−R)) 轮才抵消压缩。真实每轮成本变化时应逐轮累计。下方实验使用假设价格，真实供应商 usage 必须另取。"
      },
      {
        "title": "7. 为什么每轮压缩可能更贵",
        "body": "若上一轮有 80k 重复输入且大部分低价缓存，压缩后只有 30k 输入但很多未命中，单轮不一定便宜。还必须支付本次摘要调用。另一方面，如果窗口压力已经很高或再游玩很久，压缩可能对继续生成必要或有经济价值。"
      },
      {
        "title": "8. 实际决策方法",
        "body": "记录相同模型及会话的输入、输出、hit/miss、前后台请求和压缩费用。以可比剧情长度做 A/B；比较总费用、剧情连续性、检索次数及剩余窗口。若上下文主要由固定卡和常驻世界书占据，压缩历史也可能效果有限。"
      },
      {
        "title": "9. 真实日志不能直接证明省钱",
        "body": "用户提供的一个组装请求包含 45 messages 和 7 tools，但没有 usage 或压缩前后配对数据。可以用它说明消息组成，不能用其字符数估算精确账单或宣称压缩节省比例。"
      }
    ],
    "test": {
      "question": "一轮压缩后输入少了一半，就一定更便宜吗？",
      "options": [
        "一定",
        "不一定，要比较缓存命中、摘要和后续检索成本",
        "只需要比较字数"
      ],
      "answer": 1,
      "explanation": "输入长度与价格并不等价，还需要考虑额外调用与缓存。"
    },
    "next": [
      "6.4",
      "6.5",
      "6.7",
      "4.5",
      "6.2"
    ],
    "sources": [
      {
        "title": "自动压缩策略",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/auto-compaction.js"
      },
      {
        "title": "保留原文和分卷摘要源码",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/story-compaction.js"
      },
      {
        "title": "压缩文档",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/docs/auto-compaction.md"
      },
      {
        "title": "压缩 Prompt",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/prompts/story-compaction.md"
      },
      {
        "title": "DeepSeek 缓存文档",
        "url": "https://api-docs.deepseek.com/zh-cn/guides/kv_cache/"
      }
    ],
    "lab": "compact",
    "limits": "已核查固定源码逻辑，尚未完成实际 Tavern 压缩或账单对照。交互中的示例使用假设长度和价格。"
  },
  "3.7.6": {
    "outcome": "能够从真实请求区分协议角色、真实来源、内部动态消息及 Tool Call，并知道哪些事实需要额外证据。",
    "question": "为什么玩家只发送四次消息，模型的 Context 却出现十九条 user 消息？",
    "quick": [
      {
        "title": "先看角色分布",
        "body": "真实日志中有 45 条消息，19 条标记 user。只有 4 条 source.kind=user，其余 15 条由 Tavern 插入。它们包含世界书快照、写作规则变化、玩家身份、变量及其他应用材料。"
      },
      {
        "title": "再看工具",
        "body": "请求提供了 7 个工具定义，历史中出现 12 个工具调用及 12 条工具结果。工具定义数量与实际调用次数是两种统计。"
      },
      {
        "title": "只看需要的证据",
        "body": "打开下面的匿名结构，切换角色筛选。你可以从消息形态理解应用如何参与请求，不需要查看私人剧情或 System Prompt。"
      }
    ],
    "deep": [
      {
        "title": "1. 这个文件是什么",
        "body": "用户提供的是 DSH 侧 request-context JSON。顶层有 provider、model、maxTokens、reasoningEffort、messages、tools、sessionId。为了发布示例，仅保留必要匿名统计与通用工具名称。原始文件和推理文字不公开。"
      },
      {
        "title": "2. 来源与 Role",
        "body": "source.kind 为 user 的四条是真实玩家输入，source.kind 为 plugin:dsh-tavern 的十五条应用生成消息也使用 user role。System 消息的 source.sections 包含多个来源标签，例如 system-append、constant-worldbook、character-card、variable-directory、worldbook-skills 与插件规则。不能把 source.section 当成独立 API role。"
      },
      {
        "title": "3. 具体动态内容",
        "body": "四条 worldbook-snapshot、两条 foreground-frame、两条 writing-rules、两条 variable-changes、一条 player-identity 与四条其他应用消息构成 15 条。Frame 内部对象经过 Adapter 可输出不同形式；这个实际请求说明应用输出不是每轮固定一条。"
      },
      {
        "title": "4. 工具循环与状态",
        "body": "历史中 query_lorebook 四次、writer_brief 四次、mvu_changes 两次、tavern_recall_history 一次、tavern_read_variables 一次。七个定义不等于七次调用，也不能将这十二个调用直接认定为十二次额外 HTTP 请求；同一 assistant 消息可以同时提出多个调用。"
      },
      {
        "title": "5. 如何检查缺失与冲突",
        "body": "在测试卡给每个字段唯一无害标记；导出日志，查找标记在 messages 的 role、content、source 中的位置。若配置有值而请求没有，检查绑定、快照与转换；若内容存在，进一步研究冲突与实际遵循。"
      },
      {
        "title": "6. 不可由本文件推导的结论",
        "body": "maxTokens 字段不能证明窗口容量；text 字符数不等于 Token。没有 usage、缓存 hit/miss、价格或前后请求对照，不能给出真实费用或压缩效果。单个带插件的请求也不能证明所有模式的默认顺序。"
      },
      {
        "title": "7. 为什么快照里有 11 个条目仍不证明上限失效",
        "body": "在这次请求中，四个 worldbookEntrySnapshots 对象分别有 11、5、3、4 个键。快照记录的条目与原生自动路径当轮选中的全文不是同一种统计；而且此局启用了插件。必须追踪 snapshot 来源、实际文本及策略，才可以判断上限适用于什么。此处仅公开键数量和字段名称。"
      }
    ],
    "test": {
      "question": "一条 assistant 消息中包含两个 Tool Call，能够断定恰好有两次额外模型请求吗？",
      "options": [
        "可以",
        "不可以；需查看完整请求链",
        "只看 tool 数量即可"
      ],
      "answer": 1,
      "explanation": "调用与请求不是一对一，一个 assistant 可以提出多个工具调用。"
    },
    "next": [
      "3.7.1",
      "3.7.2",
      "3.7.3",
      "3.4",
      "6.5"
    ],
    "sources": [
      {
        "title": "DSH 模型请求日志",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/model-request-log.js"
      },
      {
        "title": "Foreground Frame Adapter",
        "url": "https://github.com/flizzywine/dsh-tavern/blob/ef7c46c111f4c075aa654100e035d4e23642b909/tavern-plugin/lib/domain/foreground-frame-session-adapter.js"
      },
      {
        "title": "脱敏结构分析",
        "url": "https://github.com/kataomoi0322/visualize_dsh_tavern_wiki/blob/main/research/REQUEST_CASE.md"
      }
    ],
    "lab": "trace",
    "limits": "仅基于用户提供的一次插件启用请求。无供应商 usage 或完整请求生命周期；角色、消息数量及工具名称已从 JSON 直接统计。"
  }
};
