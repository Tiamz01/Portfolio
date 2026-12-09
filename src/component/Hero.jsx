import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Truck, BarChart3, Sparkles } from "lucide-react";
import HashLink from "../utils/HashLink";
import { COMPANY_INFO, MARQUEE_CAPABILITIES } from "../data/companyData";

const SPOTLIGHT_SYSTEMS = [
	{
		icon: Layers,
		name: "Ranbeo Commerce & CBM Logistics",
		tag: "Live Production",
		detail: "Multi-vendor sales, escrow ledger, Paystack/Flutterwave & dynamic Air/Sea CBM engine.",
		accent: "text-amber-300 border-amber-500/30 bg-amber-500/10",
	},
	{
		icon: BarChart3,
		name: "SGIL Sales Management System",
		tag: "Enterprise Ops",
		detail: "Centralized sales orders, stock control, customer invoicing & management reporting.",
		accent: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
	},
	{
		icon: ShieldCheck,
		name: "SentinelPIN Fraud Engine",
		tag: "< 85ms ML",
		detail: "FastAPI + Redis + LightGBM real-time authorization & anomaly scoring gateway.",
		accent: "text-indigo-300 border-indigo-500/30 bg-indigo-500/10",
	},
	{
		icon: Truck,
		name: "Lagos Geospatial Route Exposure",
		tag: "100m Grid",
		detail: "OpenStreetMap road network & flood-corridor risk intelligence across 20 Lagos LGAs.",
		accent: "text-cyan-300 border-cyan-500/30 bg-cyan-500/10",
	},
];

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.08 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 18 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const Hero = () => {
	return (
		<section className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern">
			<div className="pointer-events-none absolute -top-28 left-1/5 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px] animate-float-slow" />
			<div className="pointer-events-none absolute top-20 right-1/6 h-80 w-80 rounded-full bg-amber-500/10 blur-[120px] animate-float-slow" />
			<div className="pointer-events-none absolute -bottom-16 right-1/3 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px]" />

			<div className="relative mx-auto max-w-7xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
				<div className="grid gap-12 lg:grid-cols-12 lg:items-center">
					<motion.div
						className="lg:col-span-7"
						variants={containerVariants}
						initial="hidden"
						animate="visible"
					>
						<motion.div
							variants={itemVariants}
							className="gold-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-amber-200"
						>
							<span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
							{COMPANY_INFO.legalName}
						</motion.div>

						<motion.h1
							variants={itemVariants}
							className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]"
						>
							Engineering{" "}
							<span className="gradient-headline">Technology, Commerce &amp; Global Trade</span>{" "}
							That Scale Real Businesses.
						</motion.h1>

						<motion.p
							variants={itemVariants}
							className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
						>
							{COMPANY_INFO.heroSummary}
						</motion.p>

						<motion.div
							variants={itemVariants}
							className="mt-6 grid gap-2.5 sm:grid-cols-2 max-w-xl text-sm text-slate-200"
						>
							{[
								"Digital & Technological Business Solutions",
								"Cross-Border Sourcing & Procurement",
								"Ranbeo E-Commerce & CBM Logistics",
								"Open to Strategic Commercial Ventures",
							].map((point) => (
								<div key={point} className="flex items-center gap-2">
									<CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
									<span>{point}</span>
								</div>
							))}
						</motion.div>

						<motion.div variants={itemVariants} className="mt-9 flex flex-wrap items-center gap-4">
							<HashLink
								to="/#logistics-blueprint"
								smooth
								className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all hover:-translate-y-0.5"
							>
								Explore Logistics System Blueprint
								<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
							</HashLink>
							<HashLink
								to="/#works"
								smooth
								className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-amber-100 hover:border-amber-400/70 hover:bg-slate-900 transition-all hover:-translate-y-0.5"
							>
								<Sparkles className="h-4 w-4 text-amber-400" />
								View Handled Projects
							</HashLink>
						</motion.div>
					</motion.div>

					<motion.div
						className="lg:col-span-5"
						initial={{ opacity: 0, x: 24 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
					>
						<div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-2xl shadow-cyan-950/30">
							<div className="flex items-center justify-between border-b border-slate-800 pb-4">
								<div>
									<p className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
										Proven Production Track Record
									</p>
									<h2 className="mt-1 text-lg font-bold text-white">
										Systems &amp; Ventures by Noqtre Horizon
									</h2>
								</div>
								<span className="rounded-md bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-mono text-emerald-300">
									Verified
								</span>
							</div>

							<div className="mt-4 space-y-3">
								{SPOTLIGHT_SYSTEMS.map((item, idx) => {
									const Icon = item.icon;
									return (
										<motion.div
											key={item.name}
											initial={{ opacity: 0, y: 12 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ delay: 0.25 + idx * 0.08, duration: 0.4 }}
											whileHover={{ x: 4 }}
											className="rounded-xl border border-slate-800/90 bg-slate-900/65 p-3.5 hover:border-cyan-500/40 transition-colors"
										>
											<div className="flex items-start justify-between gap-3">
												<div className="flex items-center gap-2.5">
													<div className={`rounded-lg border p-2 ${item.accent}`}>
														<Icon className="h-4 w-4" />
													</div>
													<h3 className="text-sm font-semibold text-white">{item.name}</h3>
												</div>
												<span className="shrink-0 rounded bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-300">
													{item.tag}
												</span>
											</div>
											<p className="mt-2 text-xs leading-relaxed text-slate-400">{item.detail}</p>
										</motion.div>
									);
								})}
							</div>
						</div>
					</motion.div>
				</div>

				<motion.div
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.45, duration: 0.5 }}
					className="mt-14 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-4"
				>
					{COMPANY_INFO.stats.map((stat) => (
						<div
							key={stat.label}
							className="rounded-xl border border-slate-800/80 bg-slate-900/45 px-4 py-3.5 hover:border-slate-700 transition-colors"
						>
							<div className="text-lg font-bold text-white sm:text-xl">{stat.value}</div>
							<div className="mt-0.5 text-xs text-slate-400">{stat.label}</div>
						</div>
					))}
				</motion.div>
			</div>

			{/* Continuous capabilities ticker */}
			<div className="border-t border-slate-800/80 bg-slate-950/70 py-3 overflow-hidden">
				<div className="animate-marquee gap-8 items-center">
					{[...MARQUEE_CAPABILITIES, ...MARQUEE_CAPABILITIES].map((cap, index) => (
						<div
							key={`${cap}-${index}`}
							className="flex items-center gap-3 text-xs font-mono uppercase tracking-wider text-slate-400 shrink-0"
						>
							<span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
							<span>{cap}</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Hero;
