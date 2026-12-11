import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, FileSearch } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import { PROJECTS, PROJECT_CATEGORIES } from "../data/companyData";
import ProjectVisual from "./ProjectVisual";
import ProjectModal from "./ProjectModal";
import TiltCard from "../utils/TiltCard";
import MagneticButton from "../utils/MagneticButton";
import ScrollReveal from "../utils/ScrollReveal";
import { getCardSurfaceClass } from "../utils/cardGradients";

const PROJECT_GRADIENTS = {
	0: "amber",
	2: "indigo",
	4: "emerald",
	6: "sky",
	9: "amber",
	12: "emerald",
	14: "indigo",
};

const Portfolio = ({ previewOnly = false }) => {
	const [activeCategory, setActiveCategory] = useState("All");
	const [selectedProject, setSelectedProject] = useState(null);

	const displayedProjects = useMemo(() => {
		if (previewOnly) {
			return PROJECTS.slice(0, 3);
		}
		if (activeCategory === "All") return PROJECTS;
		return PROJECTS.filter((proj) => proj.category === activeCategory);
	}, [activeCategory, previewOnly]);

	return (
		<section id="works" className="border-t border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-[#090E1A]">
			<div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				<ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
					<div className="max-w-2xl">
						<p className="text-xs font-mono uppercase tracking-widest text-sky-700 dark:text-cyan-400">
							{previewOnly ? "Featured Case Studies" : "Complete Project Directory"}
						</p>
						<h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1736] dark:text-white sm:text-4xl">
							Systems Built Across Commerce, Sales Management, Logistics &amp; Data
						</h2>
						<p className="mt-3 text-base text-slate-600 dark:text-slate-400">
							Click any project to inspect its business problem, solution design, and live links.
						</p>
					</div>

					{!previewOnly && (
						<div
							className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-950/70"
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
											isActive
												? "text-white"
												: "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
										}`}
									>
										{isActive && (
											<motion.span
												layoutId="categoryFilterPill"
												transition={{ type: "spring", stiffness: 380, damping: 32 }}
												className="absolute inset-0 rounded-xl bg-[#0B1736] shadow-md shadow-slate-900/15 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-indigo-600 dark:shadow-cyan-500/20"
											/>
										)}
										<span className="relative z-10">{category}</span>
									</button>
								);
							})}
						</div>
					)}
				</ScrollReveal>

				<motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					<AnimatePresence mode="popLayout">
						{displayedProjects.map((project, index) => (
							<motion.div
								layout
								key={project.id}
								initial={{ opacity: 0, y: 20, scale: 0.98 }}
								animate={{ opacity: 1, y: 0, scale: 1 }}
								exit={{ opacity: 0, scale: 0.96 }}
								transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
								className="h-full"
							>
								<TiltCard maxTilt={7} className="h-full">
									<article
										className={`card-elevated group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:border-sky-300 dark:hover:border-cyan-500/50 ${getCardSurfaceClass(
											index,
											PROJECT_GRADIENTS,
											project.featured
												? "border-amber-300 bg-white dark:border-amber-400/35 dark:bg-[#0D1426]"
												: "border-slate-200 bg-white dark:border-slate-800/90 dark:bg-[#0D1426]"
										)}`}
									>
										<div onClick={() => setSelectedProject(project)} className="cursor-pointer">
											<ProjectVisual project={project} heightClass="h-52" />
										</div>

										<div className="flex flex-1 flex-col p-6">
											<div className="flex items-center justify-between gap-2">
												<span className="text-[11px] font-mono uppercase tracking-wider text-sky-700 dark:text-cyan-300">
													{project.badge}
												</span>
												{project.featured && (
													<span className="rounded bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-mono text-amber-800 dark:bg-amber-500/15 dark:border-amber-400/35 dark:text-amber-300">
														Featured
													</span>
												)}
											</div>

											<h3
												onClick={() => setSelectedProject(project)}
												className="mt-2.5 cursor-pointer text-lg font-bold text-[#0B1736] group-hover:text-sky-700 dark:text-white dark:group-hover:text-cyan-300 transition-colors"
											>
												{project.title}
											</h3>

											<p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
												{project.summary}
											</p>

											<div className="mt-4 flex flex-wrap gap-1.5">
												{project.metrics.map((metric) => (
													<span
														key={metric}
														className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-mono text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-slate-200"
													>
														{metric}
													</span>
												))}
											</div>

											<div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
												<button
													type="button"
													onClick={() => setSelectedProject(project)}
													className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 dark:text-cyan-300 dark:hover:text-cyan-200"
												>
													<FileSearch className="h-3.5 w-3.5" />
													Project Brief
													<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
												</button>

												<div className="flex items-center gap-2.5">
													{project.liveUrl && (
														<a
															href={project.liveUrl}
															target="_blank"
															rel="noreferrer"
															title="Open live deployment"
															className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-600 hover:border-sky-300 hover:text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 transition-colors"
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
															className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-600 hover:border-sky-300 hover:text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 transition-colors"
														>
															<FaGithub className="h-4 w-4" />
														</a>
													)}
												</div>
											</div>
										</div>
									</article>
								</TiltCard>
							</motion.div>
						))}
					</AnimatePresence>
				</motion.div>

				{previewOnly && (
					<div className="mt-12 flex justify-center">
						<MagneticButton>
							<Link
								to="/projects"
								className="group inline-flex items-center gap-3 rounded-2xl bg-[#0B1736] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 hover:bg-[#142759] dark:bg-gradient-to-r dark:from-cyan-500 dark:to-indigo-600 dark:shadow-cyan-500/20 transition-all"
							>
								<span>See More Projects</span>
								<span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-mono font-bold text-slate-950">
									All {PROJECTS.length}
								</span>
								<ArrowRight className="h-4 w-4 text-amber-400 dark:text-white transition-transform group-hover:translate-x-1" />
							</Link>
						</MagneticButton>
					</div>
				)}
			</div>

			<ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
		</section>
	);
};

export default Portfolio;