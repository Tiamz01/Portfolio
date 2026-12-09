import React from "react";
import { Globe, ShieldAlert, MapPin, BarChart2, Sparkles, PackageCheck } from "lucide-react";

const THEME_CONFIG = {
	ranbeo: {
		bg: "from-amber-500/20 via-slate-900 to-cyan-500/20",
		icon: Globe,
		iconColor: "text-amber-300",
		title: "RANBEO.COM",
		subtitle: "B2B/B2C Commerce • Escrow • Dynamic CBM Logistics",
		pills: ["Air & Sea CBM", "Paystack / Flutterwave", "China Hub Routing"],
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
		pills: ["FastAPI + Redis", "LightGBM + SHAP", "83.92 ms p95"],
	},
	geospatial: {
		bg: "from-cyan-500/20 via-slate-900 to-emerald-500/20",
		icon: MapPin,
		iconColor: "text-cyan-300",
		title: "LAGOS 100M RISK GRID",
		subtitle: "Geospatial Flood & Road-Corridor Exposure ML",
		pills: ["20 Lagos LGAs", "OpenStreetMap Roads", "Spatial Block CV"],
	},
	bi: {
		bg: "from-sky-500/20 via-slate-900 to-indigo-500/20",
		icon: BarChart2,
		iconColor: "text-sky-300",
		title: "COMMERCIAL BI & SQL",
		subtitle: "Store Sales, Invoice & Cohort Analytics",
		pills: ["SQLite", "Power BI", "Territory Revenue"],
	},
	psychedelia: {
		bg: "from-purple-500/20 via-slate-900 to-cyan-500/20",
		icon: Sparkles,
		iconColor: "text-purple-300",
		title: "PSYCHEDELIA WEBGL",
		subtitle: "Next.js • TypeScript • Three.js Data Nebula",
		pills: ["App Router", "Three.js", "Framer Motion"],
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
