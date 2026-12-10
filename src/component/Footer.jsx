import React from "react";
import { Globe } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import HashLink from "../utils/HashLink";
import BrandLogo from "./BrandLogo";
import { COMPANY_INFO } from "../data/companyData";

const Footer = () => {
	const year = new Date().getFullYear();

	return (
		<footer className="border-t border-slate-800 bg-[#060911]">
			<div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
				<div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
					<div className="flex items-start gap-3">
						<BrandLogo className="h-10 w-10 shrink-0" />
						<div>
							<div className="text-base font-bold text-white">{COMPANY_INFO.legalName}</div>
							<p className="mt-1 text-xs text-slate-400">{COMPANY_INFO.address}</p>
							<p className="mt-0.5 text-xs text-slate-400">
								{COMPANY_INFO.phone} • {COMPANY_INFO.division}
							</p>
						</div>
					</div>

					<div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-400">
						<HashLink to="/#clients" smooth className="hover:text-cyan-300">
							Clients
						</HashLink>
						<HashLink to="/#solutions" smooth className="hover:text-cyan-300">
							Services
						</HashLink>
						<HashLink to="/#vision" smooth className="hover:text-cyan-300">
							Vision &amp; Goals
						</HashLink>
						<HashLink to="/#works" smooth className="hover:text-cyan-300">
							Projects
						</HashLink>
						<HashLink to="/#about-me" smooth className="hover:text-cyan-300">
							About
						</HashLink>
					</div>

					<div className="flex items-center gap-3">
						<a
							href={COMPANY_INFO.socials.ranbeo}
							target="_blank"
							rel="noreferrer"
							title="Ranbeo Platform"
							className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
						>
							<Globe className="h-4 w-4" />
						</a>
						<a
							href={COMPANY_INFO.socials.linkedin}
							target="_blank"
							rel="noreferrer"
							title="LinkedIn"
							className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
						>
							<FaLinkedinIn className="h-4 w-4" />
						</a>
						<a
							href={COMPANY_INFO.socials.github}
							target="_blank"
							rel="noreferrer"
							title="GitHub"
							className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
						>
							<FaGithub className="h-4 w-4" />
						</a>
					</div>
				</div>

				<div className="mt-8 border-t border-slate-800/80 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
					<span>
						&copy; {year} {COMPANY_INFO.legalName}. All rights reserved.
					</span>
					<span>
						Leadership: {COMPANY_INFO.leadName} ({COMPANY_INFO.leadTitle})
					</span>
				</div>
			</div>
		</footer>
	);
};

export default Footer;