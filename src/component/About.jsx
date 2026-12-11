import React from "react";
import { ArrowRight, Building2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { COMPANY_INFO, COMPANY_PROFILE, DELIVERY_STEPS } from "../data/companyData";
import LeadershipSection from "./LeadershipSection";
import CertificateShowcase from "./CertificateShowcase";
import TiltCard from "../utils/TiltCard";
import MagneticButton from "../utils/MagneticButton";
import ScrollReveal from "../utils/ScrollReveal";
import { getCardSurfaceClass } from "../utils/cardGradients";

const STEP_GRADIENTS = { 0: "sky", 2: "emerald" };

const About = () => {
	return (
		<section id="about-me" className="border-t border-slate-200 bg-white dark:border-slate-800/80 dark:bg-[#070B14]">
			<div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				{/* Overview & Value Proposition + Methodology */}
				<div className="grid gap-12 lg:grid-cols-12">
					<ScrollReveal className="lg:col-span-6">
						<p className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-300">
							Company Profile &amp; Who We Are
						</p>
						<h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1736] dark:text-white sm:text-4xl">
							{COMPANY_INFO.legalName}
						</h2>
						<p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
							{COMPANY_PROFILE.whoWeAre}
						</p>
						<p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
							{COMPANY_PROFILE.valueProposition}
						</p>

						<div className="mt-7 grid gap-4 sm:grid-cols-2">
							<TiltCard maxTilt={7}>
								<div className="card-elevated rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70 h-full">
									<div className="flex items-center gap-2 text-xs font-mono uppercase text-emerald-700 dark:text-emerald-300">
										<Building2 className="h-4 w-4" />
										Corporate Office &amp; Hubs
									</div>
									<div className="mt-2 flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-300">
										<MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
										<span>{COMPANY_INFO.address}</span>
									</div>
									<div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
										<Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
										<span>{COMPANY_INFO.phone}</span>
									</div>
								</div>
							</TiltCard>

							<TiltCard maxTilt={7}>
								<div className="card-elevated rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70 h-full">
									<div className="flex items-center gap-2 text-xs font-mono uppercase text-sky-700 dark:text-cyan-300">
										<ShieldCheck className="h-4 w-4" />
										CAC Registration (RC: {COMPANY_INFO.rcNumber})
									</div>
									<p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
										Incorporated {COMPANY_INFO.incorporatedDate} • TIN: {COMPANY_INFO.tin} •
										Nigeria-Wide Tech Delivery &amp; China Partner Hubs.
									</p>
								</div>
							</TiltCard>
						</div>

						<div className="mt-7 flex flex-wrap gap-3">
							<MagneticButton>
								<Link
									to="/company-profile"
									className="group inline-flex items-center gap-2 rounded-xl bg-[#0B1736] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 hover:bg-[#142759] dark:bg-gradient-to-r dark:from-cyan-500 dark:to-indigo-600 transition-all"
								>
									View Full Company Profile
									<ArrowRight className="h-4 w-4 text-amber-400 dark:text-white transition-transform group-hover:translate-x-1" />
								</Link>
							</MagneticButton>
						</div>
					</ScrollReveal>

					<div className="lg:col-span-6">
						<ScrollReveal>
							<p className="text-xs font-mono uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
								How We Work
							</p>
							<h3 className="mt-2 text-2xl font-bold text-[#0B1736] dark:text-white">
								4-Stage Client &amp; Commercial Methodology
							</h3>
						</ScrollReveal>

						<div className="mt-6 space-y-4">
							{DELIVERY_STEPS.map((item, idx) => (
								<ScrollReveal key={item.step} delay={idx * 0.08}>
									<TiltCard maxTilt={6}>
										<div
											className={`card-elevated flex gap-4 rounded-xl border p-4 hover:border-sky-300 dark:hover:border-slate-700 transition-colors ${getCardSurfaceClass(
												idx,
												STEP_GRADIENTS,
												"border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0C1323]"
											)}`}
										>
											<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 font-mono text-sm font-bold text-sky-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
												{item.step}
											</div>
											<div>
												<h4 className="text-base font-bold text-[#0B1736] dark:text-white">
													{item.title}
												</h4>
												<p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
													{item.description}
												</p>
											</div>
										</div>
									</TiltCard>
								</ScrollReveal>
							))}
						</div>
					</div>
				</div>

				{/* CAC Registration Certificate Trust Section */}
				<div className="mt-16 border-t border-slate-200 pt-14 dark:border-slate-800/80">
					<ScrollReveal className="mb-6">
						<p className="text-xs font-mono uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
							Official Corporate Verification
						</p>
						<h3 className="mt-1.5 text-2xl font-bold text-[#0B1736] dark:text-white">
							Certificate of Incorporation &amp; Tax Compliance
						</h3>
					</ScrollReveal>
					<ScrollReveal delay={0.08}>
						<CertificateShowcase compact />
					</ScrollReveal>
				</div>

				{/* Leadership & Team Sub-section */}
				<div className="mt-16 border-t border-slate-200 pt-14 dark:border-slate-800/80">
					<ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
						<div>
							<p className="text-xs font-mono uppercase tracking-widest text-sky-700 dark:text-cyan-400">
								People &amp; Leadership
							</p>
							<h3 className="mt-2 text-2xl font-bold text-[#0B1736] dark:text-white sm:text-3xl">
								Executive &amp; Specialist Team
							</h3>
						</div>
						<Link
							to="/company-profile#people"
							className="text-sm font-semibold text-sky-700 hover:underline dark:text-cyan-300"
						>
							See Facilities, Culture &amp; Governance →
						</Link>
					</ScrollReveal>

					<LeadershipSection />
				</div>
			</div>
		</section>
	);
};

export default About;