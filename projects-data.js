window.PROJECTS = {
  "cummins-india": {
    title: "Cummins | Enterprise Engine Information & Analytics",
    subtitle: "Explore, visualize, and analyze engine-related information",
    tags: ["Current", "Enterprise", "Azure", "Databricks"],
    overview:
      "Contributing to the development of an enterprise application that enables users to explore, visualize, and analyze engine-related information. Multiple data sources are integrated through a centralized data lake to support consolidated engine data access and analysis, with Databricks for data management and Microsoft Azure for application development, cloud infrastructure, and data storage.",
    architecture: [
      "Application layer — engine information presentation & analysis UI",
      "Azure cloud — app development, infrastructure, and hosting",
      "Databricks — data management and analytics processing",
      "Centralized Data Lake — consolidated multi-source engine data",
      "Cloud data storage — persistent enterprise datasets",
    ],
    flow: [
      "Engine-related data lands from multiple source systems",
      "Sources are integrated into a centralized data lake",
      "Databricks manages and prepares data for analysis",
      "Azure-hosted application surfaces explore / visualize / analyze workflows",
      "Features move through Stage → Release → Production validation and release",
    ],
    engineering: [
      "Contributing to an enterprise app for exploring, visualizing, and analyzing engine information.",
      "Working with multiple data sources integrated through a centralized data lake for consolidated access and analysis.",
      "Utilizing Databricks for data management and Microsoft Azure for application development, cloud infrastructure, and data storage.",
      "Developing application functionality to present engine information and support data-driven analysis.",
      "Working across Stage, Release, and Production environments for environment-specific development, validation, and release workflows.",
      "Collaborating on application development, data integration, and deployment within an enterprise cloud environment.",
    ],
    stack: [
      "Microsoft Azure",
      "Azure-based Development",
      "Databricks",
      "Data Lake",
      "Cloud Data Storage",
      "Enterprise Application Development",
    ],
    decisions: [
      "Centralize multi-source engine data in a data lake for consolidated analysis.",
      "Separate data management (Databricks) from application delivery (Azure) for clearer ownership.",
      "Promote through Stage / Release / Production to keep validation and release controlled.",
    ],
  },

  "tata-engage": {
    title: "Tata Engage",
    subtitle: "Enterprise volunteering & social-impact platform",
    tags: ["Live", "MERN", "Enterprise"],
    link: "https://tataengage.com/",
    linkLabel: "Visit tataengage.com",
    overview:
      "Full-stack MERN delivery for Tata’s volunteering platform used across Tata companies. Volunteers discover opportunities, register, and participate in programmes such as Tata Volunteering Week and skill-based ProEngage.",
    architecture: [
      "React UI (volunteer discovery, auth, filters)",
      "REST API layer (Node.js / Express)",
      "Business services (opportunities, registration, programmes)",
      "MongoDB (volunteer + opportunity records)",
    ],
    flow: [
      "Volunteer opens discovery UI",
      "UI calls REST endpoints with company / location / cause / date filters",
      "API validates request and queries MongoDB",
      "Results render as opportunity cards and programme surfaces",
      "Registration / login flows write volunteer records via API",
    ],
    engineering: [
      "Owned volunteer-facing UI and Node/Express REST APIs (both sides of MERN).",
      "Implemented opportunity listing workflows with multi-dimensional filters.",
      "Designed MongoDB data flows for volunteers and opportunities.",
      "Built responsive programme surfaces for TVW and ProEngage.",
      "Separated presentation, API contracts, and persistence so programme features could ship without rewriting the core listing path.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
    decisions: [
      "REST over a monolithic page model so UI and API could evolve independently.",
      "Filter composition on the API to keep listing logic consistent across programme surfaces.",
      "Responsive-first UI for employee/family/retiree audiences on mixed devices.",
    ],
  },

  "thinkvisual": {
    title: "ThinkVisual.ai",
    subtitle: "AI-powered visual content automation",
    tags: ["Live", "AI", "Full-Stack"],
    link: "https://thinkvisual.ai/",
    linkLabel: "Visit thinkvisual.ai",
    overview:
      "AI visual content platform where users upload media, trigger processing jobs, track status, and review outputs. Engineering focus is the frontend-to-backend AI job workflow—not just static UI screens.",
    architecture: [
      "Next.js / React client (upload, preview, status, results)",
      "API / orchestration layer (Node.js / Express)",
      "AI processing integrations (image / video APIs)",
      "MySQL job + asset metadata",
      "AWS S3 object storage · EC2 hosting",
    ],
    flow: [
      "User uploads image/video from the React/Next UI",
      "Client creates a processing job via API and stores metadata",
      "Media object lands in cloud storage (S3)",
      "Backend triggers AI processing and records job state",
      "UI polls / refreshes status until result assets are ready",
      "Result preview and workflow dashboard surface completed outputs",
    ],
    engineering: [
      "Designed frontend-to-backend workflows for AI image/video processing jobs.",
      "Implemented upload → preview → processing-status → result visualization path.",
      "Built reusable components for media intake and job tracking.",
      "Integrated AI-powered APIs for background removal, retouching, and editing flows.",
      "Applied lazy loading and component-level optimization to keep media-heavy screens responsive.",
    ],
    stack: ["React.js", "Next.js", "Node.js", "Express.js", "MySQL", "AWS S3", "AWS EC2", "Tailwind CSS"],
    decisions: [
      "Treat AI work as async jobs with explicit status rather than blocking UI requests.",
      "Separate asset storage (S3) from relational job metadata (MySQL).",
      "Reuse upload/status components across multiple AI feature surfaces.",
    ],
  },

  "avetta": {
    title: "Avetta Workflow Intelligence",
    subtitle: "Workflow monitoring & compliance automation",
    tags: ["Enterprise", "Automation"],
    overview:
      "Workflow intelligence layer that monitors operational processes, normalizes multi-API data, and applies business/compliance rules through dashboards and automation.",
    architecture: [
      "React monitoring dashboards",
      "API aggregation / normalization layer",
      "Rules & compliance engine",
      "Operational data stores / source systems",
    ],
    flow: [
      "Source systems emit operational events via APIs",
      "Aggregation layer normalizes heterogeneous payloads",
      "Rules engine evaluates compliance / workflow conditions",
      "Dashboard surfaces exceptions, status, and actions",
      "Automation reduces manual follow-ups on repeating paths",
    ],
    engineering: [
      "Built workflow monitoring UI for operators tracking process health.",
      "Integrated and normalized multiple external APIs into a consistent view model.",
      "Encoded business-rule / compliance checks into automation paths.",
      "Focused on reducing manual operational effort (~60%) and improving processing efficiency (~40%).",
    ],
    stack: ["React.js", "REST APIs", "Dashboard architecture", "Rules-driven automation"],
    decisions: [
      "Normalize once, render many — keep dashboards on a stable view model.",
      "Push repetitive compliance checks into rules instead of ad-hoc UI logic.",
    ],
    impact: ["~60% less manual operational effort", "~40% better workflow processing efficiency"],
  },

  "3d-product": {
    title: "Interactive 3D Product Experience",
    subtitle: "Motion + WebGL product storytelling",
    tags: ["Frontend", "3D"],
    overview:
      "Interactive product experience combining React UI orchestration with GSAP timelines and Three.js scenes for immersive storytelling.",
    architecture: [
      "React application shell",
      "GSAP timeline / scroll orchestration",
      "Three.js scene graph & materials",
      "Asset pipeline (models / textures)",
    ],
    flow: [
      "User enters experience; React mounts scene containers",
      "GSAP drives camera / UI transitions against scroll or interaction",
      "Three.js renders product meshes and lighting",
      "Interaction handlers sync UI state with scene state",
    ],
    engineering: [
      "Composed React-controlled 3D scenes rather than a disconnected demo page.",
      "Synchronized motion timelines with WebGL state for coherent storytelling.",
      "Optimized asset loading and render loops for browser performance.",
    ],
    stack: ["React.js", "GSAP", "Three.js", "JavaScript"],
    decisions: [
      "Keep scene ownership in React so product content stays maintainable.",
      "Use GSAP as the orchestration layer over raw rAF animation sprawl.",
    ],
  },

  "society-os": {
    title: "Society OS",
    subtitle: "Multi-tenant society operating system",
    tags: ["Platform", "SaaS", "RBAC"],
    overview:
      "Multi-tenant SaaS OS for residential societies spanning core tenancy, operations, marketplace, AI assistance, billing, and compliance. Delivered across phased modules with shared auth and audit foundations.",
    architecture: [
      "Web clients (resident / admin / vendor / staff portals)",
      "API gateway + Node services",
      "Tenancy · Auth · RBAC · Audit core",
      "Domain modules (maintenance, visitors, accounting, marketplace…)",
      "MongoDB + realtime (Socket) channels",
    ],
    flow: [
      "Tenant context resolved from auth/session",
      "RBAC gates module actions per role",
      "Domain APIs mutate tenant-scoped collections",
      "Socket channels push operational updates",
      "Audit log records sensitive admin actions",
    ],
    engineering: [
      "Designed multi-tenant boundaries so societies stay data-isolated.",
      "Implemented RBAC + audit as platform primitives reused by later phases.",
      "Shipped phased domains: MVP ops → marketplace → AI/security → finance/compliance → portals.",
      "Added realtime updates for operational surfaces (notices, complaints, visitors).",
    ],
    stack: ["Node.js", "React", "MongoDB", "Socket.io", "RBAC", "SaaS billing patterns"],
    decisions: [
      "Core tenancy/RBAC before feature sprawl — modules plug into shared security.",
      "Phase delivery so each release remains demoable and testable.",
      "Realtime only where operators need live state; keep CRUD APIs as source of truth.",
    ],
  },

  "gram-panchayat": {
    title: "Smart Digital Gram Panchayat",
    subtitle: "Village operating system",
    tags: ["Platform", "GovTech"],
    overview:
      "MERN village OS for citizen services — grievances, schemes, certificates, finance transparency, Gram Sabha, and IoT water monitoring — with secure-core-js hardening and Socket.io realtime.",
    architecture: [
      "Citizen / officer / admin web clients",
      "Express API + role middleware",
      "secure-core-js security utilities",
      "MongoDB domain data (+ fallback path)",
      "Socket.io realtime (IoT / updates)",
    ],
    flow: [
      "Citizen submits grievance or scheme application",
      "API authenticates role and validates payload",
      "Workflow moves request through assign → resolve states",
      "Officers monitor KPIs and IoT water tank feeds",
      "Public transparency surfaces expose projects and finance views",
    ],
    engineering: [
      "Built role-based portals for citizen, officer, and admin journeys.",
      "Implemented grievance and scheme workflows with explicit state transitions.",
      "Integrated secure-core-js for security helpers across the API boundary.",
      "Added Socket-backed IoT monitoring for water tank telemetry.",
      "Supported graceful fallback data when MongoDB is unavailable for demos/reviews.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Socket.io", "secure-core-js"],
    decisions: [
      "Workflow state machines for grievances/certificates instead of free-form status strings.",
      "Security helpers centralized via package rather than one-off middleware copies.",
    ],
  },

  "simply-sundar": {
    title: "Simply Sundar OS",
    subtitle: "Fashion brand operating platform",
    tags: ["Platform", "Commerce"],
    overview:
      "Brand OS covering PLM, materials, production, inventory, B2B wholesale, D2C shop, and OMS — with studio, shop, and wholesale surfaces on a shared backend.",
    architecture: [
      "Studio app (PLM / production / inventory)",
      "D2C shopfront",
      "B2B wholesale portal",
      "Shared API + OMS services",
      "Inventory / materials data model",
    ],
    flow: [
      "Materials and styles defined in studio / PLM",
      "Production and size-run stock update inventory",
      "Shop and wholesale channels read availability",
      "Orders flow into OMS for fulfillment coordination",
    ],
    engineering: [
      "Separated studio, shop, and wholesale clients against one operational API.",
      "Modeled materials, size-runs, and inventory as first-class entities.",
      "Seeded owner workflows so first login lands in a usable brand context.",
    ],
    stack: ["MERN", "OMS", "Inventory", "B2B + D2C channels"],
    decisions: [
      "One inventory source of truth feeding multiple sales channels.",
      "Role-aware studio entry so operations and selling stay separated.",
    ],
  },

  "universal-auth": {
    title: "Universal Auth",
    subtitle: "Product-agnostic identity service",
    tags: ["Platform", "Auth", "Security"],
    overview:
      "Central identity service for multiple products: registration, email/mobile OTP, password auth, rotating refresh tokens, per-app access grants, and audit logging.",
    architecture: [
      "Client apps (ERP, pharmacy, fitness…)",
      "Auth API (register / OTP / login / refresh)",
      "Session + refresh token store",
      "user_app_access grants",
      "Audit log (auth events)",
    ],
    flow: [
      "App redirects user to Universal Auth flows",
      "Email OTP verifies pending account (SMS optional)",
      "Access JWT issued; refresh token rotated",
      "App checks user_app_access before authorizing features",
      "Auth events written to audit retention window",
    ],
    engineering: [
      "Designed product-agnostic auth so each app stays isolated via access rows.",
      "Implemented email OTP with provider fallback patterns; SMS gated behind provider config.",
      "Used HttpOnly cookies + JSON token modes for flexible clients.",
      "Added rotating refresh tokens and 180-day auth audit retention.",
    ],
    stack: ["Node.js", "JWT", "OTP (Resend/Brevo/Twilio)", "Refresh tokens", "Audit"],
    decisions: [
      "Identity is shared; authorization is app-scoped — prevents cross-product privilege bleed.",
      "Fail closed when SMS provider is unset rather than silently claiming mobile OTP works.",
    ],
  },

  "medicare": {
    title: "MediCare / Medical Store Manager",
    subtitle: "Offline-first pharmacy operations",
    tags: ["Mobile", "React Native", "RBAC"],
    overview:
      "Pharmacy management application for inventory/batches, POS billing, tax/discounts, invoices, low-stock and near-expiry alerts, deliveries, and supplier coordination — with offline-first SQLite and role portals.",
    architecture: [
      "React Native / Expo client shells",
      "Role portals (admin / shop / delivery)",
      "SQLite local store (offline-first)",
      "Domain services (inventory, POS, reports)",
      "Optional cloud sync layer",
    ],
    flow: [
      "Shop user bills a sale against local batch inventory",
      "Stock decrements transactionally in SQLite",
      "Alerts fire for low-stock / near-expiry thresholds",
      "Delivery portal assigns and tracks home deliveries",
      "When online, sync reconciles eligible records to cloud",
    ],
    engineering: [
      "Implemented offline-capable POS and inventory on device-local SQLite.",
      "Designed batch-aware stock so expiry and lot tracking stay accurate at billing time.",
      "Built RBAC portals so admin, cashier, and delivery roles only see allowed menus.",
      "Added operational alerts and reporting for sales, purchase, stock, and profit views.",
      "Kept sync optional so shops can operate without constant connectivity.",
    ],
    stack: ["React Native", "Expo Router", "SQLite", "RBAC", "Offline-first sync"],
    decisions: [
      "Local-first writes for billing reliability; sync is secondary.",
      "Role-separated navigators instead of hiding buttons in one mega-UI.",
      "Batch/expiry as inventory primitives — not afterthought fields.",
    ],
  },

  "giftos": {
    title: "GiftOS / Global Gift Commerce",
    subtitle: "Gift commerce platform scaffold",
    tags: ["Commerce", "NestJS", "Next.js"],
    overview:
      "Phase-1 gift commerce system with NestJS API, Next.js storefront, Smart Gift Finder flows, and MongoDB — with dummy-data fallback for UI review when the database is unavailable.",
    architecture: [
      "Next.js storefront (browse, finder, cart)",
      "NestJS API (catalog, recommendations, orders)",
      "MongoDB persistence",
      "Dummy-data provider fallback",
    ],
    flow: [
      "Shopper uses Smart Gift Finder → recommendations",
      "Storefront calls NestJS catalog/recommendation APIs",
      "API reads MongoDB or falls back to dummy dataset",
      "Cart → checkout path prepares order payloads for OMS integration",
    ],
    engineering: [
      "Split API and web into independently runnable apps.",
      "Added USE_DUMMY_DATA / unavailable-DB fallback so UI review never blocks on Mongo.",
      "Modeled end-to-end gifting UX: finder → PDP → cart → checkout → tracking.",
    ],
    stack: ["NestJS", "Next.js", "MongoDB", "Mongoose", "Tailwind CSS"],
    decisions: [
      "Fallback data provider keeps design/QA unblocked.",
      "NestJS modules mirror commerce domains for later payment/fulfillment hooks.",
    ],
  },

  "astrosutra": {
    title: "AstroSutra AI / AstroOS",
    subtitle: "Auditable Vedic astrology operating system",
    tags: ["AI", "Explainable", "FastAPI"],
    overview:
      "Not a free-form horoscope chatbot. Pipeline is Astronomy → Chart → Rule Engine → Evidence → AI Explanation → Report/Audit. AI only explains matched classical evidence — it never invents predictions.",
    architecture: [
      "Frontend explain / report UI",
      "FastAPI AstroOS API",
      "Astronomy + chart computation",
      "YAML rule packs (yogas, career, marriage…)",
      "Evidence engine + classical knowledge excerpts",
      "AI explanation layer (constrained)",
    ],
    flow: [
      "Birth data → astronomy/chart services",
      "Rule engine evaluates YAML rule packs against chart facts",
      "Evidence engine attaches classical source references",
      "AI layer explains only matched evidence + rules",
      "Confidence + audit trail returned with the report",
    ],
    engineering: [
      "Enforced non-negotiable rule: AI cannot fabricate predictions without evidence.",
      "Separated deterministic rule matching from LLM explanation.",
      "Stored classical excerpts and rule packs as versionable knowledge assets.",
      "Exposed explainability UI so users can inspect why a result appeared.",
    ],
    stack: ["FastAPI", "Python", "YAML rules", "Evidence engine", "Explainable AI"],
    decisions: [
      "Deterministic core + constrained LLM — reverse of ‘LLM first’ astrology apps.",
      "Auditability as a first-class output, not a log afterthought.",
    ],
  },

  "reel-ai": {
    title: "Reel AI",
    subtitle: "Beat-synced reel generation pipeline",
    tags: ["AI", "Video", "Workers"],
    overview:
      "Upload long clips + a track; the system finds hook-worthy moments, frames for mobile, lets users edit the timeline, then exports beat-synced reels via FFmpeg workers.",
    architecture: [
      "Web editor (timeline / preview)",
      "API service",
      "Worker queue (Redis)",
      "Audio analysis service (Python)",
      "FFmpeg export workers",
      "Postgres + object storage (MinIO)",
    ],
    flow: [
      "User uploads footage + audio",
      "Audio service extracts beat / energy signals",
      "API schedules analysis + cut suggestions",
      "Editor loads suggested timeline for human refinement",
      "Export job runs in FFmpeg worker; result stored for download",
    ],
    engineering: [
      "Split interactive editing from heavy media processing via workers.",
      "Used Redis-backed jobs so exports don’t block the API.",
      "Built phone-first framing and hook-open timeline defaults.",
      "Persisted project state in Postgres with media in object storage.",
    ],
    stack: ["Node.js", "Postgres", "Redis", "FFmpeg", "Python audio service", "MinIO"],
    decisions: [
      "Human-in-the-loop timeline before export — automation proposes, user confirms.",
      "Containerize media tooling so local/dev and worker environments match.",
    ],
  },

  "ai-stylist": {
    title: "AI Personal Stylist",
    subtitle: "Wardrobe → occasion → outfit recommendations",
    tags: ["AI", "Fashion", "Vision"],
    overview:
      "Users upload clothes, pick an occasion or anchor item, and receive outfit suggestions from their own wardrobe. Monorepo splits web, API, and vision services.",
    architecture: [
      "Next.js web app",
      "NestJS API + MongoDB",
      "FastAPI vision service (color / attributes)",
      "Shared ranker (@stylist/shared)",
    ],
    flow: [
      "User uploads garment photos",
      "Vision service extracts color/attributes",
      "Items stored against wardrobe profile",
      "Occasion request → ranker scores compatible combinations",
      "Web UI presents top outfit recommendations",
    ],
    engineering: [
      "Separated vision inference from product API for independent scaling.",
      "Shared ranking package keeps scoring logic consistent across services.",
      "Modeled wardrobe items as structured attributes, not only raw images.",
    ],
    stack: ["Next.js", "NestJS", "FastAPI", "MongoDB", "Pillow / vision"],
    decisions: [
      "Attribute extraction before LLM-style fashion fluff — recommendations stay grounded in owned items.",
      "Monorepo boundaries mirror deployable services.",
    ],
  },

  "job-assistant": {
    title: "Personal Job Assistant",
    subtitle: "Score → decide → auto-apply with guardrails",
    tags: ["AI", "Automation", "Python"],
    overview:
      "Local automation agent that searches LinkedIn, scores jobs against a profile, and applies via Easy Apply or company ATS (Greenhouse/Lever/Ashby) under daily caps, pause switches, and QA caches.",
    architecture: [
      "Dashboard (FastAPI app UI)",
      "Scheduler (APScheduler)",
      "Scoring engine (rules + optional LLM)",
      "Playwright browser automation",
      "ATS adapters + QA answer cache",
      "SQLite / local repository",
    ],
    flow: [
      "Scheduler or manual run triggers search",
      "Jobs deduped and scored against profile/resume",
      "If above threshold and under daily cap → apply path",
      "Easy Apply or ATS adapter fills forms using cached answers",
      "Unknown required fields skip; CAPTCHA paths pause or exclude company",
      "Run history visible on dashboard",
    ],
    engineering: [
      "Built explicit guardrails: starts paused, daily cap, random delays, skip-unknown fields.",
      "Separated LinkedIn Easy Apply from external ATS adapters with a generic form fallback.",
      "Cached screening Q&A to avoid re-asking identical questions.",
      "Auto-pause on account-level CAPTCHA / repeated login failures.",
    ],
    stack: ["Python", "FastAPI", "Playwright", "APScheduler", "Optional OpenAI scoring"],
    decisions: [
      "Fail safe (skip/pause) over aggressive applying.",
      "Local-first tool — credentials and session state stay on the operator machine.",
    ],
  },

  "stock-analytics": {
    title: "Stock Market Analytics",
    subtitle: "Python market-data API platform",
    tags: ["Python", "FastAPI", "Data"],
    overview:
      "FastAPI services for market-data ingestion, transformation, analytics endpoints, and MySQL persistence with validation and error handling.",
    architecture: [
      "API clients / consumers",
      "FastAPI route layer",
      "Ingestion + transform pipelines",
      "Analytics services",
      "MySQL storage",
    ],
    flow: [
      "Ingestion pulls or receives market feeds",
      "Transform/validate stage cleans records",
      "Analytics endpoints query persisted datasets",
      "Errors surfaced with explicit validation responses",
    ],
    engineering: [
      "Designed REST APIs in FastAPI for processing and analytics workloads.",
      "Implemented ingestion → transform → report workflows.",
      "Persisted structured market data in MySQL with validation gates.",
    ],
    stack: ["Python", "FastAPI", "MySQL", "pandas / data tooling"],
    decisions: [
      "Validate at the boundary before analytics reads dirty data.",
      "Keep ingestion pipelines separable from query endpoints.",
    ],
  },

  "secure-core-js": {
    title: "secure-core-js",
    subtitle: "Published JavaScript security toolkit",
    tags: ["Open Source", "Security", "npm"],
    link: "https://www.npmjs.com/package/secure-core-js",
    linkLabel: "View on npm",
    overview:
      "Reusable JS/TS security package: authenticated AES, scrypt passwords, phishing scores, CSRF, RBAC, rate limiting, and Express/Next middleware. Fail-closed APIs; reduces risk without claiming 100% safety.",
    architecture: [
      "Public package API (JS/TS)",
      "Crypto & password utilities",
      "Web security helpers (CSRF, sanitizer, rate limit)",
      "AuthZ helpers (RBAC, tokens, audit)",
      "Framework middleware (Express / Next)",
    ],
    flow: [
      "App installs secure-core-js from npm",
      "Developer wires encryption/password/RBAC helpers via package interfaces",
      "Middleware hooks protect routes (CSRF, rate limit, auth checks)",
      "Misconfiguration fails closed where APIs are designed to do so",
    ],
    engineering: [
      "Designed reusable interfaces so security utilities aren’t copy-pasted per repo.",
      "Published to npm for cross-project integration.",
      "Removed features that created false confidence (trust-rule driven API design).",
      "Documented environment-key requirements (32+ char encryption keys).",
    ],
    stack: ["TypeScript", "Node.js", "npm", "Express / Next middleware"],
    decisions: [
      "Fail-closed defaults beat optimistic ‘secure by default’ marketing.",
      "Package boundary forces clearer security API design than in-app utils folders.",
    ],
  },

  "nityabhakti": {
    title: "NityaBhakti",
    subtitle: "Static bilingual hymn reading site",
    tags: ["Content", "Next.js", "SEO"],
    overview:
      "Static Next.js export of Chalisa, stotras, and aartis with Devanagari recitation text and English navigation — built for Cloudflare Pages with sitemap/robots and link integrity checks.",
    architecture: [
      "Next.js content routes",
      "Static HTML export (out/)",
      "SEO layer (canonical, sitemap, robots)",
      "Cloudflare Pages hosting",
    ],
    flow: [
      "Content authored as routes/pages",
      "Build emits static out/ and validates internal links",
      "CDN serves pages globally",
      "Search consoles consume sitemap",
    ],
    engineering: [
      "Chose static export for free, fast hosting without a runtime DB.",
      "Added post-build link checks to prevent broken internal navigation.",
      "Configured canonical URLs via environment for correct SEO indexing.",
    ],
    stack: ["Next.js", "Static export", "Cloudflare Pages"],
    decisions: [
      "Static > dynamic for sacred text reading performance and cost.",
      "Bilingual IA so search works in both scripts.",
    ],
  },

  "vaidik": {
    title: "SCT Vaidik",
    subtitle: "Digital agriculture platform",
    tags: ["Brand", "Agriculture", "AI assistant"],
    overview:
      "Digital agriculture ecosystem for SCT Vedic — farmer tools, product promotion, leads, and trust — with bilingual Marathi/English UI and an optional Gemini-powered assistant.",
    architecture: [
      "Next.js bilingual UI",
      "Marketing + tools routes",
      "Lead capture flows",
      "Optional Gemini AI assistant",
      "Weather advisory integration hooks",
    ],
    flow: [
      "Visitor browses bilingual content / tools",
      "Assistant answers agriculture queries (Gemini or rule fallback)",
      "Lead forms capture interest for follow-up",
    ],
    engineering: [
      "Built Marathi + English UI with Devanagari-capable typography.",
      "Added AI assistant with rule-engine fallback when API keys are absent.",
      "Structured pages around credibility and farmer utility, not brochure-only layout.",
    ],
    stack: ["Next.js", "React", "Tailwind", "Gemini (optional)", "i18n"],
    decisions: [
      "Graceful AI degradation keeps the site useful offline of LLM keys.",
      "Bilingual first — not an English site with a language toggle afterthought.",
    ],
  },

  "kamal": {
    title: "Kamal Industries",
    subtitle: "Industrial / ERP web platform",
    tags: ["ERP", "Next.js", "Roles"],
    overview:
      "Next.js industrial platform with role-based order flows and documented architecture for ongoing ERP expansion (roles, APIs, order lifecycle).",
    architecture: [
      "Next.js app router UI",
      "Role-aware modules",
      "Order / API layer",
      "Architecture docs (ACHIEVED / ERP plan)",
    ],
    flow: [
      "User authenticates into a role context",
      "Role gates available order and ops actions",
      "APIs persist order lifecycle transitions",
      "Docs track achieved vs planned ERP modules",
    ],
    engineering: [
      "Documented architecture before unbounded feature growth.",
      "Implemented role-based order flows as the spine for ERP expansion.",
      "Separated achieved delivery from to-be ERP plan for honest scoping.",
    ],
    stack: ["Next.js", "Role-based APIs", "ERP domain modeling"],
    decisions: [
      "Architecture docs as living contracts — features must fit the order flow model.",
    ],
  },
};
