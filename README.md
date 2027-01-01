# AI 时代指南 · AI-Era-Guide

在智能变革的混乱中构建秩序，包括理解外部世界的秩序，也包括内心的秩序。

从数学研究出发，讨论可复制的智能如何改变工作、教育、分配和个人选择。这里保存当前判断，也给反例与修订留位置。

[网站](https://lmkljh.github.io/AI-Era-Guide/) · [前言](docs/preface.md) · [按问题选读](docs/paths.md) · [问题库](docs/questions/index.md) · [文章存档](articles/README.md) · [贡献方式](docs/participate.md)

## 阅读目录

1.3 中「人机协作与任务组织」「工作流与自动化生产」待稿。

### 底层原理 · AI 科学

- [1.1 AI 的数学原理与智能本质](docs/01-ai/intelligence.md)
- [1.2 AI 发展的动力、瓶颈与影响](docs/01-ai/development.md)
- [1.2 世界模型、具身智能与机器人](docs/01-ai/embodied.md)
- [1.2 AI 能力边界与未来预测](docs/01-ai/forecast.md)
- [2.6 AI 意识、安全与目标对齐](docs/01-ai/alignment.md)

### 落地实践 · AI 应用

- [1.3 AI 工具与能力评估](docs/tools/agents.md)
- [1.3 人机协作与任务组织](docs/tools/collaboration.md)
- [1.3 结果验证与质量控制](docs/tools/verification.md)
- [1.3 工作流与自动化生产](docs/tools/workflow.md)
- [1.3 AI 驱动的学习与科学研究](docs/tools/math-science.md)
- [1.3 AI 驱动的行业实践](docs/tools/industries.md)
- [3.3 长尾需求与一人公司](docs/tools/personal-ip.md)

### 社会推演 · 时代变革

- [2.1 公众号原创 · AI冲击旧秩序，新秩序在哪里？人类社会必须跨越的四道关卡](docs/02-society/four-stages-2026-12-27.md)
- [2.1 社会变革动力理论 · 24 个开放问题](docs/02-society/reform-dynamics/index.md)
  - [专题 12 · 改革如何为下一次积蓄力量](docs/02-society/reform-dynamics/12-reform-feedback.md)
  - [专题 24 · 从工时过渡到生产能力平民化](docs/02-society/reform-dynamics/24-production.md)
- [2.1 人性、需求与资源稀缺性](docs/02-society/value.md)
- [2.1 人类文明的底层结构与演化规律](docs/02-society/civilization.md)
- [2.2 智能工业化与生产力革命](docs/02-society/production.md)
- [2.2 生产关系与社会组织重构](docs/02-society/organization.md)
  - [专题 · 先行理论与智能经济闭环（完整互动图解）](https://lmkljh.github.io/AI-Era-Guide/guide-texts/ai-native-economy.html)
  - [专题 · AI时代社会变革：主要矛盾的动态演化](docs/02-society/social-contradictions.md)
- [2.3 劳动、职业与人才体系变革](docs/02-society/jobs.md)
- [2.3 教育、科研与学术体系变革](docs/02-society/education.md)
- [2.4 经济循环与财富分配](docs/02-society/distribution.md)
  - [工时过渡理论 · 以工时过渡代替裁员过渡](https://lmkljh.github.io/AI-Era-Guide/guide-texts/worktime.html)
- [2.6 政治制度、权力与社会治理](docs/02-society/governance.md)
- [2.5 竞争演化与人类的被迫进化](docs/02-society/competition.md)
- [2.5 社会叙事与价值体系重构](docs/02-society/stories.md)
- [2.5 人类的意义危机与主体性](docs/02-society/meaning.md)
- [2.7 未来社会形态与文明演化](docs/02-society/futures.md)

### 个体应对 · 生存指南

- [序篇 思想解放与认知重建](docs/03-action/principles.md)
- [3.4 人性、自我认识与人生目标](docs/03-action/self.md)
- [3.1 个人战略与竞争位置](docs/03-action/strategy.md)
- [3.2 学习、能力建设与个人进化](docs/03-action/learning.md)
- [3.2 职业选择与事业发展](docs/03-action/career.md)
- [3.3 财富积累与资源配置](docs/03-action/wealth.md)
- [3.3 表达、影响力与组织能力](docs/03-action/leadership.md)
- [3.4 人际关系与情感需求](docs/03-action/relationships.md)
- [3.4 精神力量与内心秩序](docs/03-action/resilience.md)
- [3.1 AGI 极端风险与个人生存预案](docs/03-action/risk.md)
- [3.1 行动规划与实践反馈](docs/03-action/planning.md)

## 资料与维护

- [《A Logic Named Joe》：智能基础设施的早期思想实验](docs/04-research/logic-named-joe.md)

[五库导览](docs/library/index.md) · [思想阅读](docs/library/reading.md) · [文章](docs/library/essays.md) · [原始资料](docs/04-research/index.md) · [研究日志](docs/library/log.md)

使用 Node.js 20 或以上版本，在根目录执行 `npm install` 和 `npm run docs:dev`。构建执行 `npm run docs:build`，预览执行 `npm run docs:preview`。部署工作流另行编译组织案例的 PDF 并配置讨论区。

新增章节时同时维护分篇页、总目录、侧栏和问题链接。问题编号一经引用，长期保留。公开文章通过 scripts/stage-articles.mjs 中的明确清单同步；未获授权的原始材料不要提交到公开仓库。
