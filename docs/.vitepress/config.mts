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
    "text": "解放思想",
    "link": "/prologue"
  },
  {
    "text": "认识 AI",
    "link": "/01-ai/"
  },
  {
    "text": "社会变革",
    "link": "/02-society/"
  },
  {
    "text": "行动指南",
    "link": "/03-action/"
  },
  {
    "text": "附录",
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
      },
      {
        "text": "原稿索引",
        "link": "/paths"
      },
      {
        "text": "阅读案例",
        "link": "/library/winning-stories"
      }
    ]
  }
],
    sidebar: [
  {
    "text": "阅读入口",
    "items": [
      {
        "text": "全书目录",
        "link": "/contents"
      },
      {
        "text": "前言",
        "link": "/preface"
      }
    ]
  },
  {
    "text": "序篇　解放思想",
    "collapsed": true,
    "items": [
      {
        "text": "篇章导读",
        "link": "/prologue"
      },
      {
        "text": "思想解放与认知重建",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/prologue#mind"
          },
          {
            "text": "思想解放与认知重建",
            "link": "/03-action/principles"
          },
          {
            "text": "认知误区原稿",
            "link": "/guide-texts/cognitive-biases.txt"
          },
          {
            "text": "AI 到底有没有创造性？",
            "link": "/01-ai/reasoning"
          },
          {
            "text": "思想纲领与实践笔记",
            "link": "/04-research/principles-notes"
          },
          {
            "text": "思想阅读库",
            "link": "/library/reading"
          },
          {
            "text": "思想纲领 V1.1",
            "link": "/04-research/#principles"
          }
        ]
      }
    ]
  },
  {
    "text": "第一篇　认识 AI",
    "collapsed": true,
    "items": [
      {
        "text": "篇章导读",
        "link": "/01-ai/"
      },
      {
        "text": "1.1 AI 的本质与基本原理",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/01-ai/#basics"
          },
          {
            "text": "AI 的数学原理与智能本质",
            "link": "/01-ai/intelligence"
          },
          {
            "text": "数字智能的结构优势 · PDF",
            "link": "/guide-texts/digital-intelligence.pdf"
          }
        ]
      },
      {
        "text": "1.2 AI 的发展趋势与能力边界",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/01-ai/#limits"
          },
          {
            "text": "AI 发展的动力、瓶颈与影响",
            "link": "/01-ai/development"
          },
          {
            "text": "世界模型、具身智能与机器人",
            "link": "/01-ai/embodied"
          },
          {
            "text": "AI 能力边界与未来预测",
            "link": "/01-ai/forecast"
          },
          {
            "text": "AI 能力地图",
            "link": "https://lmkljh.github.io/AI-Era-Guide/ai-capability-map.html"
          }
        ]
      },
      {
        "text": "1.3 AI 的使用与实践",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/01-ai/#practice"
          },
          {
            "text": "实践导读与原始材料",
            "link": "/tools/"
          },
          {
            "text": "AI 工具与能力评估",
            "link": "/tools/agents"
          },
          {
            "text": "人机协作与任务组织 · 待稿",
            "link": "/tools/collaboration"
          },
          {
            "text": "结果验证与质量控制",
            "link": "/tools/verification"
          },
          {
            "text": "工作流与自动化生产 · 待稿",
            "link": "/tools/workflow"
          },
          {
            "text": "AI 驱动的学习与科学研究",
            "link": "/tools/math-science"
          },
          {
            "text": "AI 驱动的行业实践",
            "link": "/tools/industries"
          },
          {
            "text": "可拓展监督 · 原始资料",
            "link": "/04-research/#supervision"
          }
        ]
      }
    ]
  },
  {
    "text": "第二篇　社会变革",
    "collapsed": true,
    "items": [
      {
        "text": "篇章导读",
        "link": "/02-society/"
      },
      {
        "text": "2.1 总论 · 主要矛盾的动态演化",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/02-society/#overview"
          },
          {
            "text": "四阶段理论",
            "collapsed": false,
            "items": [
              {
                "text": "AI冲击旧秩序：四道关卡 · 公众号原文",
                "link": "/02-society/four-stages-2026-12-27"
              },
              {
                "text": "四阶段演化图与社会群体的立场变化",
                "link": "/02-society/social-contradictions"
              }
            ]
          },
          {
            "text": "社会变革动力理论",
            "collapsed": false,
            "items": [
              {
                "text": "24 个开放问题",
                "link": "/02-society/reform-dynamics/"
              },
              {
                "text": "12 · 改革如何为下一次积蓄力量",
                "link": "/02-society/reform-dynamics/12-reform-feedback"
              },
              {
                "text": "24 · 从工时过渡到生产能力平民化",
                "link": "/02-society/reform-dynamics/24-production"
              },
              {
                "text": "专题 24 · 论文与现实案例",
                "link": "/02-society/reform-dynamics/24-evidence"
              }
            ]
          },
          {
            "text": "人类文明的底层结构与演化规律",
            "link": "/02-society/civilization"
          },
          {
            "text": "人性、需求与资源稀缺性",
            "link": "/02-society/value"
          },
          {
            "text": "生产力提高后，竞争会消失吗？",
            "link": "/guide-texts/competition.txt"
          }
        ]
      },
      {
        "text": "2.2 生产力与生产体系的重构",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/02-society/#production"
          },
          {
            "text": "智能工业化与生产力革命",
            "link": "/02-society/production"
          },
          {
            "text": "生产关系与社会组织重构",
            "link": "/02-society/organization"
          },
          {
            "text": "先行理论与智能经济闭环 · 互动图解",
            "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/ai-native-economy.html"
          },
          {
            "text": "组织变革案例",
            "link": "/04-research/organization-case"
          }
        ]
      },
      {
        "text": "2.3 劳动、就业与工时分配",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/02-society/#labor"
          },
          {
            "text": "劳动、职业与人才体系变革",
            "link": "/02-society/jobs"
          },
          {
            "text": "工时过渡理论 · 互动模型",
            "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/worktime.html"
          },
          {
            "text": "教育、科研与学术体系变革",
            "link": "/02-society/education"
          },
          {
            "text": "教育与科研制度 · 原始笔记",
            "link": "/04-research/education-notes"
          },
          {
            "text": "工时案例",
            "link": "/04-research/jingpai-worktime-2026"
          }
        ]
      },
      {
        "text": "2.4 生产关系与经济分配制度",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/02-society/#distribution"
          },
          {
            "text": "经济循环与财富分配",
            "link": "/02-society/distribution"
          },
          {
            "text": "刘庆峰之问",
            "link": "/02-society/liu-qingfeng"
          },
          {
            "text": "中国经济闭环实验室 · 八种分配方案",
            "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/china-automation.html"
          },
          {
            "text": "经济循环与制度转型 · 原问题集",
            "link": "/04-research/distribution-questions"
          }
        ]
      },
      {
        "text": "2.5 人的解放与全面发展",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/02-society/#freedom"
          },
          {
            "text": "竞争演化与人类的被迫进化",
            "link": "/02-society/competition"
          },
          {
            "text": "社会叙事与价值体系重构",
            "link": "/02-society/stories"
          },
          {
            "text": "人类的意义危机与主体性",
            "link": "/02-society/meaning"
          },
          {
            "text": "竞争规律与人类的被迫进化",
            "link": "https://github.com/LMKLJH/AI-Era-Guide/blob/main/articles/library/competitive-pressure.md"
          }
        ]
      },
      {
        "text": "2.6 智能垄断、安全与人类控制权",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/02-society/#control"
          },
          {
            "text": "政治制度、权力与社会治理",
            "link": "/02-society/governance"
          },
          {
            "text": "AI 意识、安全与目标对齐",
            "link": "/01-ai/alignment"
          },
          {
            "text": "意识与风险",
            "link": "/01-ai/consciousness"
          },
          {
            "text": "AI 的不可能三角 · 交互实验",
            "link": "/02-society/ai-trilemma"
          },
          {
            "text": "AI 生存风险研究",
            "link": "/04-research/ai-existential-risks-2026"
          }
        ]
      },
      {
        "text": "2.7 未来社会的不同演化路径",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/02-society/#futures"
          },
          {
            "text": "未来社会形态与文明演化",
            "link": "/02-society/futures"
          },
          {
            "text": "制度演化与政治可行性",
            "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/institutions.html"
          },
          {
            "text": "未来社会图谱 · 完整图解",
            "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/future-society-v2.html"
          }
        ]
      }
    ]
  },
  {
    "text": "第三篇　行动指南",
    "collapsed": true,
    "items": [
      {
        "text": "篇章导读",
        "link": "/03-action/"
      },
      {
        "text": "3.1 个人战略与先行理论",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/03-action/#strategy"
          },
          {
            "text": "个人战略与竞争位置",
            "link": "/03-action/strategy"
          },
          {
            "text": "先行理论 · 完整图解",
            "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/pioneer.html"
          },
          {
            "text": "用《毛选》的思想论 AI 时代应有的态度与战略",
            "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/strategy.html"
          },
          {
            "text": "AGI 极端风险与个人生存预案",
            "link": "/03-action/risk"
          },
          {
            "text": "行动规划与实践反馈",
            "link": "/03-action/planning"
          },
          {
            "text": "AGI 极端风险 · 原始资料",
            "link": "/04-research/#agi"
          }
        ]
      },
      {
        "text": "3.2 学习、科研与职业选择",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/03-action/#study"
          },
          {
            "text": "学习、能力建设与个人进化",
            "link": "/03-action/learning"
          },
          {
            "text": "职业选择与事业发展",
            "link": "/03-action/career"
          },
          {
            "text": "数学与文明的讨论",
            "link": "/04-research/math-civilization-2026-11-23"
          },
          {
            "text": "教育与科研交互专题",
            "link": "https://lmkljh.github.io/AI-Era-Guide/research-education-futures/index.html"
          }
        ]
      },
      {
        "text": "3.3 现实实践与经济独立",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/03-action/#business"
          },
          {
            "text": "长尾需求与一人公司",
            "link": "/tools/personal-ip"
          },
          {
            "text": "长尾需求与超级个体 · 完整图解",
            "link": "https://lmkljh.github.io/AI-Era-Guide/guide-texts/long-tail.html"
          },
          {
            "text": "客户自己也能用 AI，为什么还要找我？",
            "link": "/tools/ai-business-notes"
          },
          {
            "text": "财富积累与资源配置",
            "link": "/03-action/wealth"
          },
          {
            "text": "表达、影响力与组织能力",
            "link": "/03-action/leadership"
          }
        ]
      },
      {
        "text": "3.4 人生、健康与内心秩序",
        "collapsed": true,
        "items": [
          {
            "text": "本节导读",
            "link": "/03-action/#life"
          },
          {
            "text": "人性、自我认识与人生目标",
            "link": "/03-action/self"
          },
          {
            "text": "人际关系与情感需求",
            "link": "/03-action/relationships"
          },
          {
            "text": "精神力量与内心秩序",
            "link": "/03-action/resilience"
          }
        ]
      }
    ]
  },
  {
    "text": "附录　资料与研究",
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
      },
      {
        "text": "原稿索引",
        "link": "/paths"
      },
      {
        "text": "阅读案例",
        "link": "/library/winning-stories"
      }
    ],
    "collapsed": true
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
