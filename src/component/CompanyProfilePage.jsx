import React, { useEffect } from "react";
import {
	ArrowLeft,
	ArrowUpRight,
	Building2,
	CheckCircle2,
	Compass,
	Globe2,
	Landmark,
	MapPin,
	Printer,
	ShieldCheck,
	Sparkles,
	Target,
	Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LeadershipSection from "./LeadershipSection";
import CertificateShowcase from "./CertificateShowcase";
import TiltCard from "../utils/TiltCard";
import MagneticButton from "../utils/MagneticButton";
import ScrollReveal from "../utils/ScrollReveal";
import { getCardSurfaceClass } from "../utils/cardGradients";
import {
	CLIENTS,
	COMPANY_INFO,
	COMPANY_PROFILE,
	DELIVERY_STEPS,
	ENTERPRISE_SERVICES,
	PROJECTS,
	VISION_GOALS,
} from "../data/companyData";
import HashLink from "../utils/HashLink";

const SECTION_PILLS = [
	{ label: "01. Core Identity & Story", to: "/company-profile#identity" },
	{ label: "02. People & Operations", to: "/company-profile#people" },
	{ label: "03. Offerings & Process", to: "/company-profile#offerings" },
	{ label: "04. Credibility & CAC Proof", to: "/company-profile#credibility" },
];

const CompanyProfilePage = () => {
	const featuredCases = PROJECTS.filter((p) => p.featured);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B14] dark:text-slate-100 flex flex-col">
			<Navbar />

			<main className="flex-1">
				{/* Executive Header Banner */}
				<section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#090E1A]">
					<div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
						<div className="flex flex-wrap items-center justify-between gap-4">
							<Link
								to="/"
								className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900 dark:text-cyan-300"
							>
								<ArrowLeft className="h-4 w-4" />
								Back to Home
							</Link>

							<MagneticButton>
								<button
									type="button"
									onClick={() => window.print()}
									className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 print:hidden"
								>
									<Printer className="h-4 w-4 text-amber-600 dark:text-amber-400" />
									Print / Save Profile PDF
								</button>
							</MagneticButton>
						</div>

						<ScrollReveal className="mt-8 max-w-4xl">
							<span className="gold-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-amber-800 dark:text-amber-200">
								Corporate Profile • {COMPANY_INFO.legalName} • RC: {COMPANY_INFO.rcNumber}
							</span>
							<h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1736] dark:text-white sm:text-5xl">
								Enterprise Overview, Leadership &amp; Operational Capabilities
							</h1>
							<p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
								{COMPANY_PROFILE.whoWeAre}
							</p>
						</ScrollReveal>

						<div className="mt-8 flex flex-wrap gap-2 print:hidden">
							{SECTION_PILLS.map((pill) => (
								<HashLink
									key={pill.label}
									to={pill.to}
									smooth
									className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-500/40"
								>
									{pill.label}
								</HashLink>
							))}
						</div>
					</div>
				</section>

				{/* 1. Core Identity & Story */}
				<section id="identity" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
					<ScrollReveal className="mb-8">
						<p className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-300">
							01 / Core Identity &amp; Story
						</p>
						<h2 className="mt-2 text-2xl font-bold text-[#0B1736] dark:text-white sm:text-3xl">
							Who We Are, Mission, Vision, Values &amp; Milestones
						</h2>
					</ScrollReveal>

					<ScrollReveal>
						<TiltCard maxTilt={4}>
							<div className="glass-panel rounded-2xl p-6 sm:p-8">
								<h3 className="text-lg font-bold text-[#0B1736] dark:text-white">Value Proposition</h3>
								<p className="mt-2 text-base leading-relaxed text-slate-700 dark:text-slate-300">
									{COMPANY_PROFILE.valueProposition}
								</p>
							</div>
						</TiltCard>
					</ScrollReveal>

					<div className="mt-6 grid gap-6 lg:grid-cols-2">
						<ScrollReveal delay={0.05}>
							<TiltCard maxTilt={5} className="h-full">
								<div className="glass-panel rounded-2xl p-6 h-full">
									<div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-700 dark:text-cyan-300">
										<Compass className="h-4 w-4" />
										{VISION_GOALS.visionTitle}
									</div>
									<p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-200">
										{VISION_GOALS.visionStatement}
									</p>
								</div>
							</TiltCard>
						</ScrollReveal>
						<ScrollReveal delay={0.1}>
							<TiltCard maxTilt={5} className="h-full">
								<div className="glass-panel rounded-2xl p-6 h-full">
									<div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-300">
										<Target className="h-4 w-4" />
										{VISION_GOALS.goalTitle}
									</div>
									<p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-200">
										{VISION_GOALS.goalStatement}
									</p>
								</div>
							</TiltCard>
						</ScrollReveal>
					</div>

					<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{COMPANY_PROFILE.coreValues.map((val, idx) => (
							<ScrollReveal key={val.title} delay={idx * 0.06}>
								<TiltCard maxTilt={7} className="h-full">
									<div
										className={`card-elevated rounded-2xl border p-5 h-full ${getCardSurfaceClass(
											idx,
											{ 0: "amber", 2: "sky" },
											"border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1426]"
										)}`}
									>
										<Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400" />
										<h4 className="mt-3 text-base font-bold text-[#0B1736] dark:text-white">
											{val.title}
										</h4>
										<p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
											{val.description}
										</p>
									</div>
								</TiltCard>
							</ScrollReveal>
						))}
					</div>

					<div className="mt-10">
						<h3 className="text-lg font-bold text-[#0B1736] dark:text-white mb-4">
							Company History &amp; Growth Milestones
						</h3>
						<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
							{COMPANY_PROFILE.milestones.map((m, idx) => (
								<ScrollReveal key={m.title} delay={idx * 0.06}>
									<TiltCard maxTilt={7} className="h-full">
										<div className="card-elevated rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1426] h-full">
											<span className="rounded-md bg-sky-50 border border-sky-200 px-2.5 py-1 text-[11px] font-mono text-sky-700 dark:bg-cyan-500/10 dark:border-cyan-500/30 dark:text-cyan-300">
												{m.period}
											</span>
											<h4 className="mt-3 text-base font-bold text-[#0B1736] dark:text-white">
												{m.title}
											</h4>
											<p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
												{m.detail}
											</p>
										</div>
									</TiltCard>
								</ScrollReveal>
							))}
						</div>
					</div>
				</section>

				{/* 2. People & Operations */}
				<section
					id="people"
					className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#090E1A]"
				>
					<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
						<ScrollReveal className="mb-8">
							<p className="text-xs font-mono uppercase tracking-widest text-sky-700 dark:text-cyan-400">
								02 / People &amp; Operations
							</p>
							<h2 className="mt-2 text-2xl font-bold text-[#0B1736] dark:text-white sm:text-3xl">
								Leadership Team, Culture &amp; Operational Coverage
							</h2>
						</ScrollReveal>

						<LeadershipSection />

						<div className="mt-10 grid gap-6 lg:grid-cols-12">
							<ScrollReveal className="lg:col-span-5">
								<TiltCard maxTilt={6} className="h-full">
									<div className="glass-panel rounded-2xl p-6 h-full">
										<div className="flex items-center gap-2 text-xs font-mono uppercase text-emerald-700 dark:text-emerald-300">
											<Users className="h-4 w-4" />
											Culture &amp; Careers
										</div>
										<p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
											{COMPANY_PROFILE.cultureAndCareers.summary}
										</p>
										<ul className="mt-4 space-y-2">
											{COMPANY_PROFILE.cultureAndCareers.traits.map((t) => (
												<li
													key={t}
													className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 sm:text-sm"
												>
													<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
													<span>{t}</span>
												</li>
											))}
										</ul>
										<p className="mt-4 border-t border-slate-200 pt-3 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
											{COMPANY_PROFILE.cultureAndCareers.openRolesNote}
										</p>
									</div>
								</TiltCard>
							</ScrollReveal>

							<div className="lg:col-span-7 grid gap-4 sm:grid-cols-3">
								{COMPANY_PROFILE.facilities.map((fac, idx) => (
									<ScrollReveal key={fac.title} delay={idx * 0.06}>
										<TiltCard maxTilt={7} className="h-full">
											<div
												className={`card-elevated rounded-2xl border p-5 h-full ${getCardSurfaceClass(
													idx,
													{ 0: "emerald", 2: "amber" },
													"border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1426]"
												)}`}
											>
												<div className="flex items-center gap-2 text-xs font-mono uppercase text-amber-700 dark:text-amber-300">
													<MapPin className="h-4 w-4 shrink-0" />
													Coverage
												</div>
												<h4 className="mt-2.5 text-sm font-bold text-[#0B1736] dark:text-white">
													{fac.title}
												</h4>
												<p className="mt-1.5 text-xs font-medium text-sky-700 dark:text-cyan-300">
													{fac.location}
												</p>
												<p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
													{fac.scope}
												</p>
											</div>
										</TiltCard>
									</ScrollReveal>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* 3. Offerings & How You Work */}
				<section id="offerings" className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#070B14]">
					<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
						<ScrollReveal className="mb-8">
							<p className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-300">
								03 / Offerings &amp; How We Work
							</p>
							<h2 className="mt-2 text-2xl font-bold text-[#0B1736] dark:text-white sm:text-3xl">
								Services, Client Methodology &amp; Target Industries
							</h2>
						</ScrollReveal>

						<div className="grid gap-6 md:grid-cols-2">
							{ENTERPRISE_SERVICES.map((svc, idx) => (
								<ScrollReveal key={svc.id} delay={idx * 0.06}>
									<TiltCard maxTilt={6} className="h-full">
										<div
											className={`card-elevated rounded-2xl border p-6 h-full ${getCardSurfaceClass(
												idx,
												{ 0: "sky", 2: "emerald" },
												"border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1426]"
											)}`}
										>
											<span className="text-[11px] font-mono uppercase tracking-wider text-sky-700 dark:text-cyan-300">
												{svc.badge}
											</span>
											<h3 className="mt-2 text-lg font-bold text-[#0B1736] dark:text-white">
												{svc.title}
											</h3>
											<p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
												{svc.summary}
											</p>
										</div>
									</TiltCard>
								</ScrollReveal>
							))}
						</div>

						<div className="mt-10 grid gap-6 lg:grid-cols-12">
							<div className="lg:col-span-6">
								<h3 className="text-lg font-bold text-[#0B1736] dark:text-white mb-4">
									Client Delivery Methodology
								</h3>
								<div className="space-y-3">
									{DELIVERY_STEPS.map((step, idx) => (
										<ScrollReveal key={step.step} delay={idx * 0.05}>
											<TiltCard maxTilt={5}>
												<div className="card-elevated flex gap-3.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1426]">
													<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1736] font-mono text-xs font-bold text-amber-300">
														{step.step}
													</span>
													<div>
														<h4 className="text-sm font-bold text-[#0B1736] dark:text-white">
															{step.title}
														</h4>
														<p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
															{step.description}
														</p>
													</div>
												</div>
											</TiltCard>
										</ScrollReveal>
									))}
								</div>
							</div>

							<div className="lg:col-span-6">
								<h3 className="text-lg font-bold text-[#0B1736] dark:text-white mb-4">
									Target Industries &amp; Sectors
								</h3>
								<div className="space-y-3">
									{COMPANY_PROFILE.targetIndustries.map((ind, idx) => (
										<ScrollReveal key={ind.sector} delay={idx * 0.05}>
											<TiltCard maxTilt={5}>
												<div className="card-elevated rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1426]">
													<div className="flex items-center gap-2 text-sm font-bold text-[#0B1736] dark:text-white">
														<Globe2 className="h-4 w-4 text-sky-600 dark:text-cyan-400" />
														{ind.sector}
													</div>
													<p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
														{ind.examples}
													</p>
												</div>
											</TiltCard>
										</ScrollReveal>
									))}
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* 4. Credibility & Proof */}
				<section
					id="credibility"
					className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#090E1A]"
				>
					<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
						<ScrollReveal className="mb-8">
							<p className="text-xs font-mono uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
								04 / Credibility &amp; Proof
							</p>
							<h2 className="mt-2 text-2xl font-bold text-[#0B1736] dark:text-white sm:text-3xl">
								Featured Case Studies, Client Roster &amp; CAC Registration
							</h2>
						</ScrollReveal>

						<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
							{featuredCases.map((proj, idx) => (
								<ScrollReveal key={proj.id} delay={idx * 0.05}>
									<TiltCard maxTilt={6} className="h-full">
										<div
											className={`card-elevated rounded-2xl border p-5 h-full ${getCardSurfaceClass(
												idx,
												{ 0: "amber", 2: "indigo" },
												"border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1426]"
											)}`}
										>
											<span className="text-[11px] font-mono uppercase text-sky-700 dark:text-cyan-300">
												{proj.badge}
											</span>
											<h3 className="mt-2 text-base font-bold text-[#0B1736] dark:text-white">
												{proj.title}
											</h3>
											<p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
												{proj.summary}
											</p>
											{proj.liveUrl && (
												<a
													href={proj.liveUrl}
													target="_blank"
													rel="noreferrer"
													className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-cyan-300"
												>
													Visit Live System
													<ArrowUpRight className="h-3.5 w-3.5" />
												</a>
											)}
										</div>
									</TiltCard>
								</ScrollReveal>
							))}
						</div>

						<div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{CLIENTS.map((client, idx) => (
								<ScrollReveal key={client.name} delay={idx * 0.04}>
									<TiltCard maxTilt={6}>
										<div className="card-elevated flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1426]">
											{client.logo ? (
												<div
													className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white p-1 shadow-sm ${client.accent}`}
												>
													<img
														src={client.logo}
														alt={`${client.name} logo`}
														className="h-full w-full object-contain"
													/>
												</div>
											) : (
												<div
													className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold ${client.accent}`}
												>
													{client.initials}
												</div>
											)}
											<div>
												<div className="text-sm font-bold text-[#0B1736] dark:text-white">
													{client.name}
												</div>
												<div className="text-xs text-slate-500 dark:text-slate-400">
													{client.engagement}
												</div>
											</div>
										</div>
									</TiltCard>
								</ScrollReveal>
							))}
						</div>

						<div className="mt-12">
							<ScrollReveal>
								<h3 className="text-lg font-bold text-[#0B1736] dark:text-white mb-5 flex items-center gap-2">
									<Landmark className="h-5 w-5 text-amber-600 dark:text-amber-400" />
									Official Certificate of Incorporation &amp; Governance
								</h3>
							</ScrollReveal>

							<ScrollReveal delay={0.05}>
								<CertificateShowcase />
							</ScrollReveal>

							<div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
								{COMPANY_PROFILE.governance.map((item, idx) => (
									<ScrollReveal key={item.title} delay={idx * 0.05}>
										<TiltCard maxTilt={6} className="h-full">
											<div className="card-elevated rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1426] h-full">
												<ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
												<h4 className="mt-2.5 text-sm font-bold text-[#0B1736] dark:text-white">
													{item.title}
												</h4>
												<p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
													{item.detail}
												</p>
											</div>
										</TiltCard>
									</ScrollReveal>
								))}
							</div>
						</div>

						<ScrollReveal className="mt-10">
							<div className="rounded-2xl border border-slate-200 bg-[#0B1736] p-7 text-white flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
								<div>
									<div className="flex items-center gap-2 text-xs font-mono uppercase text-amber-300">
										<Building2 className="h-4 w-4" />
										Ready to Partner?
									</div>
									<h3 className="mt-1 text-xl font-bold">
										Discuss a Software Project, Procurement Order or Commercial Venture
									</h3>
								</div>
								<MagneticButton>
									<Link
										to="/contact"
										className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300 transition-colors"
									>
										Contact Noqtre Horizon
										<ArrowUpRight className="h-4 w-4" />
									</Link>
								</MagneticButton>
							</div>
						</ScrollReveal>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
};

export default CompanyProfilePage;
