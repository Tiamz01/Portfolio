import React from "react";
import { Compass, Target } from "lucide-react";
import { VISION_GOALS } from "../data/companyData";
import TiltCard from "../utils/TiltCard";
import ScrollReveal from "../utils/ScrollReveal";
import { getCardSurfaceClass } from "../utils/cardGradients";

const OBJECTIVE_GRADIENTS = { 0: "sky", 2: "amber" };

const VisionGoals = () => {
	return (
		<section id="vision" className="border-t border-slate-200 bg-white dark:border-slate-800/80 dark:bg-[#070B14]">
			<div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				<ScrollReveal className="max-w-3xl">
					<p className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-300">
						Direction &amp; Purpose
					</p>
					<h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1736] dark:text-white sm:text-4xl">
						Our Vision &amp; Strategic Goals
					</h2>
				</ScrollReveal>

				<div className="mt-10 grid gap-6 lg:grid-cols-2">
					<ScrollReveal delay={0.05}>
						<TiltCard maxTilt={5} className="h-full">
							<div className="glass-panel rounded-2xl p-7 border-sky-200 dark:border-cyan-500/25 h-full">
								<div className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-sky-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
									<Compass className="h-4 w-4" />
									{VISION_GOALS.visionTitle}
								</div>
								<p className="mt-5 text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-xl">
									{VISION_GOALS.visionStatement}
								</p>
							</div>
						</TiltCard>
					</ScrollReveal>

					<ScrollReveal delay={0.1}>
						<TiltCard maxTilt={5} className="h-full">
							<div className="glass-panel rounded-2xl p-7 border-amber-200 dark:border-amber-400/25 h-full">
								<div className="inline-flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-amber-700 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300">
									<Target className="h-4 w-4" />
									{VISION_GOALS.goalTitle}
								</div>
								<p className="mt-5 text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-xl">
									{VISION_GOALS.goalStatement}
								</p>
							</div>
						</TiltCard>
					</ScrollReveal>
				</div>

				<div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
					{VISION_GOALS.objectives.map((obj, idx) => (
						<ScrollReveal key={obj.code} delay={idx * 0.07}>
							<TiltCard maxTilt={8} className="h-full">
								<div
									className={`card-elevated rounded-2xl border p-5 hover:border-sky-300 dark:hover:border-cyan-500/40 transition-colors h-full ${getCardSurfaceClass(
										idx,
										OBJECTIVE_GRADIENTS,
										"border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0C1323]"
									)}`}
								>
									<span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
										{obj.code}
									</span>
									<h3 className="mt-2 text-base font-bold text-[#0B1736] dark:text-white">
										{obj.title}
									</h3>
									<p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
										{obj.detail}
									</p>
								</div>
							</TiltCard>
						</ScrollReveal>
					))}
				</div>
			</div>
		</section>
	);
};

export default VisionGoals;
