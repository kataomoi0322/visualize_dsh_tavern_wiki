# 用户提供的请求 · 脱敏结构分析

仅公开必要的统计与通用工具名；不提交原始文件、正文、System Prompt、模型推理文字、参数值或 Session ID。

由用户提供的一次已组装请求 JSON 提取；仅统计结构，不含正文、私有提示词、思考文本或会话标识。maxTokens 是该 JSON 的字段值，不能据此确认实际输入、计费或上下文上限。字符统计仅限 type=text 的 text 值，排除 reasoning、工具参数、定义及其他元数据；不是 Token 数。该对局含插件，不能当作原生默认流程。

- 45 messages: system 1, user 19, assistant 13, tool 12.
- 19 user messages include 4 player-origin and 15 application-origin messages, based on source.kind.
- 7 tool definitions; 12 tool-call content blocks and 12 tool result messages.
- Four worldbook snapshots, two foreground-frame messages, two writing-rule updates, two variable-change messages, one player identity and four other application-origin messages.
- The presence of worldbook snapshots proves that these data were supplied in this captured request; it does not prove the retrieval algorithm, cache hits or successful obedience.
- This is one plugin-enabled session, not a representative measurement of default DSH Tavern.

Four worldbookEntrySnapshots maps contain 11, 5, 3 and 4 keys. worldbookSnapshot contains schemaVersion, text, entries, rendered; entrySnapshots values contain text, hash, rendered. These are observed runtime fields, not imported card schema or direct counts of native auto-injected entries. No values, IDs or private text are included.
