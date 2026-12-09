import React from "react";
import { motion } from "framer-motion";
import { TECH_STACK } from "../data/companyData";

const Skills = () => {
	return (
		<section id="stack" className="border-t border-slate-800/80 bg-[#090E1A]">
			<div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration: 0.45 }}
					className="max-w-2xl"
				>
					<p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
						Engineering &amp; Trade Stack
					</p>
					<h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
						Battle-Tested Technologies Across Web, APIs, ML &amp; Trade Ops
					</h2>
				</motion.div>

				<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{TECH_STACK.map((category, idx) => (
						<motion.div
							key={category.group}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: "some" }}
							transition={{ duration: 0.4, delay: idx * 0.08 }}
							whileHover={{ y: -4 }}
							className="rounded-2xl border border-slate-800 bg-[#0D1426] p-6 hover:border-cyan-500/40 transition-colors"
						>
							<h3 className="text-sm font-bold text-white">{category.group}</h3>
							<div className="mt-4 flex flex-wrap gap-2">
								{category.items.map((item) => (
									<span
										key={item}
										className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 text-xs font-mono text-slate-300"
									>
										{item}
									</span>
								))}
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Skills;