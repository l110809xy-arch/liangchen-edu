// 全站内容配置 — 数据源：《教学质量工程提升项目建设方案》（河南工业贸易职业学院）
// 河南省良辰文化集团有限公司 · 2024.06
// 说明：所有文字、数字均严格摘自项目建设方案原文，未作夸张或虚构。

export const siteConfig = {
  brand: {
    company: "河南省良辰文化集团有限公司",
    companyEn: "HENAN LIANGCHEN CULTURE CO., LTD",
    school: "河南工业贸易职业学院",
    project: "教学质量工程提升项目",
    slogan: "创新教育技术 · 共享优质资源",
    motto: ["创新", "专业", "用心", "分享"],
  },

  // 联系方式 — 严格按方案 P1 与 P86（含总部及分支）
  contact: {
    person: "李修剑",
    phones: ["17724801234", "18625580690"],
    emails: ["18625580690@163.com", "312610567@qq.com"],
    address: "郑州市经三路金成国际广场 B 座 13 层（总部）",
    branches: ["广西壮族自治区南宁市西乡塘区罗文大道", "福建省福州市鼓楼区铜盘路"],
    // 微信咨询二维码（摘自公司画册封底，链接由二维码解码得到）
    wechat: {
      qr: "/qrcode-wechat.png",
      link: "https://u.wechat.com/MPmqQqNJwDWl7PtQA6Ea_DY",
      note: "扫码添加微信 · 在线沟通",
    },
  },

  hero: {
    eyebrow: "HENAN INDUSTRY & TRADE VOCATIONAL COLLEGE",
    project: "教学质量工程提升项目",
    title: "建设方案",
    year: "2024.06",
    description: "创新教育技术，共享优质资源。以课程资源与专业资源库建设为抓手，服务职业教育教学质量提升。",
  },

  // 项目预算明细（方案 P3）
  budget: {
    total: "148",
    unit: "万元",
    note: "高等职业教育项目库项目预算明细表（教学质量工程提升项目）",
    items: [
      {
        name: "精品课程建设",
        spec: "微课、动画、习题等电子资源",
        scope: "11 院 1 部（粮食工程学院、机电工程学院、汽车工程学院、信息工程学院、财务会计学院、经济贸易学院、工商管理学院、艺术设计学院、应用外语学院、音乐学院、马克思主义学院、基础理论教学部）各 2 门",
        unit: "门",
        qty: "24",
        price: "2",
        amount: "48",
      },
      {
        name: "专业资源库建设",
        spec: "专业资源库电子资源",
        scope: "10 个二级学院（粮食工程学院、机电工程学院、汽车工程学院、信息工程学院、财务会计学院、经济贸易学院、工商管理学院、艺术设计学院、应用外语学院、音乐学院）各 1 个",
        unit: "个",
        qty: "10",
        price: "10",
        amount: "100",
      },
    ],
  },

  // 建设内容清单（方案 P4-P7）
  contents: [
    {
      no: "01",
      name: "微课视频",
      unit: "640 个",
      summary: "摄制前完成课程设计，课程思政贯穿整体设计，视频时长以 5–10 分钟为宜。",
      details: [
        { k: "课程设计", v: "课程顾问现场指导，每门课程与教师团队现场有效交流不少于 5 个工作日；明确课程定位、教学目标与学习者，优化课程结构为若干模块。" },
        { k: "内容要求", v: "构图合理、主体突出；背景简洁明快；镜头与教师目光平视；素材注明来源；合理使用文本、图形、音频、视频、动画与虚拟仿真等素材。" },
        { k: "片头片尾", v: "片头含学校 LOGO、课程名称、讲次、标题、主讲教师姓名、专业技术职务、学校等信息；片头片尾不超过 10 秒，嵌入舒缓背景音乐。" },
        { k: "视频技术", v: "16:9，不小于 720p；H.264/AVC 编码；动态码率最低不小于 1024Kb；帧率不小于 25 帧/秒；逐行扫描。" },
        { k: "音频技术", v: "AAC 格式，采样率 48KHz，码流率 128Kbps（恒定），双声道并做混音处理；信噪比 ≥100dB。" },
        { k: "封装交付", v: "MP4 封装，单个文件不大于 200MB；字幕为 SRT 格式，中英文字幕分成两个文件。" },
      ],
    },
    {
      no: "02",
      name: "教学课件",
      unit: "400 个",
      summary: "对课程 PPT 课件资源进行美化，模板可编辑，风格统一、色彩协调。",
      details: [
        { k: "课程框架", v: "协助教师团队建设课程框架，根据学生学习特点与教学内容增加学习导言、学习目标、本章小节等内容。" },
        { k: "模板设计", v: "设计一套 PPT 课件模板，至少包含封面、目录页、过渡页、内容页、封尾页等样式，模板需可编辑。" },
        { k: "制作优化", v: "集文字、图形、图像、声音及视频等多媒体元素于一体，幻灯片大小采用全屏显示 16:9。" },
      ],
    },
    {
      no: "03",
      name: "习题",
      unit: "34 套",
      summary: "每套 100 道题，含单项选择题、多项选择题、判断题、填空题、问答题。",
      details: [
        { k: "题目构成", v: "每道题由题干、选项（仅选择题）、答案（或参考答案）、解析等部分组成。" },
        { k: "元数据", v: "每道题标注所属教学要点与难度（容易、一般、难），便于智能抽题、便捷组卷。" },
      ],
    },
  ],

  // 服务分类总览（依据建设方案中的建设内容、视频形式、动画与虚拟仿真内容归纳）
  serviceCategories: [
    {
      no: "01",
      title: "在线课程资源",
      en: "Course Resources",
      desc: "围绕课程建设需求，提供微课视频、教学课件与习题等电子资源制作服务。",
      items: ["微课视频", "教学课件", "习题"],
      href: "#contents",
      featured: false,
    },
    {
      no: "02",
      title: "精品课程制作",
      en: "Course Production",
      desc: "根据课程内容与教学场景匹配制作形式，提供从脚本、拍摄到后期合成的一体化制作。",
      items: ["笔录屏幕式", "课程宣传片", "动画传播式", "剧情播报式", "现场教学式", "虚拟数字人式"],
      more: "等 12 种形式",
      href: "#courses",
      group: "form",
      featured: true,
    },
    {
      no: "03",
      title: "动画设计制作",
      en: "Animation Design",
      desc: "以动画辅助课程导入与原理展示，适配无法实拍或需要直观表达的教学内容。",
      items: ["三维动画", "二维动画", "图文动画", "图片动画", "图形动画"],
      href: "#service",
      featured: false,
    },
    {
      no: "04",
      title: "虚拟仿真实训",
      en: "Virtual Simulation",
      desc: "覆盖装备制造、信息技术、建筑工程、汽车、化工、学前教育与中医等实训方向。",
      items: ["虚拟数控加工", "工业机器人", "3D 打印", "中医经穴 VR"],
      href: "#simulation",
      featured: false,
    },
    {
      no: "05",
      title: "专业资源库建设",
      en: "Resource Libraries",
      desc: "参与国家级、省级专业教学资源库建设，形成面向专业教学的数字化资源体系。",
      items: ["国家级资源库", "省级资源库", "专业教学资源"],
      href: "#cases",
      featured: false,
    },
    {
      no: "06",
      title: "课程申报与大赛服务",
      en: "Application & Contests",
      desc: "提供课程申报流程指导与大赛服务，由合作院校教师取得相应教学能力大赛成果。",
      items: ["申报流程指导", "课程制作支持", "大赛服务"],
      href: "#company",
      featured: false,
    },
  ],

  // 内容制作流程（依据建设方案中的课程设计、拍摄、制作、动画与交付要求归纳）
  productionProcess: [
    { no: "01", title: "需求沟通", desc: "课程顾问与教师团队现场交流，明确课程定位、教学目标与学习者，挖掘课程重点。" },
    { no: "02", title: "课程规划", desc: "梳理课程结构与知识要点，划分模块和讲次，形成课程整体规划表与制作形式方案。" },
    { no: "03", title: "协调准备", desc: "统筹拍摄时间、场地、人员与设备，完成灯光、化妆、收音等前期准备。" },
    { no: "04", title: "脚本设计", desc: "教师编写课程脚本与 PPT，编导提供参考样例，协助优化教学内容与呈现方式。" },
    { no: "05", title: "课程拍摄", desc: "按选定制作形式完成多机位、多角度拍摄，完整记录教师授课与实操示范。" },
    { no: "06", title: "素材整理", desc: "对拍摄素材进行分类、筛选与整理，核对画面、声音和素材来源。" },
    { no: "07", title: "视频剪辑", desc: "完成精准剪辑、调色、片头片尾、人名条与字幕，保证课程层次清晰。" },
    { no: "08", title: "动画特效", desc: "按需加入三维、二维、图文等动画，辅助原理展示与教学内容表达。" },
    { no: "09", title: "后期合成", desc: "完成配音、音效、动画与画面合成，输出符合技术标准的成片并交付。" },
  ],

  // 课程建设周期（方案 P10，以每门课 40 节视频为基准）
  timeline: [
    {
      day: "07", unit: "天", title: "课程规划设计",
      desc: "完成课程整体规划表及视频制作形式设计；编导协助整理课程大纲、答疑解惑。",
      samples: [
        { name: "课程宣传片", cover: "/covers/form-02.jpg", link: "https://qr61.cn/op7J8B/qVIw97K" },
        { name: "剧情播报式", cover: "/covers/form-04.jpg", link: "https://qr61.cn/op7J8B/qgiC4Ov" },
      ],
    },
    {
      day: "10", unit: "天", title: "课程脚本编写",
      desc: "教师编写课程脚本与 PPT；结合课程特点提供参考样例、PPT、讲稿、脚本。",
      samples: [
        { name: "笔录屏幕式", cover: "/covers/form-01.jpg", link: "https://qr61.cn/op7J8B/qMcxaA4" },
        { name: "手写板书法式", cover: "/covers/form-06.jpg", link: "https://qr61.cn/op7J8B/qxhcbjs" },
      ],
    },
    {
      day: "04", unit: "天", title: "课程录制",
      desc: "正常录制以每天 15 节为基准，可多位教师同期拍摄；首次拍摄预留半天试录。",
      samples: [
        { name: "现场教学式", cover: "/covers/form-05.jpg", link: "https://qr61.cn/op7J8B/q9xBAp9" },
        { name: "影棚录播式", cover: "/covers/form-09.jpg", link: "https://qr61.cn/op7J8B/qayaVAI" },
      ],
    },
    {
      day: "30", unit: "天", title: "课程制作",
      desc: "样片设计制作 7–10 天，定稿后批量制作；设计片头片尾、人名条、调色、背景板等元素。",
      samples: [
        { name: "动画传播式", cover: "/covers/form-03.jpg", link: "https://qr61.cn/op7J8B/qfWtn9f" },
        { name: "现场实操式", cover: "/covers/form-08.jpg", link: "https://qr61.cn/op7J8B/qMqXONA" },
      ],
    },
    {
      day: "05", unit: "天", title: "反馈修改",
      desc: "教师审核视频，反馈修改意见并汇总给后期制作团队统一修改。",
      samples: [
        { name: "高端访谈式", cover: "/covers/form-07.jpg", link: "https://qr61.cn/op7J8B/qmdHq3a" },
        { name: "公开讲堂式", cover: "/covers/form-10.jpg", link: "https://qr61.cn/op7J8B/qj3Yfs7" },
      ],
    },
    {
      day: "03", unit: "天", title: "字幕添加",
      desc: "所有视频定稿完成后，统一添加画面字幕文件。",
      samples: [
        { name: "实验室现场录像", cover: "/covers/form-11.jpg", link: "https://qr61.cn/op7J8B/qo0YhLI" },
        { name: "虚拟数字人式", cover: "/covers/form-12.jpg", link: "https://qr61.cn/op7J8B/qvOHzJ6" },
      ],
    },
  ],

  // 服务团队（方案 P8-P9）
  team: {
    intro: "技术人员配备齐全、分工明确。为本项目配备总负责人、项目经理、摄像团队、后期技术团队、售后服务人员等，从业年限均达到 3 年以上。",
    members: [
      { role: "总负责人", count: "1 人", desc: "就建设中的重大问题与采购方沟通，监督项目整体进度。" },
      { role: "项目经理", count: "1 人", desc: "负责校方与公司各部门协调，协调建设资源，定期与校方沟通汇报。" },
      { role: "编导", count: "3 人", desc: "现场对接，制定课程设计方案，统筹拍摄时间，配合把控资源质量，全程参与。" },
      { role: "拍摄组", count: "2 人", desc: "讲解镜头适应、表情与肢体动作，引导教师自然授课，协助着装选择。" },
      { role: "灯光师", count: "1 人", desc: "负责现场灯光设计及场记。" },
      { role: "化妆师", count: "1 人", desc: "负责对出镜人员的职业妆容及形象设计。" },
      { role: "第一制作组", count: "3 人", desc: "对拍摄视频进行精准剪辑，配合其他资源制作成品视频。" },
    ],
  },

  // 课程资源服务方案 — 视频制作形式（方案 P18-P24 节选）
  videoTypes: [
    { name: "绿幕抠像式", desc: "多机位单色背景录制教师授课，结合视频、动画、数码影像等包装。" },
    { name: "演播室录制式", desc: "多机位拍摄，机位设置满足完整记录课程全部内容要求，专业话筒收音。" },
    { name: "实景操作式", desc: "针对实操、示范类课程，多机位、多角度拍摄，在实验室或实践场地录制。" },
    { name: "PPT 课件式", desc: "结合多媒体课件直录，与后期制作统筹策划，确保演示与板书完整清晰。" },
  ],

  // 投入设备（方案节选）
  equipment: [
    { name: "摄像机", model: "索尼 PXW-Z150", spec: "支持 4K QFHD（3840×2160），XAVC Long GOP 100Mbps" },
    { name: "单反相机", model: "索尼 A7R3", spec: "可更换镜头，拍摄 4K 3840×2160、1080p 1920×1080 逐行" },
    { name: "摄像机镜头", model: "佳能 EF 16-35mm f2.8L III USM", spec: "广角变焦镜头" },
  ],

  // 动画设计制作（方案 P45-P47）
  animation: {
    intro: "根据项目成本及课程内容可选用动画形式作为课程导入，也适用于展现原理、表现无法拍摄的课程内容。可分为三维动画、图文动画、图片动画、图形动画、Flash 动画等。",
    types: ["三维动画", "二维动画", "图文动画", "图片动画", "图形动画", "Flash 动画"],
    spec: [
      { k: "分辨率", v: "1920×1080" },
      { k: "视频格式", v: "swf / flv / mov / mp4" },
      { k: "视频编码", v: "H.264" },
      { k: "帧速率", v: "25 fps" },
      { k: "比例", v: "16:9" },
      { k: "字幕格式", v: "srt 外挂字幕" },
    ],
  },

  // 服务承诺（方案 P55-P56）
  promises: [
    "质保期内提供随叫随到服务承诺，如有违约，由我方承担违约责任。",
    "质保期内除额外增加内容外，全部免费调整修改。",
    "因产品质量及实施质量问题，免费保修或更换，并赔偿由此造成的损失；质保期内主要内容有重大修改、变化的，质保期按更换之日起计算。",
    "过保修期后，提供及时、优质、价格优惠的技术服务支持。",
    "对产品出现的问题进行免费修改，产生的费用由我公司承担。",
    "提供 7×24 小时问题接收服务，接到需求后第一时间获取用户信息、意见和需求，并协调内部资源及时响应。",
    "对采购人购买的产品或服务提供免费升级及维护。",
  ],

  // 质量保证（方案 P57-P65）
  quality: {
    intro: "严格执行国家、行业及有关建设质量管理的法律、法规和规章制度，保证工程满足国家和行业施工验收规范要求。",
    measures: [
      { title: "明确质量标准", desc: "项目开始前明确视频画面、音频、动画制作、课件美化等资源质量标准，为后续制作提供指导。" },
      { title: "质量控制流程", desc: "建立从前期规划到后期制作的完整质量控制流程，每个阶段结束时进行质量检查，对不符合标准的部分整改。" },
      { title: "引入第三方评审", desc: "邀请行业专家或外部机构评审，从专业角度提出改进意见，提升资源质量。" },
      { title: "定期培训提升", desc: "定期组织团队成员参加专业培训，提升拍摄、剪辑、设计、配音、动画等技能。" },
      { title: "质量管理组织", desc: "配备质量保证小组与配置管理小组，以独立审查方式监控项目执行、分析质量问题、给出质量报告。" },
      { title: "过程性文档保障", desc: "从需求沟通、资源制作到上线发布均制定管理文档，每次沟通都有书面记录，确保信息传递准确。" },
    ],
    response: [
      { k: "响应时效", v: "接到通知后立即响应，2 小时内到达现场" },
      { k: "解决时效", v: "采取措施保证 8 小时内解决问题" },
      { k: "服务电话", v: "保修期内提供 7×24 小时技术援助电话" },
    ],
    principles: ["实效性原则", "前瞻性原则", "顾问性原则", "完整性原则", "规范性原则"],
  },

  // 公司实力（方案 P66-P67）
  company: {
    intro: "服务于全国上百所高等院校，是一家集高等教育综合服务方案于一体，致力于为高等教育、职业教育等教育领域提供数字化资源、资源库建设、精品在线课程制作，专家一对一指导课程申报流程、大赛服务、课程顾问全程跟踪服务等为一体的智慧教育综合解决方案。",
    closing: "以专业化、精准化服务，专注于教育信息化建设，有效展现教师教育教学能力，体现高校教育的适应性，助力教学质量稳步提升，树立学校的品牌形象。",
    achievementsNote: "以下为公司参与制作、服务客户产出的项目，并非公司自有资质或课程。",
    achievements: [
      { value: "3", suffix: "门", label: "国家级在线课程" },
      { value: "2", suffix: "个", label: "国家级一流本科课程" },
      { value: "2", suffix: "个", label: "国家级资源库" },
      { value: "10", suffix: "门", label: "省级优秀课程" },
      { value: "60", suffix: "+", label: "省级在线课程" },
    ],
    awardsNote: "以下奖项为公司提供课程制作与大赛服务、由合作院校教师取得。",
    awards: [
      "2019 年职业教育教学能力大赛省赛二等奖 1 项、三等奖 1 项",
      "2020 年全国技工院校教师职业能力大赛国赛二等奖 1 项",
      "2020 年职业教育教学能力大赛省赛一等奖 2 项、二等奖 1 项、三等奖 4 项",
      "2021 年职业教育教学能力大赛省赛一等奖 2 项",
    ],
    partners: [
      "郑州大学", "河南大学", "河南农业大学", "华北水利水电大学", "郑州轻工业大学",
      "郑州航空工业管理学院", "河南牧业经济学院", "洛阳师范学院", "郑州师范学院",
      "河南林业职业学院", "河南经贸职业学院", "郑州旅游职业学院", "鹤壁职业技术学院",
      "河南职业技术学院", "商丘医学高等专科学校", "商丘职业技术学院", "郑州财经技师学院",
      "河南交通职业技术学院", "河南医学高等专科学校", "许昌职业技术学院", "河南水利与环境职业学院",
      "中国美术学院", "浙江建设职业技术学院", "福建开放大学", "福州职业技术学院",
    ],
  },

  // 资源库案例（方案 P76-P78，严格按表）
  cases: [
    { school: "河南职业技术学院", name: "中国戏曲表演艺术传承与创新资源库", level: "国家级" },
    { school: "浙江建设职业技术学院", name: "古建保护技艺传承专业群教学资源库", level: "国家级" },
    { school: "平顶山工业职业技术学院", name: "矿井通风技术与安全管理专业教学资源库", level: "国家级" },
    { school: "郑州旅游职业学院", name: "旅游管理专业教学资源库", level: "省级" },
    { school: "郑州旅游职业学院", name: "视觉传达设计专业教学资源库", level: "省级" },
    { school: "漯河职业技术学院", name: "机电一体化技术专业教学资源库", level: "省级" },
    { school: "河南医学高等专科学校", name: "药品生产技术专业教学资源库", level: "省级" },
    { school: "长沙卫生职业学院", name: "口腔医学专业教学资源库", level: "省级" },
    { school: "广西建设职业技术学院", name: "市政工程技术资源库", level: "省级" },
    { school: "广西建设职业技术学院", name: "建筑工程技术资源库", level: "省级" },
    { school: "河南工业职业技术学院", name: "人工智能技术应用资源库", level: "省级" },
    { school: "河南建筑职业学院", name: "建设项目信息化管理资源库", level: "省级" },
    { school: "濮阳职业技术学院", name: "应用化工技术资源库", level: "省级" },
    { school: "商丘医学高等专科学校", name: "助产资源库", level: "省级" },
  ],

  // 画册中的课程案例（公司画册 P22–24，封面图点击观看课程样片）
  courseCases: {
    groups: [
      { key: "ug", label: "本科院校 · 国家级在线课程", en: "Undergraduate", items: [
        { name: "郑州大学《人体寄生虫学》", qr: "/cases/ug-01.png", cover: "/covers/ug-01.jpg", link: "https://qr61.cn/op7J8B/qx31Iac" },
        { name: "郑州大学《营养与食品卫生学》", qr: "/cases/ug-02.png", cover: "/covers/ug-02.jpg", link: "https://qr71.cn/op7J8B/qrBy7Sn" },
        { name: "郑州航空工业管理学院《航空危险品运输》", qr: "/cases/ug-03.png", cover: "/covers/ug-03.jpg", link: "https://qr71.cn/op7J8B/qC3haff" },
        { name: "玉林师范学院《数字电子技术》", qr: "/cases/ug-04.png", cover: "/covers/ug-04.jpg", link: "https://qr71.cn/op7J8B/qjINLIt" },
        { name: "中国美术学院《艺用人体解剖学》", qr: "/cases/ug-05.png", cover: "/covers/ug-05.jpg", link: "https://qr61.cn/op7J8B/qGf9STe" },
        { name: "郑州大学《机能实验1》", qr: "/cases/ug-06.png", cover: "/covers/ug-06.jpg", link: "https://qr61.cn/op7J8B/qWwJLnw" },
        { name: "郑州大学《弹性力学》", qr: "/cases/ug-07.png", cover: "/covers/ug-07.jpg", link: "https://qr61.cn/op7J8B/qTVE3bJ" },
        { name: "郑州大学《房地产开发与经营》", qr: "/cases/ug-08.png", cover: "/covers/ug-08.jpg", link: "https://qr61.cn/op7J8B/qkyKuXv" },
        { name: "华北水利水电大学《汉字与中国文化》", qr: "/cases/ug-09.png", cover: "/covers/ug-09.jpg", link: "https://qr61.cn/op7J8B/qLozUYr" },
        { name: "华北水利水电大学《工程训练》", qr: "/cases/ug-10.png", cover: "/covers/ug-10.jpg", link: "https://qr61.cn/op7J8B/qV6hJ1D" },
        { name: "河南工业大学《书籍设计与印刷工艺》", qr: "/cases/ug-11.png", cover: "/covers/ug-11.jpg", link: "https://qr61.cn/op7J8B/qnDAqh0" },
        { name: "郑州轻工业大学《荷球》", qr: "/cases/ug-12.png", cover: "/covers/ug-12.jpg", link: "https://qr61.cn/op7J8B/q0akllc" },
      ] },
      { key: "col", label: "高职院校 · 国家级在线课程", en: "Vocational", items: [
        { name: "黄河水利职业技术学院《水电站》", qr: "/cases/col-01.png", cover: "/covers/col-01.jpg", link: "https://qr61.cn/op7J8B/qsKe9Ba" },
        { name: "河南经贸职业学院《财务会计》", qr: "/cases/col-02.png", cover: "/covers/col-02.jpg", link: "https://qr71.cn/op7J8B/qbA7dhH" },
        { name: "许昌职业技术学院《数控机床编程与操作》", qr: "/cases/col-03.png", cover: "/covers/col-03.jpg", link: "https://qr71.cn/op7J8B/qJelmE4" },
        { name: "郑州旅游职业学院《旅游策划实务》", qr: "/cases/col-04.png", cover: "/covers/col-04.jpg", link: "https://qr71.cn/op7J8B/q4UPQ91" },
        { name: "安阳职业技术学院《中医护理技术》", qr: "/cases/col-05.png", cover: "/covers/col-05.jpg", link: "https://qr71.cn/op7J8B/qC1KMoz" },
        { name: "黄河水利职业技术学院《旅游学概论》", qr: "/cases/col-06.png", cover: "/covers/col-06.jpg", link: "https://qr61.cn/op7J8B/qqZUySQ" },
        { name: "河南经贸职业学院《财务机器人应用与开发》", qr: "/cases/col-07.png", cover: "/covers/col-07.jpg", link: "https://qr61.cn/op7J8B/qocMSbS" },
        { name: "河南经贸职业学院《计算机网络安全技术》", qr: "/cases/col-08.png", cover: "/covers/col-08.jpg", link: "https://qr61.cn/op7J8B/qEnG8cJ" },
        { name: "河南职业技术学院《食品雕刻工艺》", qr: "/cases/col-09.png", cover: "/covers/col-09.jpg", link: "https://qr61.cn/op7J8B/qn3CXnq" },
        { name: "郑州旅游职业学院《VI设计》", qr: "/cases/col-10.png", cover: "/covers/col-10.jpg", link: "https://qr61.cn/op7J8B/qLQzmOv" },
        { name: "商丘职业技术学院《计算机应用基础》", qr: "/cases/col-11.png", cover: "/covers/col-11.jpg", link: "https://qr61.cn/op7J8B/qsfRSX4" },
        { name: "广西建设职业技术学院《测量平差》", qr: "/cases/col-12.png", cover: "/covers/col-12.jpg", link: "https://qr61.cn/op7J8B/qZXNbqi" },
      ] },
      { key: "form", label: "精品课程 · 制作形式", en: "Production", items: [
        { name: "笔录屏幕式", qr: "/cases/form-01.png", cover: "/covers/form-01.jpg", link: "https://qr61.cn/op7J8B/qMcxaA4" },
        { name: "课程宣传片", qr: "/cases/form-02.png", cover: "/covers/form-02.jpg", link: "https://qr61.cn/op7J8B/qVIw97K" },
        { name: "动画传播式", qr: "/cases/form-03.png", cover: "/covers/form-03.jpg", link: "https://qr61.cn/op7J8B/qfWtn9f" },
        { name: "剧情播报式", qr: "/cases/form-04.png", cover: "/covers/form-04.jpg", link: "https://qr61.cn/op7J8B/qgiC4Ov" },
        { name: "现场教学式", qr: "/cases/form-05.png", cover: "/covers/form-05.jpg", link: "https://qr61.cn/op7J8B/q9xBAp9" },
        { name: "手写板书法式", qr: "/cases/form-06.png", cover: "/covers/form-06.jpg", link: "https://qr61.cn/op7J8B/qxhcbjs" },
        { name: "高端访谈式", qr: "/cases/form-07.png", cover: "/covers/form-07.jpg", link: "https://qr61.cn/op7J8B/qmdHq3a" },
        { name: "现场实操式", qr: "/cases/form-08.png", cover: "/covers/form-08.jpg", link: "https://qr61.cn/op7J8B/qMqXONA" },
        { name: "影棚录播式", qr: "/cases/form-09.png", cover: "/covers/form-09.jpg", link: "https://qr61.cn/op7J8B/qayaVAI" },
        { name: "公开讲堂式", qr: "/cases/form-10.png", cover: "/covers/form-10.jpg", link: "https://qr61.cn/op7J8B/qj3Yfs7" },
        { name: "实验室现场录像", qr: "/cases/form-11.png", cover: "/covers/form-11.jpg", link: "https://qr61.cn/op7J8B/qo0YhLI" },
        { name: "虚拟数字人式", qr: "/cases/form-12.png", cover: "/covers/form-12.jpg", link: "https://qr61.cn/op7J8B/qvOHzJ6" },
      ] },
    ],
  },

  // 虚拟仿真实训领域（方案 P67-P75 节选）
  simulation: [
    "虚拟数控车床加工", "工业机器人示教编程", "3D 打印", "虚拟注塑机", "智能制造单元",
    "中频感应炉操作", "减速器拆装", "液压系统故障处理", "电工技术实验台", "芯片热阻测试",
    "离心泵性能测试", "化工装置控制系统设计", "建筑消防系统工程", "汽车虚拟拆装",
    "纯电动汽车动力匹配", "飞机机头柔性装配", "纺织染整", "学前儿童行为观察",
    "中医经穴 VR 学习", "中药炮制学习",
  ],
}
