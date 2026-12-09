import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, FileSearch } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROJECTS, PROJECT_CATEGORIES } from "../data/companyData";
import ProjectVisual from "./ProjectVisual";
import ProjectModal from "./ProjectModal";

const Portfolio = () => {
	const [activeCategory, setActiveCategory] = useState("All");
	const [selectedProject, setSelectedProject] = useState(null);

	const filteredProjects = useMemo(() => {
		if (activeCategory === "All") return PROJECTS;
		return PROJECTS.filter((proj) => proj.category === activeCategory);
	}, [activeCategory]);

	return (
		<section id="works" className="border-t border-slate-800/80 bg-[#090E1A]">
			<div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration: 0.45 }}
					className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
				>
					<div className="max-w-2xl">
						<p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
							Handled Projects &amp; Case Studies
						</p>
						<h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
							Systems Built Across Commerce, Sales Management, Logistics &amp; Data
						</h2>
						<p className="mt-3 text-base text-slate-400">
							Click any build to inspect its architecture, business problem solved, and technology stack.
						</p>
					</div>

					<div
						className="flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-slate-950/70 p-1.5"
						role="tablist"
						aria-label="Filter projects by category"
					>
						{PROJECT_CATEGORIES.map((category) => {
							const isActive = activeCategory === category;
							return (
								<button
									key={category}
									type="button"
									onClick={() => setActiveCategory(category)}
									className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
										isActive ? "text-white" : "text-slate-400 hover:text-white"
									}`}
								>
									{isActive && (
										<motion.span
											layoutId="categoryFilterPill"
											transition={{ type: "spring", stiffness: 380, damping: 32 }}
											className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-500/20"
										/>
									)}
									<span className="relative z-10">{category}</span>
								</button>
							);
						})}
					</div>
				</motion.div>

				<motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					<AnimatePresence mode="popLayout">
						{filteredProjects.map((project, index) => (
							<motion.article
								layout
								key={project.id}
								initial={{ opacity: 0, y: 20, scale: 0.98 }}
								animate={{ opacity: 1, y: 0, scale: 1 }}
								exit={{ opacity: 0, scale: 0.96 }}
								transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
								whileHover={{ y: -5 }}
								className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#0D1426] transition-colors duration-300 hover:border-cyan-500/50 ${
									project.featured
										? "border-amber-400/35 shadow-lg shadow-amber-950/20"
										: "border-slate-800/90"
								}`}
							>
								<div onClick={() => setSelectedProject(project)} className="cursor-pointer">
									<ProjectVisual project={project} heightClass="h-48" />
								</div>

								<div className="flex flex-1 flex-col p-6">
									<div className="flex items-center justify-between gap-2">
										<span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
											{project.badge}
										</span>
										{project.featured && (
											<span className="rounded bg-amber-500/15 border border-amber-400/35 px-2 py-0.5 text-[10px] font-mono text-amber-300">
												Featured
											</span>
										)}
									</div>

									<h3
										onClick={() => setSelectedProject(project)}
										className="mt-2.5 cursor-pointer text-lg font-bold text-white group-hover:text-cyan-300 transition-colors"
									>
										{project.title}
									</h3>

									<p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
										{project.summary}
									</p>

									<div className="mt-4 flex flex-wrap gap-1.5">
										{project.metrics.map((metric) => (
											<span
												key={metric}
												className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 text-[11px] font-mono text-slate-200"
											>
												{metric}
											</span>
										))}
									</div>

									<div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
										<button
											type="button"
											onClick={() => setSelectedProject(project)}
											className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
										>
											<FileSearch className="h-3.5 w-3.5" />
											Architecture Brief
											<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
										</button>

										<div className="flex items-center gap-2.5">
											{project.liveUrl && (
												<a
													href={project.liveUrl}
													target="_blank"
													rel="noreferrer"
													title="Open live deployment"
													className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
												>
													<ExternalLink className="h-4 w-4" />
												</a>
											)}
											{project.repoUrl && (
												<a
													href={project.repoUrl}
													target="_blank"
													rel="noreferrer"
													title="View source on GitHub"
													className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
												>
													<FaGithub className="h-4 w-4" />
												</a>
											)}
										</div>
									</div>
								</div>
							</motion.article>
						))}
					</AnimatePresence>
				</motion.div>
			</div>

			<ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
		</section>
	);
};

export default Portfolio;