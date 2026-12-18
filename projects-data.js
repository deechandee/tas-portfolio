/* ==========================================================================
   TAS PORTFOLIO - PRODUCT CATALOG & TECHNICAL ARCHITECTURE DATA
   Includes: TaxSir.lk + Verified GitHub Portfolio (@deechandee, excl. ad-sl-today)
   Order: TaxSir.lk featured #01; AiGate Academy placed last (#08)
   ========================================================================== */

window.TAS_CATEGORIES = [
  {
    id: 'all',
    label: 'All Products',
    shortLabel: 'ALL'
  },
  {
    id: 'website',
    label: 'Website',
    shortLabel: 'WEBSITE',
    tagline: 'High-converting luxury storefronts, bilingual corporate platforms & editorial web experiences.'
  },
  {
    id: 'apps',
    label: 'Apps',
    shortLabel: 'APPS',
    tagline: 'Full-stack interactive web applications, map-driven products, dashboards & mobile-ready APIs.'
  },
  {
    id: 'automations',
    label: 'Automations',
    shortLabel: 'AUTOMATIONS',
    tagline: 'Autonomous trading signal engines, Telegram bot workflows, PDF pipelines & CI/CD systems.'
  },
  {
    id: 'systems',
    label: 'Systems',
    shortLabel: 'SYSTEMS',
    tagline: 'Production LMS platforms, RBAC admin suites, live pricing engines & e-commerce infrastructure.'
  },
  {
    id: 'ai-video-creation',
    label: 'AI Video Creation',
    shortLabel: 'AI VIDEO CREATION',
    tagline: 'Personalized AI video greeting platforms, generative creator pipelines & Sinhala AI video workflows.'
  },
  {
    id: 'social-media',
    label: 'Social Media',
    shortLabel: 'SOCIAL MEDIA',
    tagline: 'Facebook & TikTok monetization academies, creator ecosystems & community video hubs.'
  },
  {
    id: 'seo',
    label: 'SEO',
    shortLabel: 'SEO',
    tagline: 'Technical search architecture, automated XML sitemaps, schema markup & organic ranking moats.'
  },
  {
    id: 'geo',
    label: 'GEO',
    shortLabel: 'GEO',
    tagline: 'Generative Engine Optimization & multi-region localized search dominance (Dubai, UAE, Sri Lanka).'
  }
];

window.TAS_PRODUCTS = [
  {
    id: 'taxsir-lk',
    number: '01',
    title: 'TaxSir.lk',
    subtitle: 'Sri Lanka’s Trilingual Income Tax Assistant & RAMIS Filing PWA',
    year: '2026',
    status: 'LIVE SITE',
    visibility: 'live',
    image: 'assets/project-taxsir.png',
    fallbackImage: 'neural_optimization.png',
    liveUrl: 'https://taxsir.lk',
    liveLabel: 'VISIT TAXSIR.LK ↗',
    githubUrl: null,
    badgeNote: '🇱🇰 LIVE PRODUCTION PWA',
    categories: ['website', 'apps', 'systems', 'seo', 'geo'],
    summary:
      'Production trilingual (සිංහල / தமிழ் / English) income tax platform for Sri Lanka featuring a 2-minute filing eligibility checker, slab tax calculator, RAMIS self-filing guide, and live gazettes hub.',
    highlights: [
      'Interactive 2-minute filing eligibility assessment explaining exact Sri Lankan IRD rules and exemptions in Sinhala, Tamil, and English.',
      'Real-time Income Tax Slab Calculator breaking down tax payable by bracket, deductions already paid, and remaining balance or refund.',
      'Screen-by-screen IRD RAMIS self-filing walkthrough, personalized document checklist, live Tax Calendar, and curated Tax Gazettes & IRD Notices feed.',
      'Engineered on Next.js with Turbopack, installable Progressive Web App (PWA) manifest, and regional `hreflang` (`si_LK`, `ta_LK`, `en_LK`) SEO & GEO architecture.'
    ],
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Turbopack',
      'Tailwind CSS',
      'PWA Manifest',
      'i18n (SI / TA / EN)',
      'Tax Slab Engine',
      'Technical SEO',
      'GEO (hreflang LK)'
    ],
    architecture: {
      frontend: ['Next.js (App Router)', 'React', 'TypeScript', 'Turbopack', 'Tailwind CSS', 'Installable PWA'],
      backend: ['Rule-Based Tax Eligibility Engine', 'Sri Lanka Tax Slab Calculator', 'Gazette & IRD Notice Publishing System'],
      dataAndOps: ['Trilingual i18n (SI / TA / EN)', 'hreflang SEO & GEO', 'Custom OpenGraph Generator', 'Live .lk Production Hosting']
    }
  },
  {
    id: 'alrnan-website',
    number: '02',
    title: 'ALRNAN Gold & Silver',
    subtitle: 'Bilingual EN/AR Bullion Storefront, Live Pricing & Mobile API',
    year: '2026',
    status: 'LIVE DEMO',
    visibility: 'public',
    image: 'assets/project-alrnan.png',
    fallbackImage: 'silicon_brand.png',
    liveUrl: 'https://deechandee.github.io/alrnan-website/',
    githubUrl: 'https://github.com/deechandee/alrnan-website',
    categories: ['website', 'systems', 'apps', 'seo', 'geo'],
    summary:
      'Luxury bilingual (English / Arabic RTL) precious metals bullion platform for Dubai’s ALRNAN Gold & Silver Trading LLC with real-time price streaming and RBAC admin.',
    highlights: [
      'Bilingual English & Arabic (RTL) storefront showcasing gold bars, coins, and collectibles with custom i18n build tooling.',
      'Real-time gold & silver spot price streaming engine synced across web storefront, checkout cart, and mobile API endpoints.',
      'Server-side Role-Based Access Control (SUPERADMIN, ADMIN, EDITOR, ORDER_MANAGER) backed by Prisma ORM & MySQL 8.',
      'Documented Mobile REST API suite with automated E2E API test coverage and secure media upload handling.'
    ],
    techStack: [
      'HTML5',
      'Tailwind CSS',
      'JavaScript',
      'Node.js',
      'Express',
      'Prisma ORM',
      'MySQL 8',
      'i18n (EN/AR)',
      'Live Price Stream',
      'Mobile REST API'
    ],
    architecture: {
      frontend: ['Semantic HTML5', 'Tailwind CSS', 'Vanilla JS', 'Bilingual EN/AR RTL Engine', 'Interactive Cart & Checkout'],
      backend: ['Node.js', 'Express', 'Prisma ORM', 'Bcrypt & httpOnly Cookies', 'Real-Time Price Stream'],
      dataAndOps: ['MySQL 8', 'RBAC Permissions', 'Mobile API E2E Tests', 'GitHub Pages']
    }
  },
  {
    id: 'foundy',
    number: '03',
    title: 'Foundy Sri Lanka',
    subtitle: 'Trilingual Community Lost & Found Map Web Application',
    year: '2026',
    status: 'LIVE DEMO',
    visibility: 'public',
    image: 'assets/project-foundy.png',
    fallbackImage: 'metaverse_attention.png',
    liveUrl: 'https://deechandee.github.io/foundy/',
    githubUrl: 'https://github.com/deechandee/foundy',
    categories: ['apps', 'website', 'systems', 'geo'],
    summary:
      'Full-stack trilingual (English / සිංහල / தமிழ்) community Lost & Found app for Sri Lanka featuring interactive Leaflet maps, QR flyer generation, and safe 1:1 messaging.',
    highlights: [
      'Complete trilingual i18next localization across English, Sinhala, and Tamil with region-specific city & category discovery.',
      'Interactive Leaflet map location pinning, client-side HEIC/HEIF-to-JPEG conversion, and reward tracking (LKR).',
      'Instant printable QR flyer & poster generator (`qrcode` + `html-to-image`) to accelerate physical-to-digital recovery.',
      'Built-in 1:1 privacy-guarded messaging, server-side Jimp image processing, and a full Admin moderation dashboard.'
    ],
    techStack: [
      'React 19',
      'Vite 8',
      'Tailwind CSS',
      'Leaflet Maps',
      'i18next (EN/SI/TA)',
      'QR Code Gen',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Jimp'
    ],
    architecture: {
      frontend: ['React 19', 'Vite 8', 'React Router 7', 'Tailwind CSS', 'Leaflet', 'i18next', 'heic2any', 'qrcode'],
      backend: ['Node.js', 'Express', 'JWT Auth', 'Bcrypt', 'Multer', 'Jimp Image Engine'],
      dataAndOps: ['PostgreSQL (pg)', 'LocalStorage Interactive Demo Mode', 'GitHub Pages']
    }
  },
  {
    id: 'xauusd-slst-signal-engine',
    number: '04',
    title: 'XAUUSD Signal Engine',
    subtitle: 'Autonomous Quantitative Gold Research & Killzone Bot',
    year: '2026',
    status: 'PRIVATE SYSTEM',
    visibility: 'private',
    image: 'assets/project-xauusd.png',
    fallbackImage: 'neural_optimization.png',
    liveUrl: null,
    githubUrl: null,
    categories: ['automations', 'systems', 'apps'],
    summary:
      'Time-gated quantitative research, multi-factor XAUUSD (Gold) signal scoring, economic news filtering, and automated Telegram battle-plan engine synced to SLST Killzones.',
    highlights: [
      'Precision Sri Lanka Time (Asia/Colombo) Killzone scheduler automating London Open & London/NY Overlap tracking with Dead-Zone lockout.',
      'Multi-factor quantitative scoring engine with dedicated FXTM Cent risk sizing, automated economic news filtering, and historical backtesting.',
      'Automated Telegram Bot alerts delivering daily 1:00 PM battle plans and freshly rendered Matplotlib technical charts.',
      'Real-time FastAPI + Uvicorn live web dashboard packaged with Docker and Render cloud deployment support.'
    ],
    techStack: [
      'Python 3.11',
      'FastAPI',
      'Uvicorn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'yFinance',
      'Telegram Bot API',
      'Docker',
      'Pytest'
    ],
    architecture: {
      frontend: ['FastAPI Web Dashboard', 'Dynamic Matplotlib Chart Renderer', 'One-Click macOS Launcher'],
      backend: ['Python 3.11', 'FastAPI', 'Uvicorn', 'SLST Killzone Scheduler', 'Economic News Filter', 'Cent Risk Engine'],
      dataAndOps: ['Pandas / NumPy', 'yFinance Feeds', 'Telegram Bot Automation', 'Docker', 'Render Cloud', 'Pytest']
    }
  },
  {
    id: 'secret-santa',
    number: '05',
    title: 'Secret Santa Studio',
    subtitle: 'Personalized Santa Video Greetings & Bilingual CMS',
    year: '2026',
    status: 'OPEN SOURCE',
    visibility: 'public',
    image: 'assets/project-secretsanta.png',
    fallbackImage: 'metaverse_attention.png',
    liveUrl: null,
    githubUrl: 'https://github.com/deechandee/secret-santa',
    categories: ['website', 'ai-video-creation', 'apps', 'automations', 'seo', 'geo'],
    summary:
      'Bilingual (English / Sinhala) storefront and admin CMS for personalized Santa video greetings, multi-step photo order flows, and automated Nice List PDF certificates.',
    highlights: [
      'Multi-step personalized video order flow supporting 1–5 children, magic-byte validated private photo uploads, and Stripe/PayPal payment routing.',
      'Automated interactive Letter to Santa and downloadable bilingual Official Nice List PDF certificate generator.',
      'Dynamic per-language SEO & GEO metadata editor with automatic `hreflang` tags, English fallbacks, and privacy-first cookie consent gating.',
      'Hardened `/admin` CMS with CSRF protection, rate-limited authentication, CSV exports, plus dual Next.js & cPanel PHP deployment builds.'
    ],
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Prisma ORM',
      'SQLite',
      'PHP (cPanel)',
      'PDF Generator',
      'i18n (EN/SI)',
      'hreflang SEO',
      'Stripe / PayPal'
    ],
    architecture: {
      frontend: ['Next.js App Router', 'TypeScript', 'Tailwind CSS', 'Noto Sans Sinhala', 'Privacy Consent Manager'],
      backend: ['Next.js API Routes', 'Prisma ORM', 'Bcrypt + httpOnly Sessions', 'CSRF & Rate Limiting', 'cPanel PHP Port'],
      dataAndOps: ['SQLite / Prisma Migrations', 'Automated PDF Engine', 'Dynamic SEO/GEO Editor', 'Railway Ready']
    }
  },
  {
    id: 'hiru-handmade',
    number: '06',
    title: 'Hiru Handmade Studio',
    subtitle: 'Crochet Video Learning Hub & Automated PDF Pattern Shop',
    year: '2026',
    status: 'PRIVATE SYSTEM',
    visibility: 'private',
    image: 'assets/project-hiru.png',
    fallbackImage: 'silicon_brand.png',
    liveUrl: null,
    githubUrl: null,
    categories: ['website', 'systems', 'automations', 'social-media', 'seo'],
    summary:
      'Creator-first video learning hub and USD digital pattern storefront engineered on Laravel 13 & Filament 5 with watermarked PDF delivery and multi-gateway checkout.',
    highlights: [
      'Free right- and left-handed crochet YouTube learning library built with ultra-fast `lite-youtube-embed` and GSAP + Lenis smooth motion.',
      'Multi-gateway global & local checkout supporting PayPal, Stripe, and OnePay with coupon management and order automation.',
      'Automated dynamic PDF watermarking (FPDF/FPDI) and cryptographically expiring download links protecting creator IP.',
      'Mobile-first Filament 5 admin panel with RBAC staff roles and automated Spatie XML sitemap generation for organic SEO growth.'
    ],
    techStack: [
      'Laravel 13',
      'PHP 8.3',
      'Filament 5',
      'MySQL 8',
      'Tailwind CSS 4',
      'Alpine.js',
      'GSAP',
      'Lenis',
      'FPDF / FPDI',
      'Stripe / PayPal / OnePay'
    ],
    architecture: {
      frontend: ['Laravel Blade', 'Tailwind CSS 4', 'Alpine.js', 'GSAP + ScrollTrigger', 'Lenis', 'Vite 8'],
      backend: ['Laravel 13', 'PHP 8.3', 'Filament 5 Admin', 'FPDF/FPDI PDF Watermarking', 'Spatie Sitemap SEO'],
      dataAndOps: ['MySQL 8', 'PayPal / Stripe / OnePay', 'Docker', 'LiteSpeed / Hostinger SSH Deploy']
    }
  },
  {
    id: 'gleam-star-trading',
    number: '07',
    title: 'Gleam Star Trading',
    subtitle: 'Dubai & UAE GEO-Targeted Corporate B2B Platform',
    year: '2026',
    status: 'LIVE DEMO',
    visibility: 'public',
    image: 'assets/project-gleamstar.png',
    fallbackImage: 'silicon_brand.png',
    liveUrl: 'https://deechandee.github.io/gleam-star-trading/',
    githubUrl: 'https://github.com/deechandee/gleam-star-trading',
    categories: ['website', 'seo', 'geo'],
    summary:
      'High-converting corporate product sourcing & B2B website for Dubai & UAE markets with dedicated regional SEO/GEO landing pages and instant RFQ inquiry workflows.',
    highlights: [
      'Dedicated Dubai/UAE GEO-targeted commercial landing pages engineered for high-intent B2B equipment searches.',
      'Structured product showcases covering Safety & Emergency (Evacuation Chairs), Pool & Leisure (Lifeguard Chairs), and Hospitality automation.',
      'Lightweight zero-bloat semantic HTML5/CSS3 architecture delivering instant Core Web Vitals performance and smooth scroll reveals.',
      'Interactive product inquiry modal with client-side validation and optional PHP SMTP handler for cPanel enterprise hosting.'
    ],
    techStack: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'PHP SMTP',
      'Technical SEO',
      'GEO Targeting',
      'Core Web Vitals',
      'GitHub Pages'
    ],
    architecture: {
      frontend: ['Semantic HTML5', 'Responsive CSS3', 'Vanilla JS', 'Scroll Animations', 'RFQ Inquiry Modal'],
      backend: ['PHP SMTP Mail Handler (send.php)', 'Email Fallback Pipeline'],
      dataAndOps: ['Regional Dubai/UAE GEO Landing Pages', 'Technical On-Page SEO', 'Static Edge / cPanel Deploy']
    }
  },
  {
    id: 'aigate-academy',
    number: '08',
    title: 'AiGate Academy',
    subtitle: 'Full-Stack LMS for AI Video Creation & Social Monetization',
    year: '2026',
    status: 'LIVE DEMO',
    visibility: 'public',
    image: 'assets/project-aigate.png',
    fallbackImage: 'neural_optimization.png',
    liveUrl: 'https://deechandee.github.io/aigate-academy/',
    githubUrl: 'https://github.com/deechandee/aigate-academy',
    categories: ['website', 'systems', 'ai-video-creation', 'social-media'],
    summary:
      'End-to-end Learning Management System built for creators mastering AI Video Creation, Sinhala-speaking AI workflows, Facebook Monetization, and TikTok UK setup.',
    highlights: [
      'Interactive 3D Spline hero experience paired with fluid Framer Motion transitions and responsive course showcase.',
      'Dedicated creator curriculum system covering AI Video Creation pipelines, Facebook & TikTok monetization, and UK account setup.',
      'Hardened Express 5 + PostgreSQL backend with JWT httpOnly refresh cookies, Zod schema validation, and Multer media uploads.',
      'Automated GitHub Actions CI/CD pipeline with graceful static preview mode for zero-downtime live demos.'
    ],
    techStack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Spline 3D',
      'React Query',
      'Node.js',
      'Express 5',
      'PostgreSQL',
      'JWT Auth',
      'Zod'
    ],
    architecture: {
      frontend: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Spline 3D', 'TanStack Query'],
      backend: ['Node.js', 'Express 5', 'TypeScript', 'JWT httpOnly Auth', 'Zod', 'Multer'],
      dataAndOps: ['PostgreSQL (pg)', 'esbuild Bundler', 'Vitest', 'GitHub Actions CI/CD']
    }
  }
];

window.TAS_TECH_PILLARS = [
  {
    index: '01',
    title: 'FRONTEND & MOTION',
    desc: 'Pixel-exact interfaces, 3D canvases, PWAs, and fluid 60fps interaction design.',
    items: [
      'React 18 / 19',
      'Next.js + Turbopack',
      'TypeScript',
      'Tailwind CSS 4',
      'Vite 8',
      'PWA Manifest',
      'GSAP + ScrollTrigger',
      'Lenis Smooth Scroll',
      'Framer Motion',
      'Spline 3D',
      'Alpine.js',
      'Leaflet Maps'
    ]
  },
  {
    index: '02',
    title: 'BACKEND & SYSTEMS',
    desc: 'Resilient APIs, RBAC control planes, tax engines, and high-throughput logic.',
    items: [
      'Node.js',
      'Express 5',
      'Laravel 13',
      'PHP 8.3',
      'Filament 5 CMS',
      'Python 3.11',
      'FastAPI',
      'Uvicorn',
      'REST & Mobile APIs',
      'JWT & RBAC Auth',
      'Zod Validation',
      'Live Price Streams'
    ]
  },
  {
    index: '03',
    title: 'DATA & INFRASTRUCTURE',
    desc: 'Production relational databases, containerization, and zero-downtime delivery.',
    items: [
      'PostgreSQL',
      'MySQL 8',
      'Prisma ORM',
      'SQLite',
      'Docker',
      'GitHub Actions CI/CD',
      'Railway Cloud',
      'Render Deploy',
      'LiteSpeed / cPanel',
      'Vitest & Pytest',
      'esbuild',
      'FPDF / FPDI'
    ]
  },
  {
    index: '04',
    title: 'AI, AUTOMATION & GROWTH',
    desc: 'Generative workflows, autonomous bots, global payments, and search dominance.',
    items: [
      'AI Video Workflows',
      'Telegram Bot API',
      'Pandas / NumPy Quant',
      'yFinance & Matplotlib',
      'Technical SEO',
      'GEO & hreflang',
      'Spatie Sitemaps',
      'i18n (EN / SI / TA / AR)',
      'Stripe & PayPal',
      'OnePay Gateway',
      'Social Monetization',
      'QR & PDF Automation'
    ]
  }
];
