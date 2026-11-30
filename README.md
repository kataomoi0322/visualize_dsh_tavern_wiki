# DSH Tavern 从入门到精通

独立社区科普：从玩酒馆，到理解酒馆。

- [项目蓝图与 P01–P13](PROJECT.md)
- [技术核查与待验证清单](research/EVIDENCE.md)
- [站点源文件](docs/index.html) · [文章数据](docs/content.js)

初版包含 32 个知识节点，覆盖快速上手与 Tier 1–7，支持 Quick / Deep 切换、需求导航、知识树、搜索、相关章节和教学演示。正文为第一轮可审阅稿，尚非全部正式长文。源码核查固定在 `ef7c46c111f4c075aa654100e035d4e23642b909`；没有真实 Tavern 模型运行记录。

## Preview
在本地运行 `python -m http.server 8000 --directory docs`，打开 http://localhost:8000/。也可直接打开 docs/index.html。GitHub Pages 可在 Settings → Pages 选择 main /docs；本次尚未启用或验证线上部署。

## Maintain
只维护 docs/content.js 的文章内容与引用；research/EVIDENCE.md 记录验证边界。功能发生迁移时保留按职责归类的文章。无外部依赖，无后端。