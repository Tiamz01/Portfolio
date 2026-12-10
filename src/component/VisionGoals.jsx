import React from "react";
import { motion } from "framer-motion";
import { Compass, Target } from "lucide-react";
import { VISION_GOALS } from "../data/companyData";

const VisionGoals = () => {
	return (
		<section id="vision" className="border-t border-slate-200 bg-white dark:border-slate-800/80 dark:bg-[#070B14]">
			<div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration: 0.45 }}
					className="max-w-3xl"
				>
					<p className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-300">
						Direction &amp; Purpose
					</p>
					<h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1736] dark:text-white sm:text-4xl">
						Our Vision &amp; Strategic Goals
					</h2>
				</motion.div>

				<div className="mt-10 grid gap-6 lg:grid-cols-2">
					<motion.div
						initial={{ opacity: 0, x: -18 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: "some" }}
						transition={{ duration: 0.45 }}
						className="glass-panel rounded-2xl p-7 border-sky-200 dark:border-cyan-500/25"
					>
						<div className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-sky-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
							<Compass className="h-4 w-4" />
							{VISION_GOALS.visionTitle}
						</div>
						<p className="mt-5 text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-xl">
							{VISION_GOALS.visionStatement}
						</p>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 18 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: "some" }}
						transition={{ duration: 0.45 }}
						className="glass-panel rounded-2xl p-7 border-amber-200 dark:border-amber-400/25"
					>
						<div className="inline-flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-amber-700 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300">
							<Target className="h-4 w-4" />
							{VISION_GOALS.goalTitle}
						</div>
						<p className="mt-5 text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-xl">
							{VISION_GOALS.goalStatement}
						</p>
					</motion.div>
				</div>

				<div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
					{VISION_GOALS.objectives.map((obj, idx) => (
						<motion.div
							key={obj.code}
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: "some" }}
							transition={{ duration: 0.35, delay: idx * 0.07 }}
							whileHover={{ y: -3 }}
							className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:border-sky-300 dark:border-slate-800 dark:bg-[#0C1323] dark:hover:border-cyan-500/40 transition-colors"
						>
							<span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
								{obj.code}
							</span>
							<h3 className="mt-2 text-base font-bold text-[#0B1736] dark:text-white">{obj.title}</h3>
							<p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
								{obj.detail}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default VisionGoals;
