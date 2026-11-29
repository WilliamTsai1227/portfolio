export type Locale = 'zh-Hant' | 'en';

export const SITE = {
  nameZh: '蔡廷威',
  nameEn: 'William Tsai',
  email: 'william19981227@gmail.com',
  githubPrimary: 'https://github.com/WilliamTsai1227',
  githubSecondary: 'https://github.com/William9998',
  origin: 'https://williamtsai1227.github.io',
  base: '/portfolio/',
  insightChat: 'https://insight-chat.xyz/',
  repos: {
    aiInterview: 'https://github.com/WilliamTsai1227/AI_Interview',
    insightChat: 'https://github.com/WilliamTsai1227/Stock-Insight-Chat',
    zentra: 'https://github.com/William9998/Zentra',
    stockInsight: 'https://github.com/WilliamTsai1227/stock_insight',
    taipeiTrip: 'https://github.com/WilliamTsai1227/taipei-day-trip-website',
  },
} as const;

export const pathFor = (locale: Locale, hash = '') => {
  const root = locale === 'en' ? `${SITE.base}en/` : SITE.base;
  return hash ? `${root}${hash}` : root;
};

export const canonicalFor = (locale: Locale) =>
  `${SITE.origin}${pathFor(locale)}`;

export type Content = {
  locale: Locale;
  htmlLang: string;
  dir: 'ltr';
  otherLocale: Locale;
  otherLocaleHref: string;
  otherLocaleLabel: string;
  skip: string;
  themeToLight: string;
  themeToDark: string;
  themeLight: string;
  themeDark: string;
  nav: { id: string; label: string }[];
  name: string;
  nameSecondary: string;
  role: string;
  companyShort: string;
  availability: string;
  oneLiner: string;
  ctaResume: string;
  resumePending: string;
  resumeNote: string;
  emailLabel: string;
  githubPrimaryLabel: string;
  githubSecondaryLabel: string;
  seoTitle: string;
  seoDescription: string;
  ogAlt: string;
  footer: string;
  about: {
    id: string;
    kicker: string;
    title: string;
    paragraphs: string[];
  };
  impact: {
    id: string;
    kicker: string;
    title: string;
    items: { title: string; body: string }[];
  };
  work: {
    id: string;
    kicker: string;
    title: string;
    product: string;
    role: string;
    period: string;
    lead: string;
    bullets: string[];
    stack: string[];
    diagramTitle: string;
    diagramCaption: string;
  };
  projects: {
    id: string;
    kicker: string;
    title: string;
    intro: string;
    live: string;
    source: string;
    items: {
      id: string;
      name: string;
      tagline: string;
      description: string;
      bullets: string[];
      stack: string[];
      repo: string;
      live?: string;
      diagramTitle: string;
    }[];
  };
  stack: {
    id: string;
    kicker: string;
    title: string;
    groups: { name: string; items: string[] }[];
  };
  experience: {
    id: string;
    kicker: string;
    title: string;
    items: {
      role: string;
      org: string;
      period: string;
      location?: string;
      summary: string;
      bullets: string[];
      stack?: string[];
    }[];
  };
  contact: {
    id: string;
    kicker: string;
    title: string;
    body: string;
    emailCta: string;
  };
};

const zh: Content = {
  locale: 'zh-Hant',
  htmlLang: 'zh-Hant',
  dir: 'ltr',
  otherLocale: 'en',
  otherLocaleHref: `${SITE.base}en/`,
  otherLocaleLabel: 'English',
  skip: '跳至主要內容',
  themeToLight: '切換為淺色主題',
  themeToDark: '切換為深色主題',
  themeLight: '淺色',
  themeDark: '深色',
  nav: [
    { id: 'about', label: '關於' },
    { id: 'work', label: '永豐雲 Chat' },
    { id: 'projects', label: '專案' },
    { id: 'experience', label: '經歷' },
    { id: 'contact', label: '聯絡' },
  ],
  name: '蔡廷威',
  nameSecondary: 'William Tsai',
  role: 'AI Backend Engineer',
  companyShort: '永豐商業銀行',
  availability: '台北 · 桃園 · 可遠端',
  oneLiner:
    'Python／FastAPI 後端工程師，專注 RAG、LLM Agent 與 MCP；在銀行上線環境負責知識庫 ETL、向量檢索與 AI 服務整合。',
  ctaResume: '履歷',
  resumePending: '履歷 PDF 準備中',
  resumeNote: '目前公開檔案仍含電話，網站暫不提供下載。歡迎來信索取不含電話的版本。',
  emailLabel: 'Email',
  githubPrimaryLabel: 'GitHub',
  githubSecondaryLabel: 'GitHub（Zentra）',
  seoTitle: '蔡廷威 William Tsai｜AI Backend Engineer',
  seoDescription:
    '蔡廷威（William Tsai）是以 Python／FastAPI 為核心的 AI 後端工程師，現任永豐商業銀行生成式 AI 工程師，參與永豐雲 Chat 的知識庫 ETL、向量檢索與 AI 服務整合。',
  ogAlt: '蔡廷威 William Tsai，AI Backend Engineer，永豐商業銀行',
  footer: '以實作為依據，持續迭代。',
  about: {
    id: 'about',
    kicker: '01 / About',
    title: '關於我',
    paragraphs: [
      '現任永豐商業銀行生成式 AI 工程師，參與全行使用的 AI 對話產品「永豐雲 Chat」後端，負責知識庫 ETL 管線、MongoDB Vector Search RAG 檢索、MCP Server、使用量統計，並以 RAGAS 建立 RAG 品質評測流程。',
      '熟悉 Python／FastAPI 非同步服務、SSE 串流、PostgreSQL／MongoDB 資料設計，以及 Azure／AWS 上的部署與維運。個人專案重視上線可靠性：Transactional Outbox 背景任務重試、LangGraph Hybrid RAG、以及把容器化 Agent 做成 REST API／MCP 平台。',
      '轉職前在友勁科技擔任近三年網通測試工程師，養成封包分析、問題重現與跨部門協作的習慣。這些能力在排查生產問題時仍然很有用。',
    ],
  },
  impact: {
    id: 'impact',
    kicker: '02 / Focus',
    title: '我能帶來什麼',
    items: [
      {
        title: '銀行正式環境的 RAG 後端',
        body: '參與永豐雲 Chat，負責知識庫 ETL、向量檢索與 AI 服務整合。',
      },
      {
        title: 'FastAPI 非同步與 SSE',
        body: '以非同步 API 與串流回應，處理長任務進度與對話生成。',
      },
      {
        title: '向量檢索',
        body: '使用 MongoDB Vector Search 與 Qdrant Hybrid RAG（dense + BM25、RRF）。',
      },
      {
        title: 'ETL 與背景任務',
        body: '設計文件管線與用量統計 ETL，並用 Celery／Redis、arq、Transactional Outbox 處理重試與一致性。',
      },
      {
        title: 'Docker 與雲端部署',
        body: '在 Azure 與 AWS 上部署、維運；專案使用 Docker、Compose 與 k3s。',
      },
      {
        title: '端到端產品',
        body: 'AI Interview 從履歷解析、語音面試到評分報告，獨立完成設計、開發、測試與部署。',
      },
    ],
  },
  work: {
    id: 'work',
    kicker: '03 / Work',
    title: '永豐雲 Chat',
    product: '永豐雲 Chat',
    role: '生成式 AI 工程師（後端）',
    period: '2025.11 — 現在',
    lead: '參與開發全行使用的生成式 AI 對話產品「永豐雲 Chat」，負責資料 ETL、知識庫問答後端與 AI 服務整合。',
    bullets: [
      'RAG 知識檢索：參與 MongoDB Schema 設計，以 Vector Search 實作行內文件的相似度檢索與知識召回，支援內規文件問答；並開發 Agent，讓使用者在對話中呼叫對應功能。',
      '知識庫 ETL 管線：建置文件擷取、清洗、切分、Embedding 到寫入 MongoDB 的流程，讓知識庫內容保持更新。',
      'RAG 品質評測：以 RAGAS 建立評測流程，用 Faithfulness、Context Utilization、Context Recall 等指標量化檢索與回答品質，讓檢索調整有可比較的依據。',
      'MCP Server：開發行內 MCP Server（概念與個人專案 Zentra 相近），以標準 MCP 介面提供 AI 能力，讓不同 AI Client 統一串接，並可容器化部署。',
      '後端服務：以 Python／FastAPI 開發生成式 AI API，設計非同步任務、串流回應與資料處理流程。',
      '使用量統計：設計多維度用量排程 ETL（日／月／累計、部門別、功能別、不重複與累計使用人數），提供產品分析與營運決策所需數據。',
      '維運與整合：在 Azure 環境負責線上維運，透過 log 定位並排除生產問題；參與 DaVinci AI Platform 外部解決方案導入與系統介接，與產品、資安、基礎架構及外部廠商協作。',
    ],
    stack: [
      'Python',
      'FastAPI',
      'MongoDB Vector Search',
      'PostgreSQL',
      'RAG',
      'RAGAS',
      'MCP',
      'SSE',
      'ETL',
      'Azure',
    ],
    diagramTitle: '永豐雲 Chat 後端資料流（公開層級）',
    diagramCaption:
      '示意公開可說明的資料流與職責邊界，不是內部系統架構的完整還原，也不代表我獨立完成全部模組。',
  },
  projects: {
    id: 'projects',
    kicker: '04 / Projects',
    title: '精選專案',
    intro: '四個可以打開原始碼的作品。它們補足我在可靠性、檢索、Agent 執行與資料工程上的實作細節。',
    live: '線上產品',
    source: '原始碼',
    items: [
      {
        id: 'ai-interview',
        name: 'AI Interview',
        tagline: 'AI 語音模擬面試平台',
        description:
          '串起履歷解析、職缺分析、出題、語音作答到評分報告的 AI 面試平台。獨立負責產品流程、系統架構、前後端、測試與部署。',
        bullets: [
          '背景任務可靠性：PostgreSQL Transactional Outbox + arq／Redis，業務資料與待投遞工作同一交易寫入；以 dedupe key、心跳、補投與失敗重試處理佇列投遞失敗與 worker 中斷。',
          'AI 流程與檔案：整合 OpenAI STT／TTS、出題與結構化評分，SSE 回傳進度；履歷與錄音走 S3 預簽名網址，避免大檔經 API 轉送。',
          '部署：Docker Compose 與 k3s（api 兩個 Pod 滾動更新、依佇列拆分 worker）；手寫參數化 SQL，並以 pytest 測試。',
        ],
        stack: ['Python', 'FastAPI', 'asyncpg', 'PostgreSQL / pgvector', 'Redis', 'arq', 'OpenAI STT/TTS', 'S3', 'Docker', 'k3s'],
        repo: SITE.repos.aiInterview,
        diagramTitle: 'AI Interview 任務與資料流',
      },
      {
        id: 'insight-chat',
        name: 'Insight Chat',
        tagline: 'AI 股市對話平台',
        description:
          '以 LangGraph 多角色 Agent 與 Qdrant Hybrid RAG 為核心的股市研究對話工具，已部署於 AWS，並提供線上產品。',
        bullets: [
          'LangGraph Agent：以 Router／Tools／Analyst 狀態圖拆分工具決策與報告生成；Router 只用精簡上下文，控制上下文膨脹。',
          'Hybrid RAG：dense 向量 + BM25 sparse 檢索，以 RRF 融合、來源去重及時間／股票 metadata 過濾，兼顧語意查詢與股票代碼精確匹配。',
          '串流與用量：以 asyncio.Queue 解耦 LLM 生產者與 SSE 消費者，瀏覽器斷線仍完成生成並寫入 PostgreSQL；Google OIDC、JWT Refresh Token Rotation 與重放偵測，並原子累加 token 配額。',
        ],
        stack: ['Python', 'FastAPI', 'LangGraph', 'Qdrant', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'SSE'],
        repo: SITE.repos.insightChat,
        live: SITE.insightChat,
        diagramTitle: 'Insight Chat 檢索與對話流',
      },
      {
        id: 'zentra',
        name: 'Zentra',
        tagline: 'Agent 執行與 REST API／MCP 平台',
        description:
          '把容器化 Agent 轉成可給 AI 應用呼叫的 REST API 與 MCP 工具。定位為單租戶、執行受信任程式碼的內部工具。',
        bullets: [
          '統一介面：FastAPI 提供同步／非同步 Run API，FastMCP Streamable HTTP 提供單一 /mcp 端點；REST 與 MCP 共用 schema、驗證與派工流程。',
          '版本可追溯：docker push 即註冊，版本綁定不可變 image digest；執行紀錄關聯 Agent 版本與呼叫來源。',
          '隔離執行：Celery／Redis 派工，Agent 容器以非 root、唯讀 root filesystem、移除 Linux capabilities，並加上 CPU／記憶體／PID 限制。',
        ],
        stack: ['Python', 'FastAPI', 'FastMCP', 'Celery', 'Redis', 'PostgreSQL', 'Docker', 'SSE'],
        repo: SITE.repos.zentra,
        diagramTitle: 'Zentra 執行與介面',
      },
      {
        id: 'stock-insight',
        name: 'Stock Insight',
        tagline: '財報與新聞的資料工程管線',
        description:
          '資料採集、ETL 與 AWS 管線：以 SQS 分派、ECS 擷取財報、S3 分階段落地，再轉入 PostgreSQL；EventBridge／Lambda 處理新聞與 Bedrock 分析。',
        bullets: [
          '以 SQS／ECS 分散式擷取 210,000 筆財報，涵蓋 1,900 多家公司。',
          '新聞與洞察走 EventBridge／Lambda 與 Bedrock 分析管線。',
          '以 Docker Swarm、ALB 與 GitHub Actions 部署。',
        ],
        stack: ['Python', 'AWS SQS', 'ECS', 'S3', 'RDS / PostgreSQL', 'Lambda', 'EventBridge', 'Bedrock', 'Docker Swarm'],
        repo: SITE.repos.stockInsight,
        diagramTitle: 'Stock Insight 資料管線',
      },
    ],
  },
  stack: {
    id: 'stack',
    kicker: '05 / Stack',
    title: '技術棧',
    groups: [
      {
        name: 'Backend',
        items: ['Python', 'FastAPI', 'RESTful API', 'Async I/O（asyncio、asyncpg）', 'SSE', 'JWT / OAuth（Google OIDC）', 'pytest'],
      },
      {
        name: 'Generative AI',
        items: ['RAG（dense + BM25、RRF）', 'LangGraph', 'MCP（FastMCP）', 'OpenAI API', 'LiteLLM', 'RAGAS', 'Prompt / Context 設計'],
      },
      {
        name: '資料與檢索',
        items: ['MongoDB（Schema、Index、Vector Search）', 'PostgreSQL（Index、Query 優化、pgvector）', 'Qdrant', 'Redis', 'MySQL'],
      },
      {
        name: '任務與資料工程',
        items: ['ETL Pipeline', 'Celery', 'arq', 'Transactional Outbox', 'AWS Lambda / EventBridge / SQS / ECS / S3', 'Azure Functions'],
      },
      {
        name: 'Cloud / DevOps',
        items: ['Azure（App Service、Functions）', 'AWS（EC2、RDS、S3、ALB、WAF、Route 53、CloudWatch、IAM）', 'Docker', 'Compose', 'Docker Swarm', 'k3s', 'Nginx', 'GitHub Actions'],
      },
    ],
  },
  experience: {
    id: 'experience',
    kicker: '06 / Experience',
    title: '經歷與學歷',
    items: [
      {
        role: '生成式 AI 工程師（後端）',
        org: '永豐商業銀行',
        period: '2025.11 — 現在',
        location: '台北市松山區',
        summary: '參與全行使用的生成式 AI 對話產品「永豐雲 Chat」，負責資料 ETL、知識庫問答後端與 AI 服務整合。詳細貢獻見上方工作案例。',
        bullets: [],
        stack: ['Python', 'FastAPI', 'MongoDB', 'RAG', 'MCP', 'SSE', 'Azure'],
      },
      {
        role: '軟韌體測試工程師',
        org: '友勁科技',
        period: '2022.05 — 2025.03',
        location: '台北市內湖區',
        summary: '近三年網通設備測試工作，養成問題重現、封包分析與跨部門推進的習慣。這些能力可以轉移到後端除錯與線上可靠度。',
        bullets: [
          '以 Spirent TestCenter、SmartBits、Ixia 執行交換器功能、效能與封包傳輸測試，並用 Wireshark 擷取、分析封包及重現異常流量。',
          '依產品規格定位網路、封包處理與設備行為異常，與研發一起重現及分析軟硬體問題，並驗證修正版本。',
          '處理客戶技術支援案件，重現客戶環境問題，協調研發安排修正；同步測試結果、風險與時程，協助產品依計畫量產。',
        ],
        stack: ['Wireshark', 'Spirent TestCenter', 'SmartBits', 'Ixia'],
      },
      {
        role: '學員',
        org: 'WeHelp Bootcamp',
        period: '2024.04 — 2024.10',
        summary: '每週 40–50 小時的軟體開發訓練。以六週完成全端旅遊電商網站 Taipei Day Trip（FastAPI、MySQL、TapPay、AWS）。',
        bullets: [],
        stack: ['FastAPI', 'MySQL', 'TapPay', 'AWS'],
      },
      {
        role: '工業與系統工程學系 學士',
        org: '中原大學',
        period: '2017.09 — 2022.01',
        summary: '中原大學工業與系統工程學系學士。',
        bullets: [],
      },
    ],
  },
  contact: {
    id: 'contact',
    kicker: '07 / Contact',
    title: '一起聊聊',
    body: '我目前在找 AI Backend Engineer／Python Backend Engineer 的機會，地點以台北、新北、桃園或遠端為主。想看履歷或討論合作，請來信。',
    emailCta: '寫信給我',
  },
};

const en: Content = {
  locale: 'en',
  htmlLang: 'en',
  dir: 'ltr',
  otherLocale: 'zh-Hant',
  otherLocaleHref: SITE.base,
  otherLocaleLabel: '中文',
  skip: 'Skip to main content',
  themeToLight: 'Switch to light theme',
  themeToDark: 'Switch to dark theme',
  themeLight: 'Light',
  themeDark: 'Dark',
  nav: [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'SinoPac Chat' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],
  name: 'William Tsai',
  nameSecondary: '蔡廷威',
  role: 'AI Backend Engineer',
  companyShort: 'SinoPac Bank',
  availability: 'Taipei · Taoyuan · Remote',
  oneLiner:
    'Python / FastAPI backend engineer focused on RAG, LLM agents, and MCP. In production at a bank, I work on knowledge-base ETL, vector search, and AI service integration.',
  ctaResume: 'Resume',
  resumePending: 'Resume PDF coming soon',
  resumeNote:
    'Existing public files still include a phone number, so a download is not offered here yet. Email me if you would like a copy without a phone number.',
  emailLabel: 'Email',
  githubPrimaryLabel: 'GitHub',
  githubSecondaryLabel: 'GitHub (Zentra)',
  seoTitle: 'William Tsai 蔡廷威 | AI Backend Engineer',
  seoDescription:
    'William Tsai (蔡廷威) is an AI backend engineer working with Python and FastAPI. At SinoPac Bank he contributes to 永豐雲 Chat, focusing on knowledge-base ETL, vector search, and AI service integration.',
  ogAlt: 'William Tsai, AI Backend Engineer at SinoPac Bank',
  footer: 'Built from working software, not just slides.',
  about: {
    id: 'about',
    kicker: '01 / About',
    title: 'About',
    paragraphs: [
      'I am a Generative AI engineer (backend) at SinoPac Bank, contributing to 永豐雲 Chat, an internal AI assistant used across the bank. I work on the knowledge-base ETL pipeline, MongoDB Vector Search RAG, an MCP server, usage analytics, and a RAGAS evaluation workflow.',
      'I build asynchronous Python / FastAPI services with SSE streaming, design PostgreSQL and MongoDB data models, and operate services on Azure and AWS. In personal projects I focus on production reliability: Transactional Outbox retries, LangGraph Hybrid RAG, and a REST API / MCP platform for containerized agents.',
      'Before this role I spent nearly three years as a software and firmware test engineer at CNet Technology, where I practiced packet analysis, issue reproduction, and cross-team follow-through — habits I still use when debugging production systems.',
    ],
  },
  impact: {
    id: 'impact',
    kicker: '02 / Focus',
    title: 'What I focus on',
    items: [
      {
        title: 'Production RAG at a bank',
        body: 'On 永豐雲 Chat I work on knowledge-base ETL, vector retrieval, and AI service integration.',
      },
      {
        title: 'Async FastAPI and SSE',
        body: 'Asynchronous APIs and streaming responses for long-running jobs and generated replies.',
      },
      {
        title: 'Vector search',
        body: 'MongoDB Vector Search in production work, and Qdrant Hybrid RAG (dense + BM25 with RRF) in personal projects.',
      },
      {
        title: 'ETL and background jobs',
        body: 'Document and usage-stats pipelines, plus Celery / Redis, arq, and Transactional Outbox for retries and consistency.',
      },
      {
        title: 'Docker and cloud',
        body: 'Deploy and operate on Azure and AWS. Projects also use Docker, Compose, and k3s.',
      },
      {
        title: 'End-to-end product work',
        body: 'AI Interview covers resume parsing, voice interviews, and scored reports — design, implementation, tests, and deploy.',
      },
    ],
  },
  work: {
    id: 'work',
    kicker: '03 / Work',
    title: '永豐雲 Chat',
    product: '永豐雲 Chat',
    role: 'Generative AI Engineer (backend)',
    period: 'Nov 2025 — Present',
    lead: 'I contribute to 永豐雲 Chat, a generative AI assistant used across the bank, with a focus on data ETL, the knowledge-base Q&A backend, and AI service integration.',
    bullets: [
      'RAG retrieval: contributed to MongoDB schema design and implemented Vector Search for internal-document similarity and recall, including policy Q&A. I also built agents so users can invoke tools from the conversation.',
      'Knowledge-base ETL: built a pipeline that extracts, cleans, chunks, embeds, and writes documents into MongoDB so the knowledge base can stay current.',
      'RAG evaluation: set up a RAGAS workflow using Faithfulness, Context Utilization, and Context Recall so retrieval changes can be compared quantitatively.',
      'MCP server: built an internal MCP server (similar in idea to my project Zentra) that exposes AI capabilities through a standard MCP interface so different AI clients can connect the same way, and that can be deployed in containers.',
      'Backend services: developed generative-AI APIs with Python / FastAPI, including asynchronous jobs, streaming responses, and data processing.',
      'Usage analytics: designed a scheduled multi-dimensional usage ETL (daily / monthly / cumulative, by department and feature, distinct and cumulative users) to support product and operations decisions.',
      'Operations and integration: operated the service on Azure, using logs to locate and fix production issues; helped introduce and integrate the DaVinci AI Platform, working with product, security, infrastructure, and vendors.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'MongoDB Vector Search',
      'PostgreSQL',
      'RAG',
      'RAGAS',
      'MCP',
      'SSE',
      'ETL',
      'Azure',
    ],
    diagramTitle: '永豐雲 Chat backend flow (public-level)',
    diagramCaption:
      'A public-level sketch of the data flow and responsibilities. It is not a complete internal architecture, and it does not imply I built every module alone.',
  },
  projects: {
    id: 'projects',
    kicker: '04 / Projects',
    title: 'Selected projects',
    intro: 'Four projects with public source. Together they show how I think about reliability, retrieval, agent execution, and data engineering.',
    live: 'Live product',
    source: 'Source',
    items: [
      {
        id: 'ai-interview',
        name: 'AI Interview',
        tagline: 'Voice mock-interview platform',
        description:
          'An AI interview practice product that connects resume parsing, job analysis, question generation, voice answers, and a scored report. I owned the product flow, architecture, frontend and backend, tests, and deployment.',
        bullets: [
          'Reliable long-running jobs: PostgreSQL Transactional Outbox plus arq / Redis, writing business data and the outbox in the same transaction, with dedupe keys, heartbeats, re-dispatch, and retries when the queue or a worker fails.',
          'AI and files: OpenAI STT / TTS, question generation, and structured scoring, with progress over SSE. Resumes and recordings use S3 pre-signed URLs so large files do not transit the API.',
          'Deploy: Docker Compose and k3s (two API pods with rolling updates, workers split by queue), hand-written parameterized SQL, and pytest.',
        ],
        stack: ['Python', 'FastAPI', 'asyncpg', 'PostgreSQL / pgvector', 'Redis', 'arq', 'OpenAI STT/TTS', 'S3', 'Docker', 'k3s'],
        repo: SITE.repos.aiInterview,
        diagramTitle: 'AI Interview job and data flow',
      },
      {
        id: 'insight-chat',
        name: 'Insight Chat',
        tagline: 'AI research chat for markets',
        description:
          'A market-research chat tool built around a LangGraph multi-role agent and Qdrant Hybrid RAG. It is deployed on AWS and available as a live product.',
        bullets: [
          'LangGraph agent: a Router / Tools / Analyst state graph separates tool choice from report writing. The router only sees a compact context, which limits context growth.',
          'Hybrid RAG: dense vectors plus BM25, fused with RRF, plus source dedupe and time / ticker metadata filters, so semantic queries and exact ticker matches both work.',
          'Streaming and usage: an asyncio.Queue decouples the LLM producer from the SSE consumer, so a dropped browser connection does not stop generation or persistence. Auth uses Google OIDC with JWT refresh-token rotation and reuse detection, and token quotas increment atomically.',
        ],
        stack: ['Python', 'FastAPI', 'LangGraph', 'Qdrant', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'SSE'],
        repo: SITE.repos.insightChat,
        live: SITE.insightChat,
        diagramTitle: 'Insight Chat retrieval and conversation flow',
      },
      {
        id: 'zentra',
        name: 'Zentra',
        tagline: 'Agent runtime with REST and MCP',
        description:
          'Turns containerized agents into REST APIs and MCP tools for AI apps. It is designed as a single-tenant internal tool that runs trusted code.',
        bullets: [
          'One execution path: FastAPI exposes sync and async run APIs; FastMCP serves a single streamable HTTP /mcp endpoint. REST and MCP share schema, validation, and dispatch.',
          'Traceable versions: a docker push registers the agent, pinned to an immutable image digest. Run history links the agent version and the caller.',
          'Isolated runs: Celery / Redis dispatch agents into containers that run as non-root, with a read-only root filesystem, dropped Linux capabilities, and CPU / memory / PID limits.',
        ],
        stack: ['Python', 'FastAPI', 'FastMCP', 'Celery', 'Redis', 'PostgreSQL', 'Docker', 'SSE'],
        repo: SITE.repos.zentra,
        diagramTitle: 'Zentra interfaces and runtime',
      },
      {
        id: 'stock-insight',
        name: 'Stock Insight',
        tagline: 'Filings and news data pipeline',
        description:
          'A collection, ETL, and AWS pipeline: SQS dispatches work, ECS fetches filings, data lands in staged S3 prefixes, then loads into PostgreSQL. EventBridge and Lambda handle news and Bedrock analysis.',
        bullets: [
          'Distributed ingestion with SQS / ECS for 210,000 financial-report records covering more than 1,900 companies.',
          'News and insights flow through EventBridge / Lambda and a Bedrock analysis pipeline.',
          'Deployed with Docker Swarm, an ALB, and GitHub Actions.',
        ],
        stack: ['Python', 'AWS SQS', 'ECS', 'S3', 'RDS / PostgreSQL', 'Lambda', 'EventBridge', 'Bedrock', 'Docker Swarm'],
        repo: SITE.repos.stockInsight,
        diagramTitle: 'Stock Insight data pipeline',
      },
    ],
  },
  stack: {
    id: 'stack',
    kicker: '05 / Stack',
    title: 'Tech stack',
    groups: [
      {
        name: 'Backend',
        items: ['Python', 'FastAPI', 'RESTful API', 'Async I/O (asyncio, asyncpg)', 'SSE', 'JWT / OAuth (Google OIDC)', 'pytest'],
      },
      {
        name: 'Generative AI',
        items: ['RAG (dense + BM25, RRF)', 'LangGraph', 'MCP (FastMCP)', 'OpenAI API', 'LiteLLM', 'RAGAS', 'Prompt / context design'],
      },
      {
        name: 'Data and retrieval',
        items: ['MongoDB (schema, indexes, Vector Search)', 'PostgreSQL (indexes, query tuning, pgvector)', 'Qdrant', 'Redis', 'MySQL'],
      },
      {
        name: 'Jobs and data engineering',
        items: ['ETL pipelines', 'Celery', 'arq', 'Transactional Outbox', 'AWS Lambda / EventBridge / SQS / ECS / S3', 'Azure Functions'],
      },
      {
        name: 'Cloud / DevOps',
        items: ['Azure (App Service, Functions)', 'AWS (EC2, RDS, S3, ALB, WAF, Route 53, CloudWatch, IAM)', 'Docker', 'Compose', 'Docker Swarm', 'k3s', 'Nginx', 'GitHub Actions'],
      },
    ],
  },
  experience: {
    id: 'experience',
    kicker: '06 / Experience',
    title: 'Experience and education',
    items: [
      {
        role: 'Generative AI Engineer (backend)',
        org: 'SinoPac Bank',
        period: 'Nov 2025 — Present',
        location: 'Songshan, Taipei',
        summary:
          'Contributing to 永豐雲 Chat, the bank-wide generative AI assistant, with a focus on data ETL, the knowledge-base Q&A backend, and AI service integration. Details are in the work case above.',
        bullets: [],
        stack: ['Python', 'FastAPI', 'MongoDB', 'RAG', 'MCP', 'SSE', 'Azure'],
      },
      {
        role: 'Software and Firmware Test Engineer',
        org: 'CNet Technology',
        period: 'May 2022 — Mar 2025',
        location: 'Neihu, Taipei',
        summary:
          'Almost three years testing networking equipment, with a focus on reproduction, packet analysis, and cross-team delivery. I treat this as a reliability and debugging foundation for backend work.',
        bullets: [
          'Ran functional, performance, and packet-transport tests on switches with Spirent TestCenter, SmartBits, and Ixia, and used Wireshark to capture, analyze, and reproduce abnormal traffic.',
          'Located network, packet-processing, and device-behavior issues against the product spec, reproduced hardware and software problems with R&D, and verified fixes.',
          'Handled customer support cases, reproduced field issues, coordinated bug fixes and beta code with R&D, and shared test results, risk, and timing so products could ship on plan.',
        ],
        stack: ['Wireshark', 'Spirent TestCenter', 'SmartBits', 'Ixia'],
      },
      {
        role: 'Student',
        org: 'WeHelp Bootcamp',
        period: 'Apr 2024 — Oct 2024',
        summary:
          'A 40–50 hour-per-week software training program. In six weeks I built Taipei Day Trip, a full-stack travel e-commerce site, with FastAPI, MySQL, TapPay, and AWS.',
        bullets: [],
        stack: ['FastAPI', 'MySQL', 'TapPay', 'AWS'],
      },
      {
        role: 'B.S., Industrial and Systems Engineering',
        org: 'Chung Yuan Christian University',
        period: 'Sep 2017 — Jan 2022',
        summary: 'Bachelor of Science in Industrial and Systems Engineering.',
        bullets: [],
      },
    ],
  },
  contact: {
    id: 'contact',
    kicker: '07 / Contact',
    title: 'Get in touch',
    body: 'I am looking for AI backend or Python backend roles in Taipei, New Taipei, Taoyuan, or remote. If you would like a resume or want to talk, email is the best way to reach me.',
    emailCta: 'Email me',
  },
};

export const contentByLocale: Record<Locale, Content> = {
  'zh-Hant': zh,
  en,
};
