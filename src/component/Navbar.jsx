import React, { useState } from "react";
import { Menu, X, ArrowUpRight, FileText, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import HashLink from "../utils/HashLink";
import BrandLogo from "./BrandLogo";
import { COMPANY_INFO } from "../data/companyData";
import { useTheme } from "../utils/ThemeContext";

const NAV_ITEMS = [
	{ label: "Clients", to: "/#clients" },
	{ label: "Services", to: "/#solutions" },
	{ label: "Vision & Goals", to: "/#vision" },
	{ label: "Projects", to: "/#works" },
	{ label: "About", to: "/#about-me" },
];

const Navbar = () => {
	const [mobileOpen, setMobileOpen] = useState(false);
	const { theme, toggleTheme } = useTheme();

	return (
		<header className="sticky top-0 z-50 w-full border-b border-slate-200/90 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#070B14]/85">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
				<HashLink
					to="/#home"
					smooth
					className="flex items-center gap-3 group"
					onClick={() => setMobileOpen(false)}
				>
					<BrandLogo className="h-10 w-10 shrink-0" />
					<div className="leading-tight">
						<span className="block text-base font-bold tracking-tight text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-cyan-300 transition-colors">
							{COMPANY_INFO.shortName}
						</span>
						<span className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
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
							className="text-sm font-semibold text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
						>
							{item.label}
						</HashLink>
					))}
				</nav>

				<div className="hidden lg:flex items-center gap-2.5">
					<button
						type="button"
						onClick={toggleTheme}
						aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
						className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:text-white transition-colors"
					>
						{theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-400" />}
					</button>
					<Link
						to="/company-profile"
						className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-white transition-all"
					>
						<FileText className="h-3.5 w-3.5 text-sky-600 dark:text-cyan-400" />
						Company Profile
					</Link>
					<HashLink
						to="/#contact-section"
						smooth
						className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1736] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-slate-900/15 hover:bg-[#132454] dark:bg-gradient-to-r dark:from-cyan-500 dark:to-indigo-600 dark:shadow-cyan-500/20 transition-all"
					>
						Work With Us
						<ArrowUpRight className="h-3.5 w-3.5 text-amber-400 dark:text-white" />
					</HashLink>
				</div>

				<div className="flex items-center gap-2 lg:hidden">
					<button
						type="button"
						onClick={toggleTheme}
						aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
						className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
					>
						{theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-400" />}
					</button>
					<button
						type="button"
						onClick={() => setMobileOpen((prev) => !prev)}
						aria-label={mobileOpen ? "Close menu" : "Open menu"}
						className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
					>
						{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
					</button>
				</div>
			</div>

			{mobileOpen && (
				<div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#0A101F]">
					<nav className="flex flex-col gap-2">
						{NAV_ITEMS.map((item) => (
							<HashLink
								key={item.label}
								to={item.to}
								smooth
								onClick={() => setMobileOpen(false)}
								className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
							>
								{item.label}
							</HashLink>
						))}
						<div className="mt-2 flex flex-col gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
							<Link
								to="/company-profile"
								onClick={() => setMobileOpen(false)}
								className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
							>
								<FileText className="h-4 w-4 text-sky-600 dark:text-cyan-400" />
								Company Profile
							</Link>
							<Link
								to="/contact"
								onClick={() => setMobileOpen(false)}
								className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1736] px-4 py-2.5 text-sm font-semibold text-white dark:bg-gradient-to-r dark:from-cyan-500 dark:to-indigo-600"
							>
								Work With Us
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