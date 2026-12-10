import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, CheckCircle2, Maximize2, ShieldCheck, X } from "lucide-react";
import cacCertificateImg from "../assets/cac-certificate.jpg";
import { COMPANY_INFO } from "../data/companyData";
import TiltCard from "../utils/TiltCard";
import MagneticButton from "../utils/MagneticButton";

const CertificateShowcase = ({ compact = false }) => {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!open) return undefined;
		const onKeyDown = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open]);

	return (
		<>
			<TiltCard maxTilt={5}>
				<div
					className={`glass-panel rounded-2xl border-emerald-200/80 dark:border-emerald-500/25 overflow-hidden ${
						compact ? "p-5" : "p-6 sm:p-7"
					}`}
				>
					<div className="grid gap-6 md:grid-cols-12 md:items-center">
						<div className="md:col-span-5">
							<button
								type="button"
								onClick={() => setOpen(true)}
								className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:border-emerald-400 dark:border-slate-700 transition-all"
								aria-label="Inspect CAC Certificate of Incorporation"
							>
								<img
									src={cacCertificateImg}
									alt="CAC Certificate of Incorporation — Noqtre Horizon Enterprises Ltd (RC 8861689)"
									className="h-56 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
								/>
								<div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-slate-950/75 via-transparent to-transparent p-3">
									<span className="rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-mono font-bold text-[#0B1736]">
										RC: {COMPANY_INFO.rcNumber}
									</span>
									<span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-[10px] font-semibold text-white">
										<Maximize2 className="h-3 w-3" />
										View Full Certificate
									</span>
								</div>
							</button>
						</div>

						<div className="md:col-span-7">
							<div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
								<Award className="h-3.5 w-3.5" />
								CAC Verified Corporate Registration
							</div>

							<h4 className="mt-3 text-xl font-bold text-[#0B1736] dark:text-white">
								{COMPANY_INFO.legalName}
							</h4>
							<p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
								Incorporated in the Federal Republic of Nigeria under the{" "}
								<strong className="text-slate-900 dark:text-white">
									Companies and Allied Matters Act 2020
								</strong>{" "}
								as a Private Company Limited by Shares.
							</p>

							<div className="mt-4 grid gap-2.5 sm:grid-cols-2 text-xs">
								<div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/60">
									<CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
									<div>
										<span className="text-slate-500 dark:text-slate-400">RC Number: </span>
										<strong className="font-mono text-[#0B1736] dark:text-white">
											{COMPANY_INFO.rcNumber}
										</strong>
									</div>
								</div>
								<div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/60">
									<ShieldCheck className="h-4 w-4 text-sky-600 dark:text-cyan-400 shrink-0" />
									<div>
										<span className="text-slate-500 dark:text-slate-400">TIN: </span>
										<strong className="font-mono text-[#0B1736] dark:text-white">
											{COMPANY_INFO.tin}
										</strong>
									</div>
								</div>
							</div>

							<div className="mt-4 flex flex-wrap items-center gap-3">
								<MagneticButton>
									<button
										type="button"
										onClick={() => setOpen(true)}
										className="inline-flex items-center gap-2 rounded-xl bg-[#0B1736] px-4 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-[#142759] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors"
									>
										<Maximize2 className="h-3.5 w-3.5 text-amber-400 dark:text-white" />
										Inspect Official CAC Certificate
									</button>
								</MagneticButton>
								<span className="text-xs font-mono text-slate-500 dark:text-slate-400">
									Incorporated: {COMPANY_INFO.incorporatedDate}
								</span>
							</div>
						</div>
					</div>
				</div>
			</TiltCard>

			{/* Certificate Lightbox Modal */}
			<AnimatePresence>
				{open && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={() => setOpen(false)}
						className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
						role="dialog"
						aria-modal="true"
						aria-label="CAC Certificate of Incorporation"
					>
						<motion.div
							initial={{ opacity: 0, scale: 0.92, y: 16 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.94, y: 12 }}
							transition={{ type: "spring", stiffness: 320, damping: 28 }}
							onClick={(e) => e.stopPropagation()}
							className="relative max-h-[92vh] max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
						>
							<div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
								<div>
									<span className="text-xs font-mono uppercase text-emerald-700 dark:text-emerald-300">
										Corporate Affairs Commission • RC {COMPANY_INFO.rcNumber}
									</span>
									<h3 className="text-base font-bold text-[#0B1736] dark:text-white">
										Certificate of Incorporation — {COMPANY_INFO.legalName}
									</h3>
								</div>
								<button
									type="button"
									onClick={() => setOpen(false)}
									aria-label="Close certificate preview"
									className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
								>
									<X className="h-4 w-4" />
								</button>
							</div>
							<img
								src={cacCertificateImg}
								alt="CAC Certificate of Incorporation — Noqtre Horizon Enterprises Ltd"
								className="mt-3 w-full rounded-lg border border-slate-200 dark:border-slate-800"
							/>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};

export default CertificateShowcase;
