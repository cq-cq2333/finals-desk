// 将资料放在 dist/materials/ 下，再按阅读顺序填写对应课程的 lessons。
// 每节格式为 { title: "章节标题", file: "materials/课程代码/文件名.html" }。
// 同一份 HTML 引用的图片和样式请保留原有的相对目录。
const lecture13 = "LT-13 Jennifer & Haywood Cheung Lecture Theatre (LT13)";
const courses = [
  { code: "IS5113", name: "AI 伦理与法规", english: "AI Ethics and Regulations", day: 10, time: "18:30–20:30", room: "LT-13", venue: lecture13, building: "Yeung Kin Man Acad Building", seat: "0031", art: "ethics", lessons: [
  {
    "title": "第二节　AI伦理基础课程核心内容",
    "file": "materials/IS5113/lesson-2.html"
  },
  {
    "title": "第三节　AI伦理 · 公平原则",
    "file": "materials/IS5113/lesson-3.html"
  },
  {
    "title": "第四节　AI透明度演进与挑战",
    "file": "materials/IS5113/lesson-4.html"
  },
  {
    "title": "第五节　AI问责制",
    "file": "materials/IS5113/lesson-5.html"
  },
  {
    "title": "第六节　AI伦理隐私专题",
    "file": "materials/IS5113/lesson-6.html"
  },
  {
    "title": "第七节　AI隐私安全合规与伦理",
    "file": "materials/IS5113/lesson-7.html"
  },
  {
    "title": "第八节　隐私、监控社会与 AI 安全",
    "file": "materials/IS5113/lesson-8.html"
  },
  {
    "title": "第九节　AI伦理与治理",
    "file": "materials/IS5113/lesson-9.html"
  },
  {
    "title": "第十节　生成式AI伦理",
    "file": "materials/IS5113/lesson-10.html"
  },
  {
    "title": "第十一节　负责任AI",
    "file": "materials/IS5113/lesson-11.html"
  }
] },
  { code: "AC6761", name: "人工智能会计", english: "Artificial Intelligence Actg", day: 12, time: "09:30–12:30", room: "LT-13", venue: lecture13, building: "Yeung Kin Man Acad Building", seat: "0015", art: "accounting", lessons: [
  {
    "title": "第一节　人工智能会计",
    "file": "materials/AC6761/lesson-1.html"
  },
  {
    "title": "第二节　会计交易分析与记账处理",
    "file": "materials/AC6761/lesson-2.html"
  },
  {
    "title": "第三节　从 T 账户到耐克为什么外包",
    "file": "materials/AC6761/lesson-3.html"
  },
  {
    "title": "第四节　T 字账与借贷规则",
    "file": "materials/AC6761/lesson-4.html"
  },
  {
    "title": "第五节　REA 概念建模",
    "file": "materials/AC6761/lesson-5.html"
  },
  {
    "title": "第六节　扩展 REA 模型与 Access 查询",
    "file": "materials/AC6761/lesson-6.html"
  },
  {
    "title": "第九节　会计与 AI",
    "file": "materials/AC6761/lesson-9.html"
  },
  {
    "title": "第十节　财务分析模型与 AI 提示词设计",
    "file": "materials/AC6761/lesson-10.html"
  },
  {
    "title": "第十二节　AI 会计与资本市场",
    "file": "materials/AC6761/lesson-12.html"
  }
] },
  { code: "IS5413", name: "数据库管理系统", english: "Database Management Systems", day: 14, time: "18:30–20:30", room: "LT-13", venue: lecture13, building: "Yeung Kin Man Acad Building", seat: "0021", art: "database", lessons: [
  {
    "title": "Week 1　数据库环境与开发过程",
    "file": "materials/IS5413/week1.html"
  },
  {
    "title": "Week 2　数据库 ER 建模",
    "file": "materials/IS5413/week2.html"
  },
  {
    "title": "Week 3　数据库 ER 建模",
    "file": "materials/IS5413/week3.html"
  },
  {
    "title": "Week 4　ER 建模",
    "file": "materials/IS5413/week4.html"
  },
  {
    "title": "Week 5　物理数据库设计",
    "file": "materials/IS5413/week5.html"
  },
  {
    "title": "Week 6　SQL 入门",
    "file": "materials/IS5413/week6.html"
  },
  {
    "title": "Week 7　SQL 与数据库实现",
    "file": "materials/IS5413/week7.html"
  },
  {
    "title": "Week 8　SQL 聚合函数与多表连接",
    "file": "materials/IS5413/week8.html"
  },
  {
    "title": "Week 10　数据库应用开发",
    "file": "materials/IS5413/week10.html"
  },
  {
    "title": "Week 11　期末复习",
    "file": "materials/IS5413/week11.html"
  }
] },
  { code: "MS5215", name: "AI 商业分析", english: "AI-Enhan BusAnal w/ Excel&Pytho", day: 16, time: "18:30–21:30", room: "4307", venue: "4307 Teaching Studio (Computer Lab)", building: "Li Dak Sum Yip Yio Chin A Bldg", seat: "0050", art: "analysis", lessons: [
  {
    "title": "Week 1　导论课",
    "file": "materials/MS5215/week1.html"
  },
  {
    "title": "Week 2　描述性分析",
    "file": "materials/MS5215/week2.html"
  },
  {
    "title": "Week 3　Excel 公式纠错与结构化引用",
    "file": "materials/MS5215/week3.html"
  },
  {
    "title": "Week 4　逻辑函数与查找函数",
    "file": "materials/MS5215/week4.html"
  },
  {
    "title": "Week 7　Python 控制流与 NumPy 数组",
    "file": "materials/MS5215/week7.html"
  },
  {
    "title": "Week 8　NumPy 数组运算与可视化",
    "file": "materials/MS5215/week8.html"
  },
  {
    "title": "Week 9　Pandas Series 两种引用系统",
    "file": "materials/MS5215/week9.html"
  },
  {
    "title": "Week 10　Python 缺失数据与函数",
    "file": "materials/MS5215/week10.html"
  },
  {
    "title": "Week 11　Python 函数与语言模型",
    "file": "materials/MS5215/week11.html"
  }
] },
  { code: "EF5560", name: "金融科技与人工智能", english: "Fintech and AI in Finance", day: 17, time: "18:30–20:30", room: "LT-5", venue: "LT-5 Mr and Mrs Lau Tat Cheung Lecture Theatre (LT5)", building: "", seat: "0179", art: "finance", lessons: [
  {
    "title": "Week 1　AI in Finance · 第 1 讲",
    "file": "materials/EF5560/week1.html"
  },
  {
    "title": "Week 2　收益可预测性与样本外设计",
    "file": "materials/EF5560/week2.html"
  },
  {
    "title": "Week 3　股票收益预测",
    "file": "materials/EF5560/week3.html"
  },
  {
    "title": "Week 4　机器学习与市场预测",
    "file": "materials/EF5560/week4.html"
  },
  {
    "title": "Week 5　Alpha 与 Beta",
    "file": "materials/EF5560/week5.html"
  },
  {
    "title": "Week 6　区块链贸易金融与去中心化困境",
    "file": "materials/EF5560/week6.html"
  },
  {
    "title": "Week 7　加密货币下行与企业",
    "file": "materials/EF5560/week7.html"
  },
  {
    "title": "Week 8　DeFi、NFT 与资产代币化",
    "file": "materials/EF5560/week8.html"
  },
  {
    "title": "Week 9　DeFi 借贷与稳定币",
    "file": "materials/EF5560/week9.html"
  },
  {
    "title": "Week 10　CBDC、稳定币与支付系统",
    "file": "materials/EF5560/week10.html"
  },
  {
    "title": "Week 11　金融科技期末复习",
    "file": "materials/EF5560/week11.html"
  },
  {
    "title": "Week 12　借贷、智能投顾与安全",
    "file": "materials/EF5560/week12.html"
  }
] }
];
