export const LOGISTICS_MODULES = [
	{
		id: "dispatch-waybill",
		tabLabel: "01. Dispatch & Waybill",
		title: "Consignment, Fleet & Dispatch Command",
		subtitle: "End-to-end shipment lifecycle from booking to verified electronic Proof of Delivery (POD).",
		provenFoundation: "Backed by Ranbeo's live multi-stage order & shipment tracking architecture.",
		workflow: [
			"Customer or dispatcher creates consignment with weight, volume (CBM), origin hub, and destination.",
			"Automated driver & vehicle assignment with capacity checks and waybill QR/ID generation.",
			"Live milestone checkpoints: Picked Up → Hub Consolidated → In Transit → Out for Delivery → Delivered (POD).",
			"Instant automated WhatsApp/Email milestone alerts via Resend/webhook pipelines.",
		],
		mockMetrics: [
			{ label: "Active Consignments", value: "148", trend: "Live Queue" },
			{ label: "On-Time Dispatch", value: "96.4%", trend: "SLA Target" },
			{ label: "Pending PODs", value: "12", trend: "Auto-Tracked" },
		],
		stack: ["Next.js / React", "PostgreSQL + RLS", "State Machine Engine", "Automated Alerts"],
	},
	{
		id: "pricing-routing",
		tabLabel: "02. Dynamic Pricing & Hubs",
		title: "Dynamic Freight Pricing & Warehouse Routing",
		subtitle: "Eliminate manual quoting errors with admin-controlled rate cards and multi-hub routing rules.",
		provenFoundation: "Built on the exact dynamic Air/Sea CBM & partner-hub engine running in Ranbeo.",
		workflow: [
			"Configurable rate tables by corridor, cargo class, weight/CBM, customs duty, and handling fees.",
			"Instant customer quote calculator at checkout or sales desk—with safe fallback defaults.",
			"Seamless support for company-owned fleet, partner hubs, and third-party/custom freight agents.",
			"Role-protected admin panel: only authorized directors can modify rate cards or hub addresses.",
		],
		mockMetrics: [
			{ label: "Quote Accuracy", value: "100%", trend: "Rule-Driven" },
			{ label: "Supported Modes", value: "Road / Air / Sea", trend: "Multi-Modal" },
			{ label: "Rate Update Time", value: "< 5 sec", trend: "Zero Code" },
		],
		stack: ["Dynamic Rate Engine", "Admin RLS Controls", "Multi-Hub Routing", "REST API"],
	},
	{
		id: "corridor-risk",
		tabLabel: "03. Geospatial Route Risk",
		title: "Corridor Intelligence & Weather/Road Exposure",
		subtitle: "Protect fleet schedules and cargo using geospatial road-network and flood-risk intelligence.",
		provenFoundation: "Powered by our Lagos 100m Geospatial ML & OpenStreetMap road-exposure pipeline.",
		workflow: [
			"Overlays OpenStreetMap road networks against terrain elevation, drainage, and peak rainfall grids.",
			"Flags high-risk flood or bottleneck corridors before trucks are dispatched on vulnerable routes.",
			"Quantifies ETA variance risk so dispatchers can proactively reroute vehicles and notify clients.",
			"Tracks historical corridor delays to optimize hub placement and morning dispatch windows.",
		],
		mockMetrics: [
			{ label: "Grid Resolution", value: "100m", trend: "Spatial ML" },
			{ label: "Lagos Coverage", value: "20 LGAs", trend: "Road Vectors" },
			{ label: "Risk Explainability", value: "SHAP", trend: "Clear Drivers" },
		],
		stack: ["Python Geospatial", "OpenStreetMap", "LightGBM + SHAP", "Interactive Map UI"],
	},
	{
		id: "billing-fraud",
		tabLabel: "04. Billing & Anomaly Guard",
		title: "Invoicing, Ledger Reconciliation & Anomaly Detection",
		subtitle: "Stop revenue leakage with automated waybill billing, escrow/payout tracking, and AI risk flags.",
		provenFoundation: "Combines Ranbeo's ledger/receipt engine + SentinelPIN's sub-85ms anomaly scoring.",
		workflow: [
			"Every completed waybill automatically generates itemized invoices, tax/commission splits, and digital receipts.",
			"Supports card/transfer verification (Paystack/Flutterwave) plus B2B credit-line settlement tracking.",
			"Real-time anomaly scoring flags abnormal fuel claims, duplicate payouts, or off-route expenses.",
			"Immutable audit logs track every price override, refund, and balance adjustment.",
		],
		mockMetrics: [
			{ label: "Scoring Latency", value: "< 85 ms", trend: "SentinelPIN Core" },
			{ label: "Ledger Integrity", value: "100%", trend: "Audit Logged" },
			{ label: "Reconciliation", value: "Automated", trend: "Zero Spreadsheets" },
		],
		stack: ["Paystack / Flutterwave", "FastAPI + Redis", "Immutable Audit Log", "Automated PDF/Email"],
	},
];

export const LOGISTICS_ROADMAP = [
	{
		phase: "Phase 1 (Weeks 1–3)",
		title: "Core Dispatch, Waybill & Billing MVP",
		items: [
			"Client booking & dispatcher portal with waybill IDs",
			"Dynamic rate calculator & automated invoice/receipt generation",
			"PostgreSQL database with role-based staff/driver/admin permissions",
		],
	},
	{
		phase: "Phase 2 (Weeks 4–6)",
		title: "Live Tracking, Driver App & Financial Controls",
		items: [
			"Driver status updates, electronic Proof of Delivery (POD), and customer tracking links",
			"Automated email/SMS/WhatsApp milestone notifications",
			"Fleet expense logging, customer ledger, and payment gateway reconciliation",
		],
	},
	{
		phase: "Phase 3 (Weeks 7+)",
		title: "Executive BI, Corridor Risk & Predictive ML",
		items: [
			"Fleet utilization, cost-per-km, and on-time delivery (OTD) executive dashboard",
			"Geospatial corridor delay/flood advisory overlays for Lagos & interstate routes",
			"Automated fuel/expense anomaly alerts and workforce shift reliability insights",
		],
	},
];
