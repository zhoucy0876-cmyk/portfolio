// 作品目录数据。页面会自动读取，不需要手工维护分类列表。
//
// 分类字段：
//   id      稳定标识，用于 works.html#data 这类链接
//   label   显示名称
//   note    一句话说明
//
// 作品字段：
//   year       年份（数字）
//   category   分类 id，必须对应 CATEGORIES 中的一项
//   slug       稳定标识，用于目录锚点
//   type       作品形态，比如 数据可视化 / 深度报道 / 摄影
//   title      标题
//   summary    两到三句话：做了什么、发现了什么
//   link       作品详情页或外部网址；没有就写 ''
//   label      链接文字，默认「查看作品」
//   facts      项目事实资料，数组，每项 { value, label }；不在精简预览中重复展示
//   tile       可选：作品卡自定义视觉，目前支持 { type: 'ranks', items: [...] }
//   tags       关键词数组
//   image      可选缩略图路径
//   imageAlt   缩略图替代文字
//   featured   可选；首页优先展示这一件

window.CATEGORIES = [
  { id: 'data', label: '数据分析', note: '统计、可视化与数据核对' },
  { id: 'interview', label: '访谈', note: '人物、口述与对话' },
  { id: 'research', label: '社会调查', note: '现场、问卷与观察' },
  { id: 'design', label: '设计', note: '海报、信息图与视觉设计' },
  { id: 'visual', label: '影像', note: '摄影与视频' },
  { id: 'writing', label: '文字', note: '评论、报道与随笔' },
];

window.WORKS = [
  {
    year: 2026,
    category: 'visual',
    slug: 'tiger',
    type: '历史知识动画 / 78 秒',
    title: '假如你是一枚虎符',
    summary: '当两半兵符终于相合，真正的难题才开始。用器物视角，重新讲述窃符救赵。',
    link: 'work-tiger.html',
    label: '观看历史短片',
    facts: [],
    tags: ['历史叙事', '动态设计', '原创配乐'],
    image: 'assets/tiger-cover.webp',
    imageAlt: '青铜绿色历史动画封面：一枚虎形兵符与假如你是一枚虎符标题',
    featured: true,
  },
  {
    year: 2026,
    category: 'visual',
    slug: 'door',
    type: '聊天悬疑 / 视频与互动',
    title: '门外的我',
    summary: '门外是熟悉的声音，屏幕上是熟悉的名字。63 秒原创悬疑，另附逐条阅读的聊天版本。',
    link: 'work-door.html',
    label: '进入深夜对话',
    facts: [],
    tags: ['原创虚构', '短片编剧', '交互叙事'],
    image: 'assets/door-cover.webp',
    imageAlt: '深夜聊天悬疑封面：02:17，阿远发来消息别开门',
    featured: true,
  },
  {
    year: 2026,
    category: 'data',
    slug: 'time-use',
    type: '互动数据新闻',
    title: '一天 24 小时，时间花在哪',
    summary: '谁在被平均？从国家统计局时间利用调查，看见有酬与无酬劳动中的时间差异。',
    link: 'work-time-use.html',
    label: '阅读数据故事',
    facts: [],
    tags: ['数据新闻', '统计口径', '交互叙事'],
    image: 'assets/time-use-cover.webp',
    imageAlt: '时间利用数据专题：24 小时的六个活动领域分配与时长图例',
    featured: true,
  },
  {
    year: 2026,
    category: 'writing',
    slug: 'headline-lab',
    type: '编辑实验 / 新闻素养',
    title: '同一事实，三种标题',
    summary: '三个官方统计事实，九个自主改写标题。做一次选择，再回到原文看表达如何改变理解。',
    link: 'work-headline-lab.html',
    label: '进入标题实验',
    facts: [],
    tags: ['标题编辑', '新闻素养', '事实核对'],
    image: 'assets/headline-lab-cover.webp',
    imageAlt: '标题编辑专题：以红色校对线标出参与者三个字，提醒保留统计人群限定',
    featured: true,
  },
  {
    year: 2026,
    category: 'design',
    slug: 'typhoon-guide',
    type: '公共信息设计',
    title: '台风来之前',
    summary: '把官方防御知识整理成面向厦门学生的行动清单，从提前准备到过境之后。',
    link: 'work-typhoon-guide.html',
    label: '打开行动指南',
    facts: [],
    tags: ['公共传播', '信息设计', '行动清单'],
    image: 'assets/typhoon-guide-cover.webp',
    imageAlt: '深蓝色台风指南封面，展示关好门窗与准备应急包的图示及三个行动阶段',
    featured: true,
  },
  {
    year: 2026,
    category: 'data',
    slug: 'xiamen',
    type: '数据可视化',
    title: '厦门：人口第三，城镇化率第一',
    summary:
      '从人口、城镇化率与人均 GDP，重新理解一座城市的位置。',
    link: 'work-xiamen.html',
    label: '进入数据故事',
    facts: [
      { value: '535 万', label: '2024 年末常住人口 · 全省第 3' },
      { value: '91.0%', label: '2024 年城镇化率 · 全省第 1' },
      { value: '160,888 元', label: '2024 年人均 GDP · 全省第 2' },
    ],
    tile: {
      type: 'ranks',
      items: [
        { label: '人口', value: '第 3' },
        { label: '城镇化率', value: '第 1' },
        { label: '人均 GDP', value: '第 2' },
      ],
    },
    tags: ['数据新闻', 'ECharts', '数据核对'],
    image: 'assets/xiamen-chart.png',
    imageAlt: '2025 年福建九市城镇化率对比图，厦门以 91.3% 居首',
    featured: true,
  },
  {
    year: 2026,
    category: 'design',
    slug: 'sleep-earlier',
    type: '海报 / 健康科普',
    title: '早睡一小时，今晚放下手机',
    summary:
      '一张面向大学生的健康科普海报，把「早睡」变成今晚可以做的事。',
    link: 'work-sleep-earlier.html',
    label: '查看海报',
    facts: [],
    tags: ['健康传播', '海报设计', '数据引用'],
    image: 'assets/sleep-earlier-poster-natural-thumb.webp',
    imageAlt: '早睡一小时健康科普海报，夜晚卧室中显示 23:00 的时钟和床边的手机',
    featured: false,
  },
];
