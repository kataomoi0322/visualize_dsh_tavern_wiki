window.REQUEST_EXAMPLE = {
  "label": "匿名真实请求结构",
  "provider": "DeepSeek",
  "model": "deepseek-flash",
  "maxTokensField": 256000,
  "roles": {
    "system": 1,
    "user": 19,
    "assistant": 13,
    "tool": 12
  },
  "messageCount": 45,
  "toolDefinitions": 7,
  "toolCalls": 12,
  "playerInputs": 4,
  "appUserMessages": 15,
  "forms": {
    "worldbookSnapshot": 4,
    "foregroundFrame": 2,
    "writingRules": 2,
    "playerIdentity": 1,
    "variableChanges": 2,
    "otherAppMessages": 4
  },
  "textCodePoints": {
    "system": 40451,
    "user": 87957,
    "assistant": 3670,
    "tool": 3872
  },
  "calls": [
    [
      "query_lorebook",
      4
    ],
    [
      "writer_brief",
      4
    ],
    [
      "mvu_changes",
      2
    ],
    [
      "tavern_recall_history",
      1
    ],
    [
      "tavern_read_variables",
      1
    ]
  ],
  "sequence": [
    [
      "system",
      1
    ],
    [
      "assistant",
      1
    ],
    [
      "user",
      4
    ],
    [
      "assistant",
      1
    ],
    [
      "tool",
      2
    ],
    [
      "user",
      1
    ],
    [
      "assistant",
      1
    ],
    [
      "tool",
      1
    ],
    [
      "assistant",
      1
    ],
    [
      "tool",
      1
    ],
    [
      "assistant",
      1
    ],
    [
      "tool",
      1
    ],
    [
      "assistant",
      1
    ],
    [
      "tool",
      1
    ],
    [
      "assistant",
      1
    ],
    [
      "user",
      4
    ],
    [
      "assistant",
      1
    ],
    [
      "tool",
      1
    ],
    [
      "user",
      1
    ],
    [
      "assistant",
      1
    ],
    [
      "user",
      3
    ],
    [
      "assistant",
      1
    ],
    [
      "tool",
      1
    ],
    [
      "user",
      1
    ],
    [
      "assistant",
      1
    ],
    [
      "tool",
      2
    ],
    [
      "assistant",
      1
    ],
    [
      "user",
      4
    ],
    [
      "assistant",
      1
    ],
    [
      "tool",
      2
    ],
    [
      "user",
      1
    ]
  ],
  "safeExample": "原始世界规则中的一个非敏感例子：Z 是抽象计价单位，不代表实体货币。教学改写：若角色购买物品，模型需要知道单位含义，而实际余额与交易结果仍需读取状态或按游戏规则结算。",
  "limitations": "由用户提供的一次已组装请求 JSON 提取；仅统计结构，不含正文、私有提示词、思考文本或会话标识。maxTokens 是该 JSON 的字段值，不能据此确认实际输入、计费或上下文上限。字符统计仅限 type=text 的 text 值，排除 reasoning、工具参数、定义及其他元数据；不是 Token 数。该对局含插件，不能当作原生默认流程。",
  "snapshotEntries": [
    11,
    5,
    3,
    4
  ]
};
