import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { COMPANY_PROFILE } from "../data/companyData";

const LeadershipCard = ({ member, idx }) => {
	const [imgError, setImgError] = useState(false);
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<motion.article
			initial={{ opacity: 0, y: 22 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: "some" }}
			transition={{ duration: 0.45, delay: idx * 0.1 }}
			onClick={() => setIsExpanded((prev) => !prev)}
			className="group relative h-[26rem] sm:h-[28rem] cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-[#0B1736] shadow-lg transition-all duration-500 hover:-translate-y-1.5 hover:border-amber-400/70 hover:shadow-2xl dark:border-slate-800"
		>
			{/* Full-bleed portrait */}
			{member.photo && !imgError ? (
				<img
					src={member.photo}
					alt={member.name}
					onError={() => setImgError(true)}
					className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
				/>
			) : (
				<div
					className={`flex h-full w-full items-center justify-center font-mono text-5xl font-bold ${member.accent}`}
				>
					{member.initials}
				</div>
			)}

			{/* Subtle decorative corner frame */}
			<div className="pointer-events-none absolute inset-4 rounded-2xl border border-white/15 transition-colors duration-500 group-hover:border-amber-300/40" />

			{/* Top floating brand tag & LinkedIn action */}
			<div className="absolute top-6 left-6 right-6 z-20 flex items-center justify-between">
				<span className="rounded-full border border-white/20 bg-slate-950/55 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-amber-300 backdrop-blur-md">
					Executive Team
				</span>

				{member.linkedin && (
					<a
						href={member.linkedin}
						target="_blank"
						rel="noreferrer"
						onClick={(e) => e.stopPropagation()}
						aria-label={`${member.name} LinkedIn`}
						className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-slate-950/60 text-white backdrop-blur-md transition-all hover:scale-110 hover:border-amber-300 hover:bg-amber-400 hover:text-slate-950"
					>
						<FaLinkedinIn className="h-4 w-4" />
					</a>
				)}
			</div>

			{/* Permanent bottom gradient scrim */}
			<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060C1C] via-[#060C1C]/40 to-transparent transition-opacity duration-500" />

			{/* Title permanently overlaid on picture + Bio revealed smoothly on hover/tap */}
			<div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-7">
				<div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
					<div className="h-0.5 w-10 bg-amber-400 mb-3 transition-all duration-500 group-hover:w-16" />
					<h4 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
						{member.name}
					</h4>
					<p className="mt-1 text-xs font-mono uppercase tracking-wider text-amber-300">
						{member.role}
					</p>
				</div>

				{/* Hover / tap bio drawer */}
				<div
					className={`overflow-hidden transition-all duration-500 ease-out ${
						isExpanded
							? "max-h-56 opacity-100 mt-4"
							: "max-h-0 opacity-0 mt-0 group-hover:max-h-56 group-hover:opacity-100 group-hover:mt-4"
					}`}
				>
					<div className="rounded-2xl border border-white/15 bg-slate-950/75 p-4 backdrop-blur-xl">
						<p className="text-xs leading-relaxed text-slate-200 sm:text-sm">{member.bio}</p>
						<div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] font-mono text-slate-300">
							<span>Noqtre Horizon Enterprises Ltd.</span>
							{member.linkedin && (
								<a
									href={member.linkedin}
									target="_blank"
									rel="noreferrer"
									onClick={(e) => e.stopPropagation()}
									className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200"
								>
									LinkedIn
									<ArrowUpRight className="h-3 w-3" />
								</a>
							)}
						</div>
					</div>
				</div>
			</div>
		</motion.article>
	);
};

const LeadershipSection = () => {
	return (
		<div className="grid gap-7 md:grid-cols-3">
			{COMPANY_PROFILE.team.map((member, idx) => (
				<LeadershipCard key={member.name} member={member} idx={idx} />
			))}
		</div>
	);
};

export default LeadershipSection;
