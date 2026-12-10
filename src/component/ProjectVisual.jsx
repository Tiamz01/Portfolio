import React from "react";
import {
	Globe,
	ShieldAlert,
	MapPin,
	BarChart2,
	Sparkles,
	PackageCheck,
	TrendingUp,
	Smartphone,
	Briefcase,
	Code2,
} from "lucide-react";

const THEME_CONFIG = {
	ranbeo: {
		bg: "from-amber-500/20 via-slate-900 to-cyan-500/20",
		icon: Globe,
		iconColor: "text-amber-300",
		title: "RANBEO.COM",
		subtitle: "B2B/B2C Commerce • Escrow • Dynamic CBM Logistics",
		pills: ["Air & Sea CBM", "Escrow Ledger", "China Hub Routing"],
	},
	sgil: {
		bg: "from-emerald-500/20 via-slate-900 to-teal-500/20",
		icon: PackageCheck,
		iconColor: "text-emerald-300",
		title: "SGIL SALES SUITE",
		subtitle: "POS • Stock Control • Invoicing • Sales Ledger",
		pills: ["Order Processing", "Inventory Alerts", "Revenue Reports"],
	},
	sentinel: {
		bg: "from-indigo-500/25 via-slate-900 to-cyan-500/20",
		icon: ShieldAlert,
		iconColor: "text-indigo-300",
		title: "SENTINELPIN ENGINE",
		subtitle: "ISO 8583 Behavioral Fraud & Step-Up Scoring",
		pills: ["Live Streamlit App", "SHAP Explainability", "83.92 ms p95"],
	},
	geospatial: {
		bg: "from-cyan-500/20 via-slate-900 to-emerald-500/20",
		icon: MapPin,
		iconColor: "text-cyan-300",
		title: "LAGOS STATE 100M GRID",
		subtitle: "Geospatial Flood & Road-Corridor Exposure ML",
		pills: ["20 Lagos LGAs", "Road Network Risk", "Policy Insights"],
	},
	tiamztech: {
		bg: "from-sky-500/20 via-slate-900 to-cyan-500/20",
		icon: Code2,
		iconColor: "text-sky-300",
		title: "TIAMZTECH.VERCEL.APP",
		subtitle: "Engineering & Digital Solutions Showcase",
		pills: ["Live on Vercel", "Software & Data", "Product Delivery"],
	},
	astra: {
		bg: "from-amber-500/20 via-slate-900 to-indigo-500/20",
		icon: TrendingUp,
		iconColor: "text-amber-300",
		title: "ASTRA MENTORSHIP",
		subtitle: "Forex & Synthetic Indices Learning Portal",
		pills: ["Live on Vercel", "6-Module Curriculum", "Waitlist Funnel"],
	},
	vendotrak: {
		bg: "from-emerald-500/20 via-slate-900 to-cyan-500/20",
		icon: Briefcase,
		iconColor: "text-emerald-300",
		title: "VENDOTRAK.COM",
		subtitle: "SupplierHub & Procure 360 B2B Procurement Network",
		pills: ["Partner Network", "RFQ to Payment", "Live Production"],
	},
	communityplus: {
		bg: "from-purple-500/20 via-slate-900 to-indigo-500/20",
		icon: Smartphone,
		iconColor: "text-purple-300",
		title: "COMMUNITYPLUS APP",
		subtitle: "Mobile Community & Service Coordination Platform",
		pills: ["Partner Network", "Mobile App", "Member Engagement"],
	},
	bi: {
		bg: "from-sky-500/20 via-slate-900 to-indigo-500/20",
		icon: BarChart2,
		iconColor: "text-sky-300",
		title: "COMMERCIAL BI & SQL",
		subtitle: "Store Sales, Invoice & Cohort Analytics",
		pills: ["Sales Analytics", "Power BI", "Territory Revenue"],
	},
	psychedelia: {
		bg: "from-purple-500/20 via-slate-900 to-cyan-500/20",
		icon: Sparkles,
		iconColor: "text-purple-300",
		title: "PSYCHEDELIA WEBGL",
		subtitle: "Interactive 3D Data & EdTech Experience",
		pills: ["Live on Vercel", "3D WebGL", "Interactive UI"],
	},
};

const ProjectVisual = ({ project, heightClass = "h-48" }) => {
	if (project.image) {
		return (
			<div className={`relative ${heightClass} w-full overflow-hidden bg-slate-900`}>
				<img
					src={project.image}
					alt={project.title}
					className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
					loading="lazy"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent opacity-80" />
			</div>
		);
	}

	const theme = THEME_CONFIG[project.visualTheme] || THEME_CONFIG.ranbeo;
	const Icon = theme.icon;

	return (
		<div
			className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br ${theme.bg} p-5 flex flex-col justify-between border-b border-slate-800/80`}
		>
			<div className="flex items-center justify-between">
				<span className="font-mono text-[11px] uppercase tracking-wider text-slate-300 bg-slate-950/60 border border-slate-700/60 px-2.5 py-1 rounded-md">
					{theme.title}
				</span>
				<div className="rounded-xl bg-slate-950/60 border border-slate-700/60 p-2">
					<Icon className={`h-5 w-5 ${theme.iconColor}`} />
				</div>
			</div>

			<div>
				<p className="text-xs font-medium text-slate-200">{theme.subtitle}</p>
				<div className="mt-2.5 flex flex-wrap gap-1.5">
					{theme.pills.map((pill) => (
						<span
							key={pill}
							className="rounded bg-slate-950/70 border border-slate-700/60 px-2 py-0.5 text-[10px] font-mono text-slate-300"
						>
							{pill}
						</span>
					))}
				</div>
			</div>
		</div>
	);
};

export default ProjectVisual;
