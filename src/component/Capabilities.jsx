import React from "react";
import { Code2, Globe2, ShoppingBag, Handshake, Check } from "lucide-react";
import { ENTERPRISE_SERVICES } from "../data/companyData";
import TiltCard from "../utils/TiltCard";
import ScrollReveal from "../utils/ScrollReveal";
import { getCardSurfaceClass } from "../utils/cardGradients";

const SERVICE_GRADIENTS = { 0: "sky", 2: "emerald" };

const PILLAR_ICONS = {
	"digital-tech": Code2,
	"sourcing-procurement": Globe2,
	"ecommerce-ranbeo": ShoppingBag,
	"commercial-ventures": Handshake,
};

const ACCENT_STYLES = {
	cyan: {
		badge: "text-sky-700 dark:text-cyan-300",
		iconWrap:
			"border-sky-200 bg-sky-50 text-sky-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300",
		hover: "hover:border-sky-300 dark:hover:border-cyan-500/45",
	},
	amber: {
		badge: "text-amber-700 dark:text-amber-300",
		iconWrap:
			"border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",
		hover: "hover:border-amber-300 dark:hover:border-amber-500/45",
	},
	emerald: {
		badge: "text-emerald-700 dark:text-emerald-300",
		iconWrap:
			"border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300",
		hover: "hover:border-emerald-300 dark:hover:border-emerald-500/45",
	},
	indigo: {
		badge: "text-indigo-700 dark:text-indigo-300",
		iconWrap:
			"border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300",
		hover: "hover:border-indigo-300 dark:hover:border-indigo-500/45",
	},
};

const Capabilities = () => {
	return (
		<section id="solutions" className="bg-slate-50 dark:bg-[#070B14]">
			<div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				<ScrollReveal className="max-w-3xl">
					<p className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-300">
						Enterprise Services &amp; Commercial Scope
					</p>
					<h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1736] dark:text-white sm:text-4xl">
						Technology, Global Sourcing, Ranbeo E-Commerce &amp; Commercial Partnerships
					</h2>
					<p className="mt-4 text-base text-slate-600 dark:text-slate-400">
						Noqtre Horizon Enterprises Limited bridges software and data engineering with real-world
						supply chain execution—supporting enterprise clients, trade partners, and scalable
						commercial ventures.
					</p>
				</ScrollReveal>

				<div className="mt-12 grid gap-6 md:grid-cols-2">
					{ENTERPRISE_SERVICES.map((service, index) => {
						const Icon = PILLAR_ICONS[service.id] || Code2;
						const style = ACCENT_STYLES[service.accent] || ACCENT_STYLES.cyan;

						return (
							<ScrollReveal key={service.id} delay={index * 0.08}>
								<TiltCard maxTilt={5} className="h-full">
									<div
										className={`card-elevated rounded-2xl border p-6 sm:p-7 transition-all duration-300 h-full ${getCardSurfaceClass(
											index,
											SERVICE_GRADIENTS,
											"glass-panel"
										)} ${style.hover}`}
									>
										<div className="flex items-center justify-between gap-4">
											<span className={`text-[11px] font-mono uppercase tracking-wider ${style.badge}`}>
												{service.badge}
											</span>
											<div className={`rounded-xl border p-2.5 ${style.iconWrap}`}>
												<Icon className="h-5 w-5" />
											</div>
										</div>

										<h3 className="mt-4 text-xl font-bold text-[#0B1736] dark:text-white">
											{service.title}
										</h3>
										<p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
											{service.summary}
										</p>

										<ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
											{service.deliverables.map((item) => (
												<li
													key={item}
													className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 sm:text-sm"
												>
													<Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
													<span>{item}</span>
												</li>
											))}
										</ul>
									</div>
								</TiltCard>
							</ScrollReveal>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default Capabilities;
