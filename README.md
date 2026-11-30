# Tavern Knowledge · DSH Tavern 从入门到精通

独立社区科普项目，与 DSH Tavern 官方项目无隶属关系。

从玩酒馆，到理解酒馆。按问题快速找到答案，或沿 Tier 1–7 学习；核心文章提供 Quick Version / Deep Dive、例子、验证方法、关联章节及源码来源。

## V0.6 当前交付
- 恢复 68 个编号章节、388 个原始列表知识点及原始表格；见 [正式教学大纲](CURRICULUM.md)（全部末级章节附核心问题、学习成果和关联章节）。
- 新版 9 个教学样板页面：Context Window、世界书 6 个子章节、Compact、真实请求分析。原有 45 个知识节点继续保留，供其他章节作为初稿参考，不声称全部完成。
- Quick 连续正文与嵌入式知识实验、Deep Dive 目录与自测、BM25 评分实验、压缩保留预算及费用计算、匿名真实请求浏览器；专注模式与减少动画设置、触屏适配。
- [匿名请求结构研究](research/REQUEST_CASE.md)，原始日志不公开。

## V0.5 初稿与基础功能
- 45 个知识节点，154 个深入小节；覆盖快速上手、排错、模型与上下文、核心资源、Agent 与 Harness、功能玩法、人物卡生态、性能费用和插件生态。
- 需求导航、可搜索知识树、FAQ、Glossary、固定版本证据、动态上下文/世界书/Tool Calling/MVU/压缩示意、假设费用与压缩回本计算器。
- 源码研究基准 [ef7c46c](https://github.com/flizzywine/dsh-tavern/commit/ef7c46c111f4c075aa654100e035d4e23642b909)。已阅读并核对部分代码与项目文档；尚未进行真实 Tavern 运行及付费模型实测。站点内容为第一版可审阅文章，不声称全面验证全部兼容性。

## 入口
- [正式教学大纲：Tier 1–7](CURRICULUM.md)
- [项目蓝图 V0.6 与 P01–P18](PROJECT.md)
- [研究证据与未完成验证](research/EVIDENCE.md)
- [术语规范](GLOSSARY.md)
- [网站入口](docs/index.html)
- [新版教学样板](docs/lessons.js) · [旧初稿与版本事实](docs/content.js) · [验收记录](review/ACCEPTANCE.md)

## 本地预览
无需 npm 或后端。下载/clone 后直接打开 docs/index.html，或执行：

```sh
python -m http.server 8000 --directory docs
```

访问 http://localhost:8000/ 。

静态检查：`node tests/smoke.mjs` 与 `node tests/v06.mjs`（需要 Node.js，仅验证数据关联与脚本语法，不替代浏览器测试）。

## GitHub Pages
网站已具备静态托管所需文件；在 Settings → Pages 选择 Deploy from a branch、main、/docs 并保存。当前未更改 Repository Pages 设置，未声称线上 URL 已上线。

## 维护
原始大纲来自 CURRICULUM.md，网站映射由 docs/outline.js 保存；新版教学样板来自 docs/lessons.js，旧初稿、术语及版本事实来自 docs/content.js。新的完整章节接管相应旧入口，避免重复维护两篇正式文章。功能迁移时只更新可用状态与研究事实，不搬迁职责分类。研究记录说明证据等级与实验状态。网站采用原生 HTML、CSS、JavaScript，无外部框架或运行依赖。

## 手机适配
手机宽度采用单栏正文和可展开的知识导航；搜索、Quick / Deep、交互控件及版本资料表按触屏阅读优化。桌面保留侧栏。尚需实际浏览器及 Android/iOS 真机检查。
