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
		"Noqtre Horizon Enterprises Limited partners with ambitious organizations to build custom business software, manage cross-border sourcing & procurement, operate Ranbeo e-commerce, and unlock scalable commercial opportunities.",
	address: "44, Oguntolu Street, Onipanu, Shomolu, Lagos State, Nigeria",
	phone: "+234 814 857 9864",
	email: "contact@noqtrehorizon.com",
	leadName: "Ismail Tiamiyu",
	leadTitle: "Founder & Principal Solutions Architect",
	socials: {
		github: "https://github.com/Tiamz01",
		linkedin: "https://www.linkedin.com/in/tiamz-is/",
		ranbeo: "https://ranbeo.com",
	},
	stats: [
		{ label: "Flagship Platform", value: "Ranbeo" },
		{ label: "Enterprise Divisions", value: "4 Core Arms" },
		{ label: "Trusted Clients", value: "SGIL, Lagos State & More" },
		{ label: "Corporate HQ", value: "Lagos, Nigeria" },
	],
};

export const CLIENTS = [
	{
		name: "SGIL",
		initials: "SG",
		sector: "Sales & Inventory Operations",
		engagement: "Enterprise Sales Management System",
		accent: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
	},
	{
		name: "Lagos State",
		initials: "LS",
		sector: "Public Infrastructure & Geospatial",
		engagement: "100m Flood & Road-Corridor Risk Mapping",
		accent: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
	},
	{
		name: "Bokmart",
		initials: "BM",
		sector: "Retail & Commercial Trade",
		engagement: "Digital Commerce & Operations Support",
		accent: "border-amber-500/30 bg-amber-500/10 text-amber-300",
	},
	{
		name: "Wags Enterprises",
		initials: "WE",
		sector: "Enterprise Commerce & Distribution",
		engagement: "Business Systems & Procurement Solutions",
		accent: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
	},
	{
		name: "Wasi Finance",
		initials: "WF",
		sector: "Financial Services & Credit Ops",
		engagement: "Digital Finance & Risk Decisioning",
		accent: "border-sky-500/30 bg-sky-500/10 text-sky-300",
	},
	{
		name: "Ranbeo",
		initials: "RB",
		sector: "Cross-Border E-Commerce & Logistics",
		engagement: "Flagship Trade & Dynamic CBM Platform",
		accent: "border-amber-400/40 bg-amber-500/15 text-amber-200",
	},
];

export const VISION_GOALS = {
	visionTitle: "Our Vision",
	visionStatement:
		"To be a leading African enterprise bridging technology, global procurement, and commerce—building dependable digital infrastructure and trade ecosystems that help businesses scale without friction.",
	goalTitle: "Our Goal",
	goalStatement:
		"Engineer practical, high-trust business systems, streamline cross-border sourcing and e-commerce through Ranbeo, and forge lasting commercial partnerships that create measurable value for every client.",
	objectives: [
		{
			code: "01",
			title: "Operational Digitalization",
			detail: "Replace fragmented manual processes with reliable sales, billing, logistics, and management systems.",
		},
		{
			code: "02",
			title: "Borderless Trade & Procurement",
			detail: "Connect businesses directly to vetted international manufacturers with transparent logistics and quality control.",
		},
		{
			code: "03",
			title: "Data-Driven Risk & Intelligence",
			detail: "Equip leadership with real-time financial, geospatial, and operational visibility for faster decisions.",
		},
		{
			code: "04",
			title: "Commercial Partnership & Scale",
			detail: "Stay open to strategic ventures, distribution alliances, and long-term enterprise co-development.",
		},
	],
};

export const ENTERPRISE_SERVICES = [
	{
		id: "digital-tech",
		badge: "01 / DIGITAL & TECH SOLUTIONS",
		title: "Digital & Technological Solutions for Business",
		summary:
			"Custom business software, sales & inventory platforms (like SGIL), logistics & dispatch automation, API platforms, and applied data/ML systems engineered for real operations.",
		deliverables: [
			"Enterprise web portals, sales management & billing workflows",
			"Dynamic logistics pricing, parcel tracking & role-based security",
			"Predictive ML, geospatial corridor risk & executive BI dashboards",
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
			"Multi-vendor marketplace with local currency checkout & escrow",
			"Automated commission splits, payout ledgers & digital receipts",
			"Integrated parcel tracking from China hubs to Nigeria",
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
	"Digital & Tech Solutions",
	"SGIL Sales Management",
	"Lagos State Geospatial AI",
	"Bokmart & Wags Enterprises",
	"Wasi Finance Systems",
	"Ranbeo E-Commerce",
	"Sourcing & Procurement",
	"SentinelPIN Risk Engine",
	"Vendotrak & CommunityPlus Network",
	"Commercial Partnerships",
];

export const PROJECT_CATEGORIES = [
	"All",
	"Flagship Platforms",
	"Sales & Commerce",
	"Data, ML & Geospatial",
	"Partner Network",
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
			"Decoupled web platform with secure API proxy routing, relational PostgreSQL database with Row-Level Security, cloud storage, automated payment gateways, and OCR verification.",
		highlights: [
			"Dynamic Air & Sea CBM freight calculator with admin-controlled rates, customs estimates, and China partner/custom courier routing",
			"Multi-vendor sales dashboard with automated escrow release, platform commission deductions, and ledger audit trails",
			"Full order lifecycle tracking, automated email notifications, and branded digital receipt generation",
		],
		metrics: ["Live Production", "Escrow & Sales", "Air & Sea CBM Engine"],
		liveUrl: "https://ranbeo.com",
		repoUrl: null,
		visualTheme: "ranbeo",
	},
	{
		id: "sgil-sales-system",
		title: "SGIL Sales Management System",
		category: "Sales & Commerce",
		featured: true,
		badge: "Client Delivery • SGIL",
		clientOrEntity: "SGIL",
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
		liveUrl: null,
		repoUrl: null,
		visualTheme: "sgil",
	},
	{
		id: "sentinel-pin",
		title: "SentinelPIN — Real-Time Behavioral Fraud & Authorization Layer",
		category: "Data, ML & Geospatial",
		featured: true,
		badge: "Live ML System",
		clientOrEntity: "Financial Security & Risk",
		summary:
			"Sub-85ms behavioral machine learning scoring gateway and step-up authorization layer built to stop authorized-credential (PIN-known) ATM/POS fraud.",
		problem:
			"Rule engines fail when stolen cards are used with valid PINs inside the same city, requiring real-time behavioral scoring without delaying terminal switches.",
		architecture:
			"Real-time scoring gateway backed by rolling velocity windows and card-freeze state, running 23 causal features through a dual ML ensemble with plain-English reason codes.",
		highlights: [
			"Calibrated across 5,064 real Nigerian bank statement transactions and validated on 148,868 chronological transactions",
			"Achieved 1.0000 test PR-AUC, 0.00% retiree false-positive rate, and 83.92 ms p95 single-transaction inference latency",
			"Interactive live demo deployed on Streamlit with instant Approve, Step-Up Challenge, and Freeze/Decline decisions",
		],
		metrics: ["83.92 ms p95", "1.0000 Test PR-AUC", "Live Streamlit App"],
		liveUrl: "https://atmcardsecuritylayer.streamlit.app/",
		repoUrl: "https://github.com/Tiamz01/ATM_Card_security_layer",
		visualTheme: "sentinel",
	},
	{
		id: "lagos-geospatial-risk",
		title: "Lagos State 100m Geospatial Flood & Road-Corridor Exposure",
		category: "Data, ML & Geospatial",
		featured: true,
		badge: "Public Sector • Lagos State",
		clientOrEntity: "Lagos State",
		summary:
			"High-resolution 100m grid geospatial ML pipeline quantifying flood susceptibility, submerged road kilometers, and critical infrastructure exposure across all 20 Lagos LGAs.",
		problem:
			"Regional weather advisories lack neighborhood- and road-level precision needed by state planners, fleet dispatchers, and emergency logistics teams.",
		architecture:
			"Ingests satellite radar, elevation terrain, land cover, rainfall, population grids, and OpenStreetMap road vectors into spatially validated ML models and an interactive map.",
		highlights: [
			"Spatial Block Cross-Validation prevents spatial data leakage across contiguous Local Government Areas",
			"Quantifies submerged primary/secondary road kilometers, clinics, and population exposure across 20 Lagos LGAs",
			"Delivers interactive risk heatmaps and executive policy insights for drainage & corridor planning",
		],
		metrics: ["100m Grid Precision", "20 Lagos LGAs", "Road Exposure Map"],
		liveUrl: null,
		repoUrl: "https://github.com/Tiamz01/Lagos_flood_flood_risk_Assessment",
		visualTheme: "geospatial",
	},
	{
		id: "tiamztech-portal",
		title: "TiamzTech — Engineering & Digital Solutions Showcase",
		category: "Flagship Platforms",
		featured: false,
		badge: "Live Web Platform",
		clientOrEntity: "Noqtre Horizon / TiamzTech",
		summary:
			"Interactive digital engineering and technology portfolio showcasing web platforms, applied data solutions, and full-stack product delivery.",
		problem:
			"Prospective business clients need a fast, structured way to review live technical builds and initiate project conversations.",
		architecture:
			"Responsive single-page React web application deployed on Vercel with smooth transitions and direct inquiry workflows.",
		highlights: [
			"Clean presentation of software engineering and data science deliverables",
			"Fast global CDN delivery via Vercel",
		],
		metrics: ["Live on Vercel", "Responsive Web", "Client Showcase"],
		liveUrl: "https://tiamztech.vercel.app/",
		repoUrl: "https://github.com/Tiamz01/Portfolio",
		visualTheme: "tiamztech",
	},
	{
		id: "psychedelia-platform",
		title: "Psychedelia — Interactive EdTech & 3D Data Platform",
		category: "Flagship Platforms",
		featured: false,
		badge: "Live 3D WebGL App",
		clientOrEntity: "Techriz / EdTech Platform",
		summary:
			"Full-featured interactive web platform combining 3D WebGL data visuals, curriculum modules, certification tracks, and enrollment workflows.",
		problem:
			"Technical education brands need modern, high-engagement digital experiences that convert visitors into enrolled students.",
		architecture:
			"Next.js App Router platform featuring interactive 3D canvas rendering, smooth motion choreography, and responsive theme support.",
		highlights: [
			"Interactive 3D data-nebula hero and structured curriculum & certification modules",
			"Production deployment live on Vercel",
		],
		metrics: ["Live on Vercel", "3D WebGL Visuals", "Enrollment Flow"],
		liveUrl: "https://pschedelia.vercel.app/",
		repoUrl: "https://github.com/Tiamz01/psychedelia",
		visualTheme: "psychedelia",
	},
	{
		id: "astra-mentorship",
		title: "Astra — Trading Mentorship & Learning Platform",
		category: "Flagship Platforms",
		featured: false,
		badge: "Live Client Platform",
		clientOrEntity: "Astra / Divya Special",
		summary:
			"Conversion-focused mentorship web platform for a 3-month Forex & Synthetic Indices program featuring structured curriculum, pricing tiers, certification, and waitlist onboarding.",
		problem:
			"Training programs need clear authority, curriculum transparency, and frictionless onboarding to convert prospective students globally.",
		architecture:
			"Modern Next.js web application with dedicated curriculum, pricing, testimonials, certification, and waitlist conversion flows.",
		highlights: [
			"6-module curriculum breakdown, pricing plans, and student testimonials",
			"High-speed production deployment live on Vercel",
		],
		metrics: ["Live on Vercel", "6-Module Curriculum", "Waitlist Conversion"],
		liveUrl: "https://astra-drab-kappa.vercel.app/",
		repoUrl: "https://github.com/Tiamz01/Astra",
		visualTheme: "astra",
	},
	{
		id: "vendotrak-partner",
		title: "Vendotrak — B2B SupplierHub & Procure 360 Network",
		category: "Partner Network",
		featured: false,
		badge: "Collaborator Network • Live",
		clientOrEntity: "Engineering Partner Network",
		summary:
			"Commercial B2B procurement network (built by our engineering partner circle) enabling African suppliers to manage RFQs, quotations, purchase orders, invoices, and payment tracking.",
		problem:
			"B2B sales and procurement teams lose revenue when RFQs, counteroffers, purchase orders, and invoice follow-ups remain scattered across chats and sheets.",
		architecture:
			"Connected two-sided supplier (SupplierHub) and buyer (Procure 360) commercial workspace keeping quotes, orders, and invoices in one structured record.",
		highlights: [
			"End-to-end commercial record from RFQ intake through negotiation, PO award, and invoice follow-up",
			"Live production platform accessible at vendotrak.com",
		],
		metrics: ["Partner Build", "RFQ to Payment", "Live Production"],
		liveUrl: "https://vendotrak.com/",
		repoUrl: null,
		visualTheme: "vendotrak",
	},
	{
		id: "communityplus-partner",
		title: "CommunityPlus — Mobile Community & Service Application",
		category: "Partner Network",
		featured: false,
		badge: "Collaborator Network • Mobile App",
		clientOrEntity: "Engineering Partner Network",
		summary:
			"Cross-platform mobile application (built within our engineering partner circle) designed for community engagement, member coordination, and mobile service delivery.",
		problem:
			"Organizations and member communities need a dedicated mobile channel for updates, directory access, and coordinated member interactions.",
		architecture:
			"Mobile-first application architecture focused on fast onboarding, clean feeds, and reliable member communication.",
		highlights: [
			"Demonstrates our broader team and collaborator ecosystem across mobile application delivery",
			"Designed for everyday mobile usability and community coordination",
		],
		metrics: ["Partner Build", "Mobile App", "Community Platform"],
		liveUrl: null,
		repoUrl: null,
		visualTheme: "communityplus",
	},
	{
		id: "digital-store-bi",
		title: "Digital Store Sales & Invoice BI System",
		category: "Sales & Commerce",
		featured: false,
		badge: "Sales & Invoice BI",
		clientOrEntity: "Commercial BI Solution",
		summary:
			"Relational sales and executive BI analytics suite tracking store revenue, customer purchasing cohorts, employee sales performance, and invoice intelligence.",
		problem:
			"Raw transactional databases rarely give leadership immediate visibility into top-performing territories, sales reps, and revenue drivers.",
		architecture:
			"Structured SQL analytical queries feeding interactive Power BI executive dashboards for commercial decision-making.",
		highlights: [
			"Multi-dimensional invoice and territory revenue breakdown",
			"Customer lifetime spend ranking and sales representative performance tracking",
		],
		metrics: ["Sales BI", "Invoice Analytics", "Executive Dashboards"],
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
			"Data analytics workflow transforming booking and sales records into actionable executive revenue visualizations.",
		highlights: [
			"Identifies peak/off-peak sales velocity and booking channel contribution",
			"Visual executive reporting for pricing and capacity planning",
		],
		metrics: ["Sales Rate KPIs", "Channel Mix", "Revenue Insights"],
		image: Hospitality,
		liveUrl: null,
		repoUrl: "https://github.com/Tiamz01/Hospitality_domain_sales_analysis",
	},
	{
		id: "enterprise-ecommerce-store",
		title: "Retail E-Commerce Storefront & Cart Platform",
		category: "Sales & Commerce",
		featured: false,
		badge: "Live Retail Storefront",
		clientOrEntity: "Retail Commerce",
		summary:
			"Responsive e-commerce storefront featuring catalog browsing, instant cart state management, and streamlined checkout UX.",
		problem:
			"Retail businesses need fast, mobile-first storefronts with instant cart updates and zero-lag product filtering.",
		architecture:
			"Single-page web storefront with centralized cart state and responsive product grids.",
		highlights: [
			"Predictable cart, quantity, and subtotal management",
			"Mobile-optimized product cards and rapid checkout flow",
		],
		metrics: ["Live Storefront", "Cart Engine", "Mobile Ready"],
		image: nikey,
		liveUrl: "https://lovely-kringle-96c007.netlify.app/",
		repoUrl: "https://github.com/Tiamz01/ECommerce",
	},
	{
		id: "fintech-banking-ui",
		title: "Modern Digital Banking & Payments Interface",
		category: "Sales & Commerce",
		featured: false,
		badge: "FinTech Experience",
		clientOrEntity: "Wasi Finance / Digital Finance",
		summary:
			"High-trust modern banking and financial services web application engineered for clarity, speed, and conversion.",
		problem:
			"Financial products require clean information hierarchy and responsive layouts to earn customer confidence on desktop and mobile.",
		architecture:
			"Modular component architecture styled for crisp financial data presentation and fast rendering.",
		highlights: [
			"Clean transaction, billing, and card feature showcases",
			"Fast client-side rendering deployed to production",
		],
		metrics: ["Live Deployment", "FinTech UX", "High Trust"],
		image: bankapp,
		liveUrl: "https://voluble-axolotl-534afa.netlify.app/",
		repoUrl: null,
	},
	{
		id: "workforce-hr-analytics",
		title: "Workforce Absenteeism Prediction & HR Operations Suite",
		category: "Data, ML & Geospatial",
		featured: false,
		badge: "Workforce & Shift ML",
		clientOrEntity: "Operations & HR Intelligence",
		summary:
			"Predictive machine learning and HR operations analytics identifying key drivers of staff absenteeism and shift reliability.",
		problem:
			"Unplanned staff and operator absences disrupt dispatch schedules, warehouse throughput, and SLA commitments.",
		architecture:
			"Automated preprocessing, predictive modeling, and interactive HR operational preference dashboards.",
		highlights: [
			"Predicts absenteeism risk factors across distance, tenure, and scheduling patterns",
			"Supports proactive shift planning and workforce retention strategies",
		],
		metrics: ["Predictive ML", "HR Analytics", "Shift Planning"],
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
		badge: "Applied ML Apps",
		clientOrEntity: "Automated Decision Systems",
		summary:
			"Suite of deployed ML applications and predictive models covering customer credit approval scoring, automated SMS/email spam classification, and item recommendations.",
		problem:
			"Growing businesses waste manual hours screening applications, filtering messages, and matching catalog items without automated decision support.",
		architecture:
			"Classification and recommendation models packaged into live interactive web applications for instant scoring.",
		highlights: [
			"Live deployed Email/SMS classification and recommendation apps",
			"Automated credit eligibility scoring pipeline for commercial risk screening",
		],
		metrics: ["Live ML Apps", "Credit Risk", "Automated Screening"],
		image: ECS,
		liveUrl: "https://emailspamclassification-sb4xawajku9yn6wyahuk4f.streamlit.app/",
		repoUrl: "https://github.com/Tiamz01/Predicting-Credit-Card-Approvals",
		secondaryImage: Creditcard,
		tertiaryImage: BKS,
	},
	{
		id: "lizan-media-api",
		title: "Lizan — Real-Time Streaming Platform",
		category: "Flagship Platforms",
		featured: false,
		badge: "Live Media Web App",
		clientOrEntity: "Media Web Platform",
		summary:
			"Real-time media discovery and streaming web app powered by live data synchronization and responsive audio controls.",
		problem:
			"Users expect instant search, smooth playback controls, and live chart updates across desktop and mobile browsers.",
		architecture:
			"Responsive web client with cached real-time API synchronization deployed on Vercel.",
		highlights: [
			"Real-time media updates with client-side caching and responsive player UI",
			"Fast production deployment on Vercel",
		],
		metrics: ["Live on Vercel", "Real-Time Sync", "Responsive UI"],
		image: lizan,
		liveUrl: "https://lizan-78ea.vercel.app/",
		repoUrl: "https://github.com/Tiamz01/Lizan",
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
		title: "Core System & Security Architecture",
		description:
			"We build a secure relational foundation with role-based permissions, audit trails, and clean business workflows.",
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
