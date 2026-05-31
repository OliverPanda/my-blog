export const siteName = "Oliver Panda";
export const siteTagline = "独立 AI 架构师与产品交付者";
export const siteDescription =
  "面向潜在商业合作方的中文案例站，聚焦真实交付过的 AI 内容生产、业务系统改造与多智能体产品案例。";
export const defaultSeoKeywords = [
  "Oliver Panda",
  "AI 交付案例",
  "案例研究",
  "业务系统改造",
  "增长自动化",
  "多智能体产品",
  "项目合作",
];

export const contactEmail = "380425169@qq.com";
export const githubUrl = "https://github.com/OliverPanda/";

export const buildMailto = (subject: string, lines: string[]) =>
  `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

export const primaryNavigation = [
  { label: "首页", href: "/" },
  { label: "案例研究", href: "/case-studies" },
  { label: "实验产品", href: "/products" },
  { label: "关于", href: "/about" },
  { label: "合作", href: "/cooperation" },
];

export const statusIndicator = {
  text: "当前可承接 1 个深度合作项目",
  href: "/cooperation",
};

export const curatedTop5Ids = [
  "park-rent-center",
  "auto-mail",
  "ai-video-factory-pro",
  "paperclip-auto-marketing",
  "brinstorming-meeting",
] as const;

export const galleryNotes: Record<string, string> = {
  "park-rent-center": "最容易让线下经营类客户代入，ROI 和业务闭环都很直观。",
  "auto-mail": "最适合销售增长场景，业务方能快速理解人效和获客价值。",
  "ai-video-factory-pro": "代表 AI 内容生产从实验走向流水线的真实商业化路径。",
  "paperclip-auto-marketing": "能体现你不只会做工具，也能做面向组织治理的产品控制台。",
  "brinstorming-meeting": "更适合咨询、评审、决策型团队，能补足协作类案例维度。",
};

export const profileFacts = [
  { label: "身份", text: "独立 AI 架构师 / 全栈产品交付者" },
  { label: "擅长", text: "AI 内容生产、业务系统补链路、组织级自动化" },
  { label: "合作方式", text: "先切关键闭环，再扩成稳定系统" },
];

export const profileTags = ["AI MVP", "业务系统", "增长自动化", "交付落地", "可接手工程"];

export const homeHeroFacts = [
  "唯一联系人即交付负责人",
  "从业务判断到上线交付一条线负责",
  "优先为已有明确场景和预算的团队服务",
];

export const serviceCards = [
  {
    title: "AIGC 内容工厂",
    summary: "把剧本拆解、角色一致、素材生成和成片装配收成可复用的内容生产链。",
    linkLabel: "查看内容生产案例",
    href: "/case-studies#ai-video-factory-pro",
  },
  {
    title: "多智能体业务编排",
    summary: "把多 Agent 协作从实验状态拉进可治理、可预算、可审批的正式业务流程。",
    linkLabel: "查看多智能体案例",
    href: "/case-studies#paperclip-auto-marketing",
  },
  {
    title: "模型工程化部署",
    summary: "把模型能力接入真实业务链路，优先解决上线稳定性、交付节奏和团队接手问题。",
    linkLabel: "直接讨论部署合作",
    href: "/cooperation",
  },
];

export const homeTrustSignals = [
  "已交付多类自动化与 AI 生产链路",
  "100% 远程协作，可按里程碑推进",
  "唯一联系人即交付者，减少转手损耗",
];

export const productLabEntries = [
  {
    slug: "auto-mail",
    title: "Auto Mail",
    summary: "把找客户、挖邮箱、写开发信和跟进沉淀成可持续执行的销售工作台。",
    detail:
      "它证明我不仅会做一个 AI 功能点，还会围绕业务动作、状态沉淀和结果追踪搭出完整产品闭环。",
    href: "/projects/auto-mail/",
    secondaryHref: "/case-studies#auto-mail",
    secondaryLabel: "了解业务场景",
    image: "/assets/images/auto-mail-demo-frame.png",
  },
  {
    slug: "ai-video-factory-pro",
    title: "AI Video Factory Pro",
    summary: "把视频生成从样片实验升级为可续跑、可返工、可复用的生产流水线。",
    detail:
      "从流程设计、阶段留痕到 UI 工作台，这个产品更像一个内容工厂，而不是一次性脚本组合。",
    href: "/projects/ai-video-factory-pro/",
    secondaryHref: "/case-studies#ai-video-factory-pro",
    secondaryLabel: "查看案例研究",
    image: "/assets/images/ai-video-factory-ui-desktop.png",
  },
  {
    slug: "paperclip-auto-marketing",
    title: "Cyber Company",
    summary: "面向组织的多智能流程控制台，用产品化方式承接预算、审批和治理。",
    detail:
      "这类产品展示的是全局架构能力：不只让流程动起来，还要让管理者看得见、控得住、扩得开。",
    href: "/projects/paperclip-auto-marketing/",
    secondaryHref: "/case-studies#paperclip-auto-marketing",
    secondaryLabel: "查看治理案例",
    image: "/assets/images/paperclip-control-plane-spec.png",
  },
  {
    slug: "incubating",
    title: "孵化中工具",
    summary: "正在围绕业务协同、内容资产和 AI 工作流继续孵化新的小工具与样板系统。",
    detail:
      "这些工具不会在场景尚未确认前提前包装，但会优先开放给有明确业务试点的合作方做内测。",
    href: "/cooperation",
    secondaryHref: "/cooperation",
    secondaryLabel: "申请内测",
  },
];

export const aboutPrinciples = [
  {
    title: "深度而非广度",
    text: "同时只专注少量深度合作，确保关键节点的判断和交付不被稀释。",
  },
  {
    title: "交付工程，不是算法论文",
    text: "系统必须稳定、可维护、成本可控，能被业务团队继续接手和放大。",
  },
  {
    title: "技术为商业服务",
    text: "只优先做有真实业务闭环、有明确使用者和 ROI 抓手的 AI 应用。",
  },
];

export const expertiseCloud = [
  "向量数据库",
  "多智能体协同",
  "Prompt 工程",
  "Docker",
  "工作流编排",
  "前后端全栈交付",
  "增长自动化",
  "业务系统补链路",
];

export const cooperationSteps = [
  "你先提交业务背景、当前瓶颈和想验证的目标。",
  "我会判断是否匹配，并回复建议的第一步，必要时进入一次付费策略沟通。",
  "双方确认范围、里程碑和交付方式后，再进入正式合作。",
];

export const cooperationStatus = [
  "仅保留 1 个深度合作名额",
  "通常更适合已有明确业务场景、技术预算和决策权的团队",
  "所有咨询都会由我本人查看并回复",
];

export const lightTouchLinks = [
  { label: "只想先看案例", href: "/case-studies" },
  { label: "浏览实验产品", href: "/products" },
  { label: "查看项目细节", href: "/projects/park-rent-center/" },
];

export const experienceClusters = [
  {
    title: "复杂业务系统与关键链路",
    summary:
      "从早期商城、支付接入，到海康威视阶段的复杂业务项目评估、组件设计和维护，经验重点一直不是单页开发，而是把复杂业务拆对、做稳、交给团队继续用。",
    scenario: "适合订单、履约、支付、后台状态经常互相打架，已经影响日常经营效率的业务。",
    resumeEvidence:
      "履历来源：海康威视 2019.08 - 2024.03 负责政企项目评估、组件设计、开发维护；更早期做过商城类项目、会员等级、库存、促销、运费和支付接入。",
    projectIds: ["park-rent-center"],
    value: "说明我更适合接手已经在线经营、但关键主链路不够稳的项目，而不是只做漂亮页面。",
  },
  {
    title: "前端工程化与团队接手能力",
    summary:
      "在企业环境里长期做规范统一、通用组件、脚手架、错误监控和代码审核，意味着交付不只停留在功能上线，还会考虑后续维护成本和团队接手难度。",
    scenario: "适合已有技术团队，但规范不统一、重复开发多、线上监控薄弱、协作成本高的项目环境。",
    resumeEvidence:
      "履历来源：海康威视阶段统一 ESLint 规则、封装异步树/快捷表单/选择树、做错误监控选型部署；悦跑圈阶段做 webpack 优化、Vue 脚手架和组件模板化。",
    projectIds: ["paperclip-auto-marketing", "brinstorming-meeting"],
    value: "对合作方来说，这意味着项目不是做完即走，而是更容易沉淀成团队后续能维护的系统。",
  },
  {
    title: "增长与内容流程自动化",
    summary:
      "从外贸获客自动化，到 AI 视频生产，再到多 Agent 控制台，核心经验是把高频重复动作收进系统，而不是只做一个孤立功能点。",
    scenario: "适合已经明确要提升获客、人效或内容产能，但重复动作还主要靠人工推进的团队。",
    resumeEvidence:
      "履历来源：悦跑圈阶段持续做模板化、性能优化和效率工具；项目侧已经形成 Auto Mail、AI Video Factory Pro、Cyber Company 等代表案例。",
    projectIds: ["auto-mail", "ai-video-factory-pro", "paperclip-auto-marketing"],
    value: "更适合已经知道要提效，只是不确定第一段该从哪里切的业务团队。",
  },
];

export const careerSnapshots = [
  {
    company: "杭州海康威视数字技术股份有限公司广州分公司",
    period: "2019.08 - 2024.03",
    focus: "政企复杂项目评估、组件设计开发维护、规范统一、错误监控和代码审核。",
    signal: "说明长期处在复杂业务和团队协作环境，不是只做一次性 demo。",
  },
  {
    company: "广州悦跑信息科技有限公司（悦跑圈）",
    period: "2018.03 - 2019.07",
    focus: "webpack 优化、Vue 脚手架、组件抽象、模板化沉淀，以及 Node/Koa 学习型项目。",
    signal: "说明有工程化、性能优化和效率工具思维。",
  },
  {
    company: "东莞捷联科技有限公司中山分公司",
    period: "2016.05 - 2018.02",
    focus: "PC / 移动端开发、SEO 细节优化、与产品/UI/后端协作，以及商城和支付相关项目。",
    signal: "说明较早就接触多端交付和真实经营场景，不是从纯技术实验开始做项目。",
  },
];

export const resumeHighlights = [
  { label: "履历锚点", text: "先后经历复杂政企项目、互联网产品团队和早期商城/多端交付场景。" },
  { label: "能力转化", text: "把前端经验逐步转成业务拆解、链路补强、工程化沉淀和可接手交付能力。" },
  { label: "合作意味", text: "既能理解业务现场的问题，也知道怎么把系统做成团队能继续用的状态。" },
];

export const collaborationModes = [
  {
    title: "先做 MVP，验证关键闭环",
    text: "适合需要先验证市场方向或内部效率价值的项目。重点是快速做出真实可用的最小闭环，用结果说话。",
  },
  {
    title: "补关键链路，稳住核心业务",
    text: "适合产品已上线，但订单、履约、支付等核心链路仍反复出问题的场景。优先保证业务正确性和稳定性。",
  },
  {
    title: "持续迭代，边验证边扩展",
    text: "适合产品已进入演进期，需要边验证价值边扩展能力，同时补齐工程化和团队接手能力的项目。",
  },
];

export const inquiryPaths = [
  {
    slug: "ai-mvp",
    title: "我想做 AI MVP",
    text: "适合已经确认方向，但还需要先做出第一个真实可用闭环，验证是否值得继续投入的团队。",
    prompt: "建议带着当前想验证的核心场景、现有资源和预计决策时间来沟通。",
    actionLabel: "发起 AI MVP 咨询",
    stage: "方向明确，但还没有一个真正上线可用的最小闭环。",
    fit: "适合想先验证 AI 是否能真正接住业务，而不是先堆一套完整平台的团队。",
    emailTemplateTitle: "邮件里最好带这 4 个信息",
    emailTemplate: ["业务场景是什么", "最想先验证的结果", "手上已有的数据/流程", "预计多久内要做判断"],
    wechatTemplate: ["我们想验证的 AI 场景是：", "现在最大的卡点是：", "最想先跑通的一步是：", "希望多快开始判断："],
    href: buildMailto("合作咨询｜AI MVP", [
      "你好，我想聊 AI MVP 合作。",
      "",
      "我的场景：",
      "当前卡点：",
      "最想先验证的结果：",
      "预计启动时间：",
    ]),
    pageHref: "/cooperation#ai-mvp",
  },
  {
    slug: "business-link",
    title: "我想补关键业务链路",
    text: "适合已经在线经营，但订单、履约、支付、结算或协同链路反复出问题，想先把核心业务稳住的团队。",
    prompt: "建议直接描述当前最容易出错的一段链路，以及它正在带来的运营影响。",
    actionLabel: "发起业务链路咨询",
    stage: "系统已经在跑，但一两段主链路一直在拖运营效率和利润。",
    fit: "适合需要先把金额、状态、履约、协同这类核心链路收拢起来的业务团队。",
    emailTemplateTitle: "邮件里最好带这 4 个信息",
    emailTemplate: ["业务类型和当前规模", "最常出问题的链路", "已经造成的损失或影响", "最想先稳住的目标"],
    wechatTemplate: ["当前业务类型：", "最容易出错的一段链路：", "已经造成的影响：", "最希望先稳住的结果："],
    href: buildMailto("合作咨询｜补关键业务链路", [
      "你好，我想聊关键业务链路补强合作。",
      "",
      "当前业务类型：",
      "最容易出问题的链路：",
      "已经造成的影响：",
      "希望先稳住的目标：",
    ]),
    pageHref: "/cooperation#business-link",
  },
  {
    slug: "growth-automation",
    title: "我想做增长自动化",
    text: "适合明确要提升获客或销售人效，希望把重复动作收进系统，形成可连续执行流程的团队。",
    prompt: "建议说明目前主要靠人工完成的获客、销售或内容动作，以及最想先自动化的那一步。",
    actionLabel: "发起增长自动化咨询",
    stage: "已经知道要做增长提效，但重复动作还主要靠人工推进。",
    fit: "适合外贸、B2B 销售、内容增长或线索跟进流程里重复劳动很重的团队。",
    emailTemplateTitle: "邮件里最好带这 4 个信息",
    emailTemplate: ["当前业务类型", "最耗人工的动作", "最想先自动化的环节", "最在意的结果指标"],
    wechatTemplate: ["当前业务类型：", "最耗人工的动作：", "最想先自动化的一步：", "最在意的结果是："],
    href: buildMailto("合作咨询｜增长自动化", [
      "你好，我想聊增长自动化合作。",
      "",
      "当前业务类型：",
      "最耗人工的动作：",
      "希望优先自动化的环节：",
      "最在意的结果：",
    ]),
    pageHref: "/cooperation#growth-automation",
  },
];

export const faqItems = [
  {
    question: "问题还没完全想清楚，适合直接沟通吗？",
    answer: "可以。带着最想解决的核心问题来就行。问题越具体，越容易快速判断第一步做什么最值钱。",
  },
  {
    question: "更适合从完整项目开始，还是先补一段关键链路？",
    answer: "从实际成功率看，先做一段高价值闭环通常更稳妥，也更容易验证结果和后续合作方式。",
  },
  {
    question: "内部已经有技术团队，还有合作空间吗？",
    answer: "有。技术团队通常更在意问题是否被拆对、边界是否清楚、交付能否被接手，这些正是我在案例中重点展示的内容。",
  },
];

export const cooperationFaqs = [
  {
    question: "合作通常从什么开始？",
    answer:
      "通常不是一上来做全量系统，而是先选一段最容易验证价值的闭环。这样更容易判断投入是否继续，也更容易把边界讲清楚。",
  },
  {
    question: "预算不大，还适合先聊吗？",
    answer:
      "适合。很多项目更适合先聊清楚是不是该做、先做哪一段，而不是先承诺一个大范围预算。判断方向本身就能减少很多无效投入。",
  },
  {
    question: "内部有产品和技术负责人，合作会不会冲突？",
    answer:
      "通常不会。更常见的合作方式是我先帮你把问题拆对、把关键链路做通、把交付沉淀清楚，再让内部团队更容易接手或继续扩展。",
  },
  {
    question: "哪些情况不建议现在就做？",
    answer:
      "如果业务目标还非常模糊、没有人能持续推动、或者只是想先做个表面 AI 展示而不准备接真实流程，这类项目通常更适合先收敛问题，再决定是否启动。",
  },
  {
    question: "怎么判断应该先做 MVP 还是先补链路？",
    answer:
      "如果你还在验证方向和结果，就先做 MVP；如果你已经有稳定业务，但每天被金额、履约、交付、协同问题拖累，就先补链路。",
  },
];

export const fitSignals = [
  "已经有明确业务方向，但落地效率、协同方式或交付稳定性卡住了",
  "不想先做一套大而全系统，而是想先验证一段关键闭环",
  "需要一个既能理解业务问题、也能把方案真正做出来的人协作",
];

export const cooperationPrinciples = [
  "优先从一个可验证的小闭环开始，而不是先铺满需求。",
  "先用真实业务问题定义边界，再决定是否继续扩范围。",
  "交付不只看能不能做出来，也看后续团队能不能接住。",
];

export const collaborationBoundaries = [
  {
    label: "更适合先聊",
    text: "目标明确、业务已知、想先判断从哪里切最值钱的项目。",
  },
  {
    label: "通常不建议",
    text: "只想做概念展示、没有明确业务问题、或者暂时没有人能承接后续落地的项目。",
  },
  {
    label: "合作边界",
    text: "重点放在问题拆解、关键链路打通、工程化沉淀和可接手交付，不承诺虚构指标或空泛包装。",
  },
];

export const methodologyComparison = [
  {
    title: "先做 MVP",
    summary: "适合还在验证方向、想尽快判断值得不值得继续投入的场景。",
    signals: [
      "业务目标已明确，但还没有一个真正能跑的最小闭环",
      "你最想知道的是用户会不会用、流程能不能跑、价值能不能证明",
      "当前最大问题是“没有上线闭环”，而不是“系统已经跑着但经常出错”",
    ],
  },
  {
    title: "先补链路",
    summary: "适合业务已经在线，但核心链路反复出问题，正在持续拖累经营效率的场景。",
    signals: [
      "订单、履约、支付、协同或内容交付已经在真实发生",
      "错误口径、人工补救、返工和扯皮已经开始吃掉团队时间",
      "你最想解决的是稳定性、正确性和运营可控，而不是先做一个新入口",
    ],
  },
];

export const methodologyChecklist = [
  "先问：现在最大的风险，是方向错了，还是链路不稳？",
  "再问：这件事做完后，团队最想看到的结果是上线验证，还是错误和返工减少？",
  "最后问：如果只允许先做一段，哪一段最接近真实业务回报？",
];
