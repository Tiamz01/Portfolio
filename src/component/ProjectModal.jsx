import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, Layers, AlertCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProjectVisual from "./ProjectVisual";

const ProjectModal = ({ project, onClose }) => {
	useEffect(() => {
		if (!project) return undefined;
		const handleKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [project, onClose]);

	return (
		<AnimatePresence>
			{project && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.2 }}
					className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
					onClick={onClose}
					role="dialog"
					aria-modal="true"
					aria-labelledby="project-modal-title"
				>
					<motion.div
						initial={{ opacity: 0, scale: 0.94, y: 20 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.95, y: 12 }}
						transition={{ type: "spring", stiffness: 320, damping: 28 }}
						className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0B1120] shadow-2xl"
						onClick={(e) => e.stopPropagation()}
					>
						<button
							type="button"
							onClick={onClose}
							aria-label="Close case study"
							className="absolute right-4 top-4 z-20 rounded-lg border border-slate-700 bg-slate-900/90 p-2 text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
						>
							<X className="h-5 w-5" />
						</button>

						<ProjectVisual project={project} heightClass="h-56 sm:h-64" />

						<div className="p-6 sm:p-8">
							<div className="flex flex-wrap items-center gap-2">
								<span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-cyan-300">
									{project.category}
								</span>
								<span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-mono text-slate-300">
									{project.badge}
								</span>
							</div>

							<h3 id="project-modal-title" className="mt-4 text-2xl font-bold text-white sm:text-3xl">
								{project.title}
							</h3>
							<p className="mt-2 text-sm text-slate-400">
								Entity / Domain:{" "}
								<span className="text-slate-200 font-medium">{project.clientOrEntity}</span>
							</p>

							<p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
								{project.summary}
							</p>

							<div className="mt-6 grid gap-4 sm:grid-cols-2">
								<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
									<div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
										<AlertCircle className="h-4 w-4" />
										Business Challenge
									</div>
									<p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
										{project.problem}
									</p>
								</div>
								<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
									<div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
										<Layers className="h-4 w-4" />
										System Architecture
									</div>
									<p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
										{project.architecture}
									</p>
								</div>
							</div>

							<div className="mt-6">
								<h4 className="text-xs font-mono uppercase tracking-wider text-emerald-300">
									Key Capabilities &amp; Outcomes
								</h4>
								<ul className="mt-3 space-y-2.5">
									{project.highlights.map((item) => (
										<li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
											<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
											<span>{item}</span>
										</li>
									))}
								</ul>
							</div>

							<div className="mt-6 border-t border-slate-800 pt-5">
								<h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
									Technology Stack
								</h4>
								<div className="mt-3 flex flex-wrap gap-2">
									{project.stack.map((tech) => (
										<span
											key={tech}
											className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1 text-xs font-mono text-slate-200"
										>
											{tech}
										</span>
									))}
								</div>
							</div>

							{(project.liveUrl || project.repoUrl) && (
								<div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-5">
									{project.liveUrl && (
										<a
											href={project.liveUrl}
											target="_blank"
											rel="noreferrer"
											className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-cyan-400 hover:to-indigo-500 transition-all"
										>
											Visit Live System
											<ExternalLink className="h-4 w-4" />
										</a>
									)}
									{project.repoUrl && (
										<a
											href={project.repoUrl}
											target="_blank"
											rel="noreferrer"
											className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition-all"
										>
											<FaGithub className="h-4 w-4" />
											Inspect Repository
										</a>
									)}
								</div>
							)}
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default ProjectModal;
