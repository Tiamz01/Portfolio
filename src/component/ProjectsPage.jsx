import React, { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Portfolio from "./Portfolio";
import Footer from "./Footer";
import ScrollReveal from "../utils/ScrollReveal";

const ProjectsPage = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B14] dark:text-slate-100 flex flex-col">
			<Navbar />
			<main className="flex-1">
				<div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#070B14]">
					<div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
						<Link
							to="/"
							className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900 dark:text-cyan-300"
						>
							<ArrowLeft className="h-4 w-4" />
							Back to Home
						</Link>
						<ScrollReveal>
							<h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1736] dark:text-white sm:text-4xl">
								Noqtre Horizon Project &amp; Solutions Archive
							</h1>
							<p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
								Browse all handled systems across flagship commerce platforms, sales &amp; inventory
								management, applied ML &amp; geospatial analytics, and partner-network deliveries.
							</p>
						</ScrollReveal>
					</div>
				</div>

				<Portfolio previewOnly={false} />
			</main>
			<Footer />
		</div>
	);
};

export default ProjectsPage;
