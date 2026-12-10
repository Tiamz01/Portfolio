import React from "react";
import { Globe } from "lucide-react";

const ProjectVisual = ({ project, heightClass = "h-52" }) => {
	if (project.image) {
		return (
			<div
				className={`relative ${heightClass} w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800/80 dark:bg-slate-900`}
			>
				<img
					src={project.image}
					alt={project.title}
					className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
					loading="lazy"
				/>
				<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent dark:from-[#0B1120]/75" />
			</div>
		);
	}

	return (
		<div
			className={`relative ${heightClass} w-full overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-100 via-sky-50 to-amber-50 p-5 flex items-center justify-center dark:border-slate-800/80 dark:from-slate-900 dark:to-slate-950`}
		>
			<Globe className="h-10 w-10 text-slate-400" />
		</div>
	);
};

export default ProjectVisual;
