import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaLinkedinIn } from "react-icons/fa";
import { COMPANY_PROFILE } from "../data/companyData";

const TeamAvatar = ({ member }) => {
	const [imgError, setImgError] = useState(false);

	if (member.photo && !imgError) {
		return (
			<img
				src={member.photo}
				alt={member.name}
				onError={() => setImgError(true)}
				className="h-16 w-16 rounded-2xl object-cover object-top border border-slate-200 dark:border-slate-700 shrink-0 shadow-sm"
			/>
		);
	}

	return (
		<div
			className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border font-mono text-lg font-bold shadow-sm ${member.accent}`}
			aria-label={member.name}
		>
			{member.initials}
		</div>
	);
};

const LeadershipSection = () => {
	return (
		<div className="grid gap-6 md:grid-cols-3">
			{COMPANY_PROFILE.team.map((member, idx) => (
				<motion.div
					key={member.name}
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration: 0.4, delay: idx * 0.08 }}
					whileHover={{ y: -4 }}
					className="glass-panel rounded-2xl p-6 flex flex-col justify-between transition-all hover:border-sky-300 dark:hover:border-cyan-500/45"
				>
					<div>
						<div className="flex items-start justify-between gap-3">
							<div className="flex items-center gap-4">
								<TeamAvatar member={member} />
								<div>
									<h4 className="text-lg font-bold text-[#0B1736] dark:text-white">
										{member.name}
									</h4>
									<p className="text-xs font-mono uppercase tracking-wide text-amber-700 dark:text-amber-300 mt-0.5">
										{member.role}
									</p>
								</div>
							</div>

							{member.linkedin && (
								<a
									href={member.linkedin}
									target="_blank"
									rel="noreferrer"
									aria-label={`${member.name} LinkedIn`}
									className="rounded-lg border border-slate-200 bg-white p-2 text-sky-700 hover:border-sky-300 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-cyan-300 dark:hover:border-cyan-500/50 transition-colors shrink-0"
								>
									<FaLinkedinIn className="h-3.5 w-3.5" />
								</a>
							)}
						</div>

						<p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
							{member.bio}
						</p>
					</div>

					<div className="mt-4 border-t border-slate-200/80 pt-3 text-[11px] font-mono text-slate-500 dark:border-slate-800 dark:text-slate-400">
						Noqtre Horizon Enterprises Limited
					</div>
				</motion.div>
			))}
		</div>
	);
};

export default LeadershipSection;
