import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Truck, CheckCircle2, ArrowRight, Sparkles, Layers } from "lucide-react";
import HashLink from "../utils/HashLink";
import { LOGISTICS_MODULES, LOGISTICS_ROADMAP } from "../data/logisticsBlueprintData";

const LogisticsBlueprint = () => {
	const [activeModuleId, setActiveModuleId] = useState(LOGISTICS_MODULES[0].id);

	const activeModule =
		LOGISTICS_MODULES.find((mod) => mod.id === activeModuleId) || LOGISTICS_MODULES[0];

	return (
		<section id="logistics-blueprint" className="border-t border-slate-800/80 bg-[#070B14]">
			<div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration: 0.45 }}
					className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
				>
					<div className="max-w-3xl">
						<div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300">
							<Truck className="h-3.5 w-3.5" />
							Interactive Solution Blueprint — Logistics &amp; Fleet Operations
						</div>
						<h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
							How Noqtre Horizon Architects Your Logistics Management System
						</h2>
						<p className="mt-3 text-base text-slate-400">
							Explore the 4 core operational modules we combine—drawing directly from our production
							freight engine in <strong className="text-slate-200">Ranbeo</strong>, our{" "}
							<strong className="text-slate-200">SGIL</strong> sales/billing controls,{" "}
							<strong className="text-slate-200">Lagos Geospatial</strong> corridor analytics, and{" "}
							<strong className="text-slate-200">SentinelPIN</strong> anomaly detection.
						</p>
					</div>

					<HashLink
						to="/#contact-section"
						smooth
						className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-cyan-500 transition-all hover:-translate-y-0.5"
					>
						Scope Your Logistics System
						<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
					</HashLink>
				</motion.div>

				<div className="mt-10 grid gap-6 lg:grid-cols-12">
					<div className="space-y-3 lg:col-span-4">
						{LOGISTICS_MODULES.map((mod) => {
							const isSelected = mod.id === activeModule.id;
							return (
								<button
									key={mod.id}
									type="button"
									onClick={() => setActiveModuleId(mod.id)}
									className={`relative w-full rounded-xl border p-4 text-left transition-colors ${
										isSelected
											? "border-cyan-400/60"
											: "border-slate-800 bg-slate-900/50 hover:border-slate-700"
									}`}
								>
									{isSelected && (
										<motion.span
											layoutId="blueprintTabHighlight"
											transition={{ type: "spring", stiffness: 360, damping: 32 }}
											className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/15 to-indigo-500/10 shadow-lg shadow-cyan-950/30"
										/>
									)}
									<div className="relative z-10">
										<div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
											{mod.tabLabel}
										</div>
										<div className="mt-1 text-base font-bold text-white">{mod.title}</div>
										<div className="mt-1 text-xs text-slate-400 line-clamp-2">{mod.subtitle}</div>
									</div>
								</button>
							);
						})}
					</div>

					<div className="lg:col-span-8">
						<div className="glass-panel rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between">
							<AnimatePresence mode="wait">
								<motion.div
									key={activeModule.id}
									initial={{ opacity: 0, y: 12 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -8 }}
									transition={{ duration: 0.25 }}
								>
									<div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
										<div>
											<span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
												Proposed Module Architecture
											</span>
											<h3 className="mt-1 text-2xl font-bold text-white">{activeModule.title}</h3>
										</div>
										<span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200">
											<Sparkles className="h-3.5 w-3.5" />
											Interactive Preview
										</span>
									</div>

									<div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 sm:text-sm">
										<strong>Proven Foundation:</strong> {activeModule.provenFoundation}
									</div>

									<div className="mt-6 grid gap-3 sm:grid-cols-3">
										{activeModule.mockMetrics.map((metric) => (
											<div
												key={metric.label}
												className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
											>
												<div className="text-[11px] font-mono uppercase text-slate-400">
													{metric.label}
												</div>
												<div className="mt-1 text-xl font-bold text-white">{metric.value}</div>
												<div className="mt-1 text-[11px] font-mono text-emerald-300">
													{metric.trend}
												</div>
											</div>
										))}
									</div>

									<div className="mt-6">
										<h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
											Operational Workflow
										</h4>
										<ul className="mt-3 space-y-2.5">
											{activeModule.workflow.map((step) => (
												<li key={step} className="flex items-start gap-2.5 text-sm text-slate-200">
													<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
													<span>{step}</span>
												</li>
											))}
										</ul>
									</div>

									<div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
										<div className="flex flex-wrap gap-2">
											{activeModule.stack.map((tech) => (
												<span
													key={tech}
													className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-300"
												>
													{tech}
												</span>
											))}
										</div>
									</div>
								</motion.div>
							</AnimatePresence>
						</div>
					</div>
				</div>

				<div className="mt-12">
					<div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
						<Layers className="h-4 w-4" />
						Phased Delivery Roadmap
					</div>
					<div className="mt-4 grid gap-5 md:grid-cols-3">
						{LOGISTICS_ROADMAP.map((stage, idx) => (
							<motion.div
								key={stage.phase}
								initial={{ opacity: 0, y: 18 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: "some" }}
								transition={{ duration: 0.4, delay: idx * 0.08 }}
								whileHover={{ y: -3 }}
								className="rounded-2xl border border-slate-800 bg-[#0C1323] p-6 hover:border-slate-700 transition-colors"
							>
								<span className="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-1 text-[11px] font-mono text-indigo-300">
									{stage.phase}
								</span>
								<h3 className="mt-3 text-lg font-bold text-white">{stage.title}</h3>
								<ul className="mt-4 space-y-2">
									{stage.items.map((item) => (
										<li key={item} className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm">
											<CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
											<span>{item}</span>
										</li>
									))}
								</ul>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default LogisticsBlueprint;
