import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  markdown: { math: true },
  title: 'AI时代指南',
  description: '从智能生产到社会秩序，再回到每个人今天的选择。',
  base: '/AI-Era-Guide/',
  lastUpdated: true,
  themeConfig: {
    siteTitle: 'AI时代指南',
    nav: [
  {
    "text": "目录",
    "link": "/contents"
  },
  {
    "text": "原稿",
    "link": "/paths"
  },
  {
    "text": "四部分",
    "items": [
      {
        "text": "底层原理 · AI 科学",
        "link": "/01-ai/"
      },
      {
        "text": "落地实践 · AI 应用",
        "link": "/tools/"
      },
      {
        "text": "社会推演 · 时代变革",
        "link": "/02-society/"
      },
      {
        "text": "个体应对 · 生存指南",
        "link": "/03-action/"
      }
    ]
  },
  {
    "text": "资料库",
    "items": [
      {
        "text": "资料库导览",
        "link": "/library/"
      },
      {
        "text": "问题库",
        "link": "/questions/"
      },
      {
        "text": "思想阅读库",
        "link": "/library/reading"
      },
      {
        "text": "文章库",
        "link": "/library/essays"
      },
      {
        "text": "案例与原始资料库",
        "link": "/04-research/"
      },
      {
        "text": "预测与研究日志",
        "link": "/library/log"
      }
    ]
  },
  {
    "text": "参与",
    "link": "/participate"
  }
],
    sidebar: [
  {
    "text": "从这里开始",
    "items": [
      {
        "text": "前言",
        "link": "/preface"
      },
      {
        "text": "全书目录",
        "link": "/contents"
      },
      {
        "text": "原稿索引",
        "link": "/paths"
      }
    ]
  },
  {
    "text": "01　认识 AI",
    "collapsed": true,
    "items": [
      {
        "text": "分篇导读",
        "link": "/01-ai/"
      },
      {"text": "1.1 AI 的数学原理与智能本质", "link": "/01-ai/intelligence"},
      {"text": "1.2 AI 发展的动力、瓶颈与影响", "link": "/01-ai/development"},
      {"text": "1.3 世界模型、具身智能与机器人", "link": "/01-ai/embodied"},
      {"text": "1.4 AI 能力边界与未来预测", "link": "/01-ai/forecast"},
      {"text": "1.5 AI 意识、安全与目标对齐", "link": "/01-ai/alignment"}
    ]
  },
  {
    "text": "02　使用 AI",
    "collapsed": true,
    "items": [
      {
        "text": "分篇导读",
        "link": "/tools/"
      },
      {
        "text": "2.1 AI 工具与能力评估",
        "link": "/tools/agents"
      },
      {
        "text": "2.2 人机协作与任务组织 · 待稿",
        "link": "/tools/collaboration"
      },
      {
        "text": "2.3 结果验证与质量控制",
        "link": "/tools/verification"
      },
      {
        "text": "2.4 工作流与自动化生产 · 待稿",
        "link": "/tools/workflow"
      },
      {
        "text": "2.5 AI 驱动的学习与科学研究",
        "link": "/tools/math-science"
      },
      {
        "text": "2.6 AI 驱动的行业实践",
        "link": "/tools/industries"
      },
      {
        "text": "2.7 长尾需求与一人公司",
        "link": "/tools/personal-ip"
      }
    ]
  },
  {
    "text": "03　社会变革",
    "collapsed": true,
    "items": [
      {
        "text": "分篇导读",
        "link": "/02-society/"
      },
      {
        "text": "3.1 人性、需求与资源稀缺性",
        "link": "/02-society/value"
      },
      {
        "text": "3.2 人类文明的底层结构与演化规律",
        "link": "/02-society/civilization"
      },
      {
        "text": "3.3 智能工业化与生产力革命",
        "link": "/02-society/production"
      },
      {
        "text": "3.4 生产关系与社会组织重构",
        "link": "/02-society/organization"
      },
      {
        "text": "专题 · 先行理论与智能经济闭环（完整互动图解）",
        "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/ai-native-economy.html"
      },
      {
        "text": "专题 · AI时代社会变革：主要矛盾的动态演化",
        "link": "/02-society/social-contradictions"
      },
      {
        "text": "3.5 劳动、职业与人才体系变革",
        "link": "/02-society/jobs"
      },
      {
        "text": "3.6 教育、科研与学术体系变革",
        "link": "/02-society/education"
      },
      {
        "text": "3.7 经济循环与财富分配",
        "link": "/02-society/distribution"
      },
      {
        "text": "专题 · 刘庆峰之问：如果十个人就能养活一百个人",
        "link": "/02-society/liu-qingfeng"
      },
      {
        "text": "专题 · 工时过渡理论",
        "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/worktime.html"
      },
      {
        "text": "3.8 政治制度、权力与社会治理",
        "link": "/02-society/governance"
      },
      {
        "text": "专题 · AI 的不可能三角？",
        "link": "/02-society/ai-trilemma"
      },
      {
        "text": "3.9 竞争演化与人类的被迫进化",
        "link": "/02-society/competition"
      },
      {
        "text": "3.10 社会叙事与价值体系重构",
        "link": "/02-society/stories"
      },
      {
        "text": "3.11 人类的意义危机与主体性",
        "link": "/02-society/meaning"
      },
      {
        "text": "3.12 未来社会形态与文明演化",
        "link": "/02-society/futures"
      }
    ]
  },
  {
    "text": "04　个体应对",
    "collapsed": true,
    "items": [
      {
        "text": "分篇导读",
        "link": "/03-action/"
      },
      {
        "text": "4.1 思想解放与认知重建",
        "link": "/03-action/principles"
      },
      {
        "text": "4.2 人性、自我认识与人生目标",
        "link": "/03-action/self"
      },
      {
        "text": "4.3 个人战略与竞争位置",
        "link": "/03-action/strategy"
      },
      {
        "text": "4.4 学习、能力建设与个人进化",
        "link": "/03-action/learning"
      },
      {
        "text": "4.5 职业选择与事业发展",
        "link": "/03-action/career"
      },
      {
        "text": "4.6 财富积累与资源配置",
        "link": "/03-action/wealth"
      },
      {
        "text": "4.7 表达、影响力与组织能力",
        "link": "/03-action/leadership"
      },
      {
        "text": "4.8 人际关系与情感需求",
        "link": "/03-action/relationships"
      },
      {
        "text": "4.9 精神力量与内心秩序",
        "link": "/03-action/resilience"
      },
      {
        "text": "4.10 AGI 极端风险与个人生存预案",
        "link": "/03-action/risk"
      },
      {
        "text": "4.11 行动规划与实践反馈",
        "link": "/03-action/planning"
      }
    ]
  },
  {
    "text": "资料与讨论",
    "items": [
      {
        "text": "资料库导览",
        "link": "/library/"
      },
      {
        "text": "问题库",
        "link": "/questions/"
      },
      {
        "text": "思想阅读库",
        "link": "/library/reading"
      },
      {
        "text": "文章库",
        "link": "/library/essays"
      },
      {
        "text": "案例与原始资料库",
        "link": "/04-research/"
      },
      {
        "text": "预测与研究日志",
        "link": "/library/log"
      },
      {
        "text": "参与讨论",
        "link": "/participate"
      }
    ]
  }
],
    search: { provider: 'local', options: { translations: { button: { buttonText: '搜索', buttonAriaLabel: '搜索全站' } } } },
    outline: { label: '本页目录', level: [2,3] },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '修订时间' },
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '外观',
    footer: { message: '一个由个人发起的开放研究项目 · 欢迎提供反例与实践记录', copyright: 'AI时代指南' }
  }
})
