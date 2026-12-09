import React, { useState } from "react";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import HashLink from "../utils/HashLink";
import BrandLogo from "./BrandLogo";
import { COMPANY_INFO } from "../data/companyData";

const NAV_ITEMS = [
	{ label: "Solutions", to: "/#solutions" },
	{ label: "Projects", to: "/#works" },
	{ label: "Logistics Blueprint", to: "/#logistics-blueprint" },
	{ label: "Tech Stack", to: "/#stack" },
	{ label: "About", to: "/#about-me" },
];

const Navbar = () => {
	const [mobileOpen, setMobileOpen] = useState(false);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#070B14]/85 backdrop-blur-xl">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
				<HashLink
					to="/#home"
					smooth
					className="flex items-center gap-3 group"
					onClick={() => setMobileOpen(false)}
				>
					<BrandLogo className="h-10 w-10 shrink-0" />
					<div className="leading-tight">
						<span className="block text-base font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
							{COMPANY_INFO.shortName}
						</span>
						<span className="block text-[11px] font-mono uppercase tracking-wider text-slate-400">
							Enterprises Limited
						</span>
					</div>
				</HashLink>

				<nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
					{NAV_ITEMS.map((item) => (
						<HashLink
							key={item.label}
							to={item.to}
							smooth
							className="text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors"
						>
							{item.label}
						</HashLink>
					))}
				</nav>

				<div className="hidden lg:flex items-center gap-3">
					<a
						href="/Data_Resume.pdf"
						target="_blank"
						rel="noreferrer"
						className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition-all"
					>
						<FileText className="h-3.5 w-3.5 text-cyan-400" />
						Lead Profile
					</a>
					<HashLink
						to="/#contact-section"
						smooth
						className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-indigo-500 transition-all"
					>
						Start a Project
						<ArrowUpRight className="h-3.5 w-3.5" />
					</HashLink>
				</div>

				<button
					type="button"
					onClick={() => setMobileOpen((prev) => !prev)}
					aria-label={mobileOpen ? "Close menu" : "Open menu"}
					className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-slate-200 hover:border-slate-700 lg:hidden"
				>
					{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
				</button>
			</div>

			{mobileOpen && (
				<div className="border-t border-slate-800 bg-[#0A101F] px-4 py-4 lg:hidden">
					<nav className="flex flex-col gap-3">
						{NAV_ITEMS.map((item) => (
							<HashLink
								key={item.label}
								to={item.to}
								smooth
								onClick={() => setMobileOpen(false)}
								className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800/70 hover:text-cyan-300"
							>
								{item.label}
							</HashLink>
						))}
						<div className="mt-2 flex flex-col gap-2 border-t border-slate-800 pt-3">
							<a
								href="/Data_Resume.pdf"
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200"
							>
								<FileText className="h-4 w-4 text-cyan-400" />
								Technical Lead Profile (PDF)
							</a>
							<Link
								to="/contact"
								onClick={() => setMobileOpen(false)}
								className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
							>
								Start a Project
								<ArrowUpRight className="h-4 w-4" />
							</Link>
						</div>
					</nav>
				</div>
			)}
		</header>
	);
};

export default Navbar;