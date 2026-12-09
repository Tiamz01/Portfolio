import nikey from "../assets/nikey.png";
import bankapp from "../assets/bankapp.png";
import lizan from "../assets/lizan.png";
import Hospitality from "../assets/Hospitality.png";
import HR from "../assets/HR.png";
import Creditcard from "../assets/Creditcard.jpg";
import ECS from "../assets/ECS.png";
import BKS from "../assets/BCS.jpeg";
import absenteeism from "../assets/absenteeism.jpeg";

export const COMPANY_INFO = {
	legalName: "Noqtre Horizon Enterprises Limited",
	shortName: "Noqtre Horizon",
	division: "Technology • Sourcing & Procurement • E-Commerce • Commercial Ventures",
	tagline:
		"Multi-Sector Enterprise Delivering Digital Solutions, Global Sourcing, E-Commerce & Strategic Commerce.",
	heroSummary:
		"Noqtre Horizon Enterprises Limited partners with ambitious companies to engineer custom software, sales & logistics systems, manage verified cross-border sourcing & procurement, operate Ranbeo e-commerce, and unlock new commercial opportunities.",
	address: "44, Oguntolu Street, Onipanu, Shomolu, Lagos State, Nigeria",
	phone: "+234 814 857 9864",
	email: "contact@noqtrehorizon.com",
	leadName: "Ismail Tiamiyu",
	leadTitle: "Founder & Principal Software / Data Engineer",
	socials: {
		github: "https://github.com/Tiamz01",
		linkedin: "https://www.linkedin.com/in/tiamz-is/",
		ranbeo: "https://ranbeo.com",
	},
	stats: [
		{ label: "Flagship Commerce & Logistics", value: "Ranbeo" },
		{ label: "Enterprise Divisions", value: "4 Core Arms" },
		{ label: "Real-Time ML Scoring", value: "< 85 ms" },
		{ label: "Corporate HQ", value: "Lagos, Nigeria" },
	],
};

export const ENTERPRISE_SERVICES = [
	{
		id: "digital-tech",
		badge: "01 / DIGITAL & TECH SOLUTIONS",
		title: "Digital & Technological Solutions for Business",
		summary:
			"Custom software engineering, sales & inventory platforms (like SGIL), logistics & dispatch automation, API infrastructure, and applied data/ML systems built for real operations.",
		deliverables: [
			"Enterprise web portals, sales management & ERP workflows",
			"Dynamic logistics pricing, tracking & PostgreSQL/RLS security",
			"Predictive ML, geospatial route risk & executive BI dashboards",
		],
		accent: "cyan",
	},
	{
		id: "sourcing-procurement",
		badge: "02 / SOURCING & PROCUREMENT",
		title: "Global Sourcing & Strategic Procurement",
		summary:
			"Direct-from-factory supplier vetting, commercial rate negotiation, pre-shipment quality inspection, and consolidated air/sea cargo routing across China-to-Africa trade corridors.",
		deliverables: [
			"Verified factory & manufacturer vetting with quality control",
			"Consolidated Air & Sea (CBM) cargo & customs coordination",
			"Wholesale B2B & corporate procurement fulfillment",
		],
		accent: "amber",
	},
	{
		id: "ecommerce-ranbeo",
		badge: "03 / E-COMMERCE (RANBEO)",
		title: "Managed Cross-Border E-Commerce — Ranbeo",
		summary:
			"We own and operate Ranbeo (ranbeo.com), a hybrid B2B & B2C commerce platform combining escrow protection, multi-vendor sales ledgers, and dynamic freight calculation.",
		deliverables: [
			"Multi-vendor marketplace with local currency checkout (Paystack/Flutterwave)",
			"Automated escrow holding, commission splits & digital receipts",
			"Integrated parcel tracking from China partner hubs to Lagos/Abuja",
		],
		accent: "emerald",
	},
	{
		id: "commercial-ventures",
		badge: "04 / COMMERCIAL OPPORTUNITIES",
		title: "Commercial Ventures & Strategic Partnerships",
		summary:
			"Open to exploring scalable commercial opportunities—including logistics technology partnerships, distribution alliances, joint ventures, and enterprise system rollouts.",
		deliverables: [
			"Technology co-building & digital transformation partnerships",
			"Trade & supply chain partnership structuring",
			"Flexible B2B retainers, licensing & venture collaborations",
		],
		accent: "indigo",
	},
];

export const MARQUEE_CAPABILITIES = [
	"Software Engineering",
	"Ranbeo E-Commerce",
	"SGIL Sales Management",
	"Sourcing & Procurement",
	"Dynamic CBM Logistics",
	"Geospatial Route ML",
	"SentinelPIN Fraud Scoring",
	"PostgreSQL & Supabase RLS",
	"Next.js & React 19",
	"FastAPI & Redis",
	"Commercial Partnerships",
];

export const PROJECT_CATEGORIES = [
	"All",
	"Flagship Platforms",
	"Sales & Commerce",
	"Data, ML & Geospatial",
];

export const PROJECTS = [
	{
		id: "ranbeo-platform",
		title: "Ranbeo — Cross-Border Commerce & Dynamic Logistics Engine",
		category: "Flagship Platforms",
		featured: true,
		badge: "Flagship Production System",
		clientOrEntity: "Noqtre Horizon Enterprises Limited",
		summary:
			"End-to-end hybrid B2B/B2C trade, multi-vendor sales, escrow accounting, and Air/Sea CBM logistics platform connecting verified China manufacturers with Nigerian buyers.",
		problem:
			"Cross-border importers and retail buyers struggled with opaque freight costs, unverified suppliers, payment FX friction, and fragmented shipment tracking.",
		architecture:
			"Decoupled Next.js 16 + React 19 frontend proxy routing to a Node.js/Express backend API and Supabase PostgreSQL with strict Row-Level Security (RLS), AWS S3 storage, Paystack/Flutterwave checkouts, and Tesseract OCR verification.",
		highlights: [
			"Dynamic Air & Sea CBM freight calculator with admin-controlled rates, customs flat estimates, and China partner/custom courier routing",
			"Multi-vendor sales dashboard with automated escrow release, platform sales commission deductions, and ledger audit trails",
			"Full order lifecycle tracking, automated Resend email notifications, and branded digital receipt generation",
		],
		metrics: ["Next.js 16 + Express", "Supabase RLS", "Air & Sea CBM Engine"],
		stack: [
			"Next.js 16",
			"React 19",
			"Node.js / Express",
			"Supabase PostgreSQL",
			"Paystack & Flutterwave",
			"AWS S3",
		],
		liveUrl: "https://ranbeo.com",
		repoUrl: null,
		visualTheme: "ranbeo",
	},
	{
		id: "sgil-sales-system",
		title: "SGIL Sales Management System",
		category: "Sales & Commerce",
		featured: true,
		badge: "Enterprise Sales Operations",
		clientOrEntity: "SGIL Commercial Operations",
		summary:
			"Dedicated sales, inventory, and billing management system engineered to streamline daily sales transactions, stock accountability, customer invoicing, and management reporting.",
		problem:
			"Manual spreadsheets and disconnected billing logs created stock discrepancies, slow end-of-day reconciliation, and limited visibility into sales performance.",
		architecture:
			"Structured relational database and role-based web application separating cashier/sales operations from inventory control and executive financial oversight.",
		highlights: [
			"Centralized product catalog, real-time stock deductions, and low-stock operational alerts",
			"End-to-end sales order entry, customer invoicing, payment status tracking, and receipt records",
			"Role-based access controls and management sales summaries across daily, weekly, and monthly periods",
		],
		metrics: ["Sales & Billing", "Inventory Control", "Management Reporting"],
		stack: ["React", "Node.js / REST API", "SQL Database", "Role-Based Auth", "Reporting Engine"],
		liveUrl: null,
		repoUrl: null,
		visualTheme: "sgil",
	},
	{
		id: "sentinel-pin",
		title: "SentinelPIN — Real-Time Behavioral Fraud & Authorization Layer",
		category: "Data, ML & Geospatial",
		featured: true,
		badge: "FinTech Risk & FastAPI Engine",
		clientOrEntity: "R&D / Nigerian Banking Security",
		summary:
			"Sub-85ms behavioral machine learning scoring gateway and Redis step-up authorization layer built to stop authorized-credential (PIN-known) ATM/POS fraud.",
		problem:
			"Rule engines fail when stolen cards are used with valid PINs inside the same city, requiring real-time behavioral scoring without delaying terminal switches.",
		architecture:
			"FastAPI scoring gateway backed by Redis rolling velocity windows and card-freeze state, running 23 causal features through an IsolationForest + LightGBM ensemble with SHAP reason codes.",
		highlights: [
			"Calibrated across 5,064 real Nigerian bank statement transactions and validated on 148,868 chronological transactions",
			"Achieved 1.0000 test PR-AUC, 0.00% retiree false-positive rate, and 83.92 ms p95 single-transaction inference latency",
			"Supports ISO 8583 Approve (00), Step-Up Challenge (65), and Instant Card Freeze/Decline (59) workflows",
		],
		metrics: ["83.92 ms p95 Latency", "1.0000 Test PR-AUC", "FastAPI + Redis"],
		stack: ["Python", "FastAPI", "Redis", "LightGBM", "IsolationForest", "SHAP"],
		liveUrl: null,
		repoUrl: "https://github.com/Tiamz01/ATM_Card_security_layer",
		visualTheme: "sentinel",
	},
	{
		id: "lagos-geospatial-risk",
		title: "Lagos 100m Geospatial Flood & Road-Corridor Exposure Pipeline",
		category: "Data, ML & Geospatial",
		featured: true,
		badge: "Geospatial & Route Risk ML",
		clientOrEntity: "Urban & Infrastructure Intelligence",
		summary:
			"High-resolution 100m grid geospatial ML pipeline quantifying flood susceptibility, submerged road kilometers, and critical infrastructure exposure across all 20 Lagos LGAs.",
		problem:
			"Regional weather advisories lack neighborhood- and road-level precision needed by fleet dispatchers, urban planners, and emergency logistics teams.",
		architecture:
			"Ingests Sentinel-1 SAR, Copernicus 30m DEM, ESA WorldCover, CHIRPS rainfall, WorldPop, and OpenStreetMap road vectors into Spatial Block K-Fold LightGBM models and an interactive Pydeck map.",
		highlights: [
			"Spatial Block Cross-Validation (LGA-based GroupKFold) prevents spatial data leakage across contiguous zones",
			"Quantifies submerged primary/secondary road kilometers and population exposure per Local Government Area",
			"Delivers interactive Streamlit/Pydeck risk heatmaps and SHAP feature drivers for operational corridor planning",
		],
		metrics: ["100m Grid Precision", "20 Lagos LGAs", "OSM Road Exposure"],
		stack: ["Python", "LightGBM", "SHAP", "OpenStreetMap", "Streamlit / Pydeck", "Geospatial"],
		liveUrl: null,
		repoUrl: "https://github.com/Tiamz01/Lagos_flood_flood_risk_Assessment",
		visualTheme: "geospatial",
	},
	{
		id: "digital-store-bi",
		title: "Digital Store Sales & Invoice BI System",
		category: "Sales & Commerce",
		featured: false,
		badge: "SQL & Power BI Analytics",
		clientOrEntity: "Commercial BI Solution",
		summary:
			"Relational SQL and Power BI executive analytics suite tracking store sales, customer purchasing cohorts, employee sales performance, and invoice intelligence.",
		problem:
			"Raw transactional databases rarely give leadership immediate visibility into top-performing territories, sales reps, and revenue drivers.",
		architecture:
			"Structured SQLite analytical queries feeding interactive Power BI executive dashboards for commercial decision-making.",
		highlights: [
			"Multi-dimensional invoice and territory revenue breakdown",
			"Customer lifetime spend ranking and sales representative performance tracking",
		],
		metrics: ["SQLite Analytics", "Power BI", "Invoice Intelligence"],
		stack: ["SQLite", "SQL", "Power BI", "Data Modeling"],
		liveUrl: null,
		repoUrl: "https://github.com/Tiamz01/Digital-Music-Store-Database",
		visualTheme: "bi",
	},
	{
		id: "hospitality-sales-analytics",
		title: "Hospitality Sales & Revenue Rate Analytics",
		category: "Sales & Commerce",
		featured: false,
		badge: "Revenue Analytics",
		clientOrEntity: "Hospitality Commercial Ops",
		summary:
			"Commercial sales-rate and booking performance analysis uncovering seasonal revenue patterns, occupancy drivers, and pricing optimization opportunities.",
		problem:
			"Hospitality operators lacked clear visibility into channel performance and seasonal revenue leakage.",
		architecture:
			"Python exploratory and KPI analytics workflow transforming booking and sales records into actionable revenue visualizations.",
		highlights: [
			"Identifies peak/off-peak sales velocity and booking channel contribution",
			"Visual executive reporting for pricing and capacity planning",
		],
		metrics: ["Sales Rate KPIs", "Channel Mix", "Python Analytics"],
		stack: ["Python", "Pandas", "Data Visualization"],
		image: Hospitality,
		liveUrl: null,
		repoUrl: "https://github.com/Tiamz01/Hospitality_domain_sales_analysis",
	},
	{
		id: "enterprise-ecommerce-store",
		title: "Retail E-Commerce Storefront & Cart Platform",
		category: "Sales & Commerce",
		featured: false,
		badge: "React & Redux Commerce",
		clientOrEntity: "Retail Commerce Demo",
		summary:
			"Responsive e-commerce storefront featuring catalog browsing, real-time Redux Toolkit cart state management, and streamlined checkout UX.",
		problem:
			"Retail businesses need fast, mobile-first storefronts with instant cart updates and zero-lag product filtering.",
		architecture:
			"Single-page React application powered by Redux Toolkit state slices and responsive Tailwind CSS components.",
		highlights: [
			"Predictable centralized cart, quantity, and subtotal state management",
			"Mobile-optimized product cards and rapid checkout flow",
		],
		metrics: ["React + Redux", "Responsive UI", "Live Deployment"],
		stack: ["React", "Redux Toolkit", "Tailwind CSS"],
		image: nikey,
		liveUrl: "https://lovely-kringle-96c007.netlify.app/",
		repoUrl: "https://github.com/Tiamz01/ECommerce",
	},
	{
		id: "fintech-banking-ui",
		title: "Modern Digital Banking & Payments Interface",
		category: "Sales & Commerce",
		featured: false,
		badge: "FinTech Web UI",
		clientOrEntity: "Digital Finance Platform",
		summary:
			"High-trust modern banking and financial services web application engineered with React and Tailwind CSS for clarity, speed, and conversion.",
		problem:
			"Financial products require clean information hierarchy and responsive layouts to earn customer confidence on desktop and mobile.",
		architecture:
			"Modular React component architecture styled with Tailwind CSS utility tokens and responsive grid systems.",
		highlights: [
			"Clean transaction, billing, and card feature showcases",
			"Fast client-side rendering deployed to production",
		],
		metrics: ["React + Tailwind", "FinTech UX", "Live Deployment"],
		stack: ["React", "Tailwind CSS", "Vite"],
		image: bankapp,
		liveUrl: "https://voluble-axolotl-534afa.netlify.app/",
		repoUrl: null,
	},
	{
		id: "psychedelia-platform",
		title: "Psychedelia — Interactive EdTech & Data Platform",
		category: "Flagship Platforms",
		featured: false,
		badge: "Next.js + Three.js",
		clientOrEntity: "Techriz / EdTech Platform",
		summary:
			"Full-featured TypeScript Next.js platform combining interactive 3D WebGL data visuals, curriculum modules, enrollment workflows, and theme switching.",
		problem:
			"Technical training brands need modern, high-engagement web experiences that turn visitors into enrolled learners.",
		architecture:
			"Next.js App Router with TypeScript, Three.js / React Three Fiber canvas (`DataNebula`), Framer Motion, and Tailwind CSS v4.",
		highlights: [
			"Interactive 3D data-nebula hero and structured curriculum/certification views",
			"Built with strict TypeScript, responsive dark/light theme toggle, and Vercel deployment",
		],
		metrics: ["Next.js + TS", "Three.js WebGL", "Live on Vercel"],
		stack: ["Next.js", "TypeScript", "Three.js", "Framer Motion", "Tailwind CSS"],
		liveUrl: "https://pschedelia.vercel.app",
		repoUrl: "https://github.com/Tiamz01/psychedelia",
		visualTheme: "psychedelia",
	},
	{
		id: "workforce-hr-analytics",
		title: "Workforce Absenteeism Prediction & HR Operations Suite",
		category: "Data, ML & Geospatial",
		featured: false,
		badge: "Workforce & Shift ML",
		clientOrEntity: "Operations & HR Intelligence",
		summary:
			"Predictive machine learning and HR operations analytics identifying key drivers of staff absenteeism and shift reliability—directly applicable to driver and warehouse scheduling.",
		problem:
			"Unplanned staff and operator absences disrupt dispatch schedules, warehouse throughput, and SLA commitments.",
		architecture:
			"Python preprocessing, logistic/tree-based predictive modeling, and interactive HR operational preference dashboards.",
		highlights: [
			"Predicts absenteeism risk factors across distance, tenure, and scheduling patterns",
			"Supports proactive shift planning and workforce retention strategies",
		],
		metrics: ["Predictive ML", "HR Analytics", "Shift Planning"],
		stack: ["Python", "Scikit-learn", "Pandas", "Jupyter"],
		image: HR,
		liveUrl: null,
		repoUrl: "https://github.com/Tiamz01/Absenteeism",
		secondaryImage: absenteeism,
	},
	{
		id: "credit-nlp-suite",
		title: "Credit Approval, Spam Classification & Recommendation ML",
		category: "Data, ML & Geospatial",
		featured: false,
		badge: "Applied ML & Streamlit",
		clientOrEntity: "Automated Decision Systems",
		summary:
			"Suite of deployed Streamlit ML applications and predictive models covering customer credit approval scoring, automated SMS/email spam classification, and KNN item recommendations.",
		problem:
			"Growing businesses waste manual hours screening applications, filtering messages, and matching catalog items without automated ML decision support.",
		architecture:
			"Scikit-learn classification and KNN models packaged into live Streamlit web applications for instant inference.",
		highlights: [
			"Live deployed Email/SMS classification and KNN recommendation apps",
			"Automated credit eligibility scoring pipeline for commercial risk screening",
		],
		metrics: ["Live Streamlit Apps", "Scikit-learn", "NLP & Risk"],
		stack: ["Python", "Scikit-learn", "Streamlit", "NLP"],
		image: ECS,
		liveUrl: "https://emailspamclassification-sb4xawajku9yn6wyahuk4f.streamlit.app/",
		repoUrl: "https://github.com/Tiamz01/Predicting-Credit-Card-Approvals",
		secondaryImage: Creditcard,
		tertiaryImage: BKS,
	},
	{
		id: "lizan-media-api",
		title: "Lizan — Real-Time Streaming API Platform",
		category: "Flagship Platforms",
		featured: false,
		badge: "Real-Time API Integration",
		clientOrEntity: "Media Web Platform",
		summary:
			"Real-time media discovery and streaming web app powered by React, Redux Toolkit, and live RapidAPI data synchronization.",
		problem:
			"Users expect instant search, smooth playback controls, and live chart updates across desktop and mobile browsers.",
		architecture:
			"React + Redux Toolkit RTK Query state caching with RapidAPI endpoints deployed on Vercel.",
		highlights: [
			"Real-time API consumption with client-side caching and responsive player UI",
			"Demonstrates fast third-party REST API orchestration",
		],
		metrics: ["React + RTK Query", "REST APIs", "Live on Vercel"],
		stack: ["React", "Redux Toolkit", "REST API", "Tailwind CSS"],
		image: lizan,
		liveUrl: "https://lizan-78ea.vercel.app/",
		repoUrl: "https://github.com/Tiamz01/Lizan",
	},
];

export const TECH_STACK = [
	{
		group: "Frontend & Product Engineering",
		items: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Redux / Zustand"],
	},
	{
		group: "Backend, Databases & Payments",
		items: ["Node.js & Express", "FastAPI (Python)", "PostgreSQL / Supabase RLS", "Redis", "Paystack & Flutterwave", "AWS S3 & Resend"],
	},
	{
		group: "Data Science, ML & Geospatial",
		items: ["Python / Pandas", "LightGBM & Scikit-learn", "SHAP Explainability", "Spatial Block CV", "Power BI & SQL", "Streamlit / Pydeck"],
	},
	{
		group: "Trade, Sourcing & Operations Tech",
		items: ["Dynamic CBM Freight", "Escrow & Payout Ledgers", "Tesseract OCR", "ISO 8583 Risk Scoring", "Supplier QC Workflows", "Audit Trail Logging"],
	},
];

export const DELIVERY_STEPS = [
	{
		step: "01",
		title: "Operational & Commercial Discovery",
		description:
			"We map your real dispatch, sales, procurement, or financial workflows—eliminating manual bottlenecks before engineering begins.",
	},
	{
		step: "02",
		title: "Core System & Database Architecture",
		description:
			"We build a secure relational foundation (PostgreSQL/RLS, Express/FastAPI) with role-based permissions, audit trails, and clean API contracts.",
	},
	{
		step: "03",
		title: "Automation & Data Intelligence Layer",
		description:
			"We integrate dynamic pricing, automated billing/notifications, anomaly alerts, and executive BI dashboards so leadership sees real-time truth.",
	},
	{
		step: "04",
		title: "Production Rollout, Training & Partnership",
		description:
			"We deploy reliably, train your operations and finance teams, and stay open to long-term support or commercial expansion opportunities.",
	},
];
