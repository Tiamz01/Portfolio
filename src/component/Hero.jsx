import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
	ArrowRight,
	CheckCircle2,
	Layers,
	ShieldCheck,
	Truck,
	BarChart3,
	Sparkles,
	ExternalLink,
} from "lucide-react";
import HashLink from "../utils/HashLink";
import { COMPANY_INFO, MARQUEE_CAPABILITIES } from "../data/companyData";
import { useTheme } from "../utils/ThemeContext";
import TiltCard from "../utils/TiltCard";
import MagneticButton from "../utils/MagneticButton";
import { getCardSurfaceClass } from "../utils/cardGradients";
import ranbeoLogo from "../assets/ranbeo-logo.png";
import lagosStateLogo from "../assets/lagos-state-logo.png";

const SPOTLIGHT_SYSTEMS = [
	{
		icon: Layers,
		logo: ranbeoLogo,
		name: "Ranbeo Commerce & CBM Logistics",
		tag: "Live Platform",
		detail: "Cross-border B2B/B2C trade, escrow accounting & dynamic Air/Sea CBM engine.",
		href: "https://ranbeo.com",
		accent:
			"text-amber-700 border-amber-200 bg-amber-50 dark:text-amber-300 dark:border-amber-500/30 dark:bg-amber-500/10",
	},
	{
		icon: BarChart3,
		name: "SGIL Sales Management System",
		tag: "Client Build",
		detail: "Centralized sales orders, stock control, customer invoicing & executive reporting.",
		href: null,
		accent:
			"text-emerald-700 border-emerald-200 bg-emerald-50 dark:text-emerald-300 dark:border-emerald-500/30 dark:bg-emerald-500/10",
	},
	{
		icon: ShieldCheck,
		name: "SentinelPIN Fraud Engine",
		tag: "Live App",
		detail: "Sub-85ms behavioral fraud scoring & step-up authorization layer.",
		href: "https://atmcardsecuritylayer.streamlit.app/",
		accent:
			"text-indigo-700 border-indigo-200 bg-indigo-50 dark:text-indigo-300 dark:border-indigo-500/30 dark:bg-indigo-500/10",
	},
	{
		icon: Truck,
		logo: lagosStateLogo,
		name: "Lagos State Road & Flood Risk",
		tag: "100m Grid",
		detail: "Geospatial flood & road-corridor exposure intelligence across 20 Lagos LGAs.",
		href: "https://github.com/Tiamz01/Lagos_flood_flood_risk_Assessment",
		accent:
			"text-sky-700 border-sky-200 bg-sky-50 dark:text-cyan-300 dark:border-cyan-500/30 dark:bg-cyan-500/10",
	},
];

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.08 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 18 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Lightweight canvas backdrop layered with the hero video for crisp horizon motion in light and dark themes.
 */
const HorizonCanvasFallback = ({ isDark }) => {
	const canvasRef = useRef(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return undefined;
		const ctx = canvas.getContext("2d");
		if (!ctx) return undefined;

		let animId = 0;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);

		const resize = () => {
			canvas.width = canvas.offsetWidth * dpr;
			canvas.height = canvas.offsetHeight * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};
		resize();
		window.addEventListener("resize", resize);

		const nodes = Array.from({ length: 24 }, (_, idx) => ({
			x: ((idx * 97) % 100) / 100,
			y: ((idx * 53) % 100) / 100,
			vx: ((idx % 2 === 0 ? 1 : -1) * (0.12 + (idx % 5) * 0.03)) / 1000,
			vy: ((idx % 3 === 0 ? 1 : -1) * (0.1 + (idx % 4) * 0.02)) / 1000,
			gold: idx % 3 === 0,
		}));

		const render = () => {
			const w = canvas.offsetWidth;
			const h = canvas.offsetHeight;
			ctx.clearRect(0, 0, w, h);

			for (let i = 0; i < nodes.length; i += 1) {
				const n = nodes[i];
				n.x = (n.x + n.vx + 1) % 1;
				n.y = (n.y + n.vy + 1) % 1;
				const px = n.x * w;
				const py = n.y * h;

				for (let j = i + 1; j < nodes.length; j += 1) {
					const m = nodes[j];
					const dx = px - m.x * w;
					const dy = py - m.y * h;
					const dist = Math.hypot(dx, dy);
					if (dist < 190) {
						ctx.strokeStyle = isDark
							? `rgba(56, 189, 248, ${(1 - dist / 190) * 0.16})`
							: `rgba(11, 23, 54, ${(1 - dist / 190) * 0.12})`;
						ctx.lineWidth = 1;
						ctx.beginPath();
						ctx.moveTo(px, py);
						ctx.lineTo(m.x * w, m.y * h);
						ctx.stroke();
					}
				}

				if (isDark) {
					ctx.fillStyle = n.gold ? "rgba(251, 191, 36, 0.55)" : "rgba(56, 189, 248, 0.5)";
				} else {
					ctx.fillStyle = n.gold ? "rgba(217, 119, 6, 0.45)" : "rgba(11, 23, 54, 0.35)";
				}
				ctx.beginPath();
				ctx.arc(px, py, 2.3, 0, Math.PI * 2);
				ctx.fill();
			}

			animId = window.requestAnimationFrame(render);
		};

		animId = window.requestAnimationFrame(render);
		return () => {
			window.cancelAnimationFrame(animId);
			window.removeEventListener("resize", resize);
		};
	}, [isDark]);

	return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full opacity-75" />;
};

const Hero = () => {
	const { theme } = useTheme();
	const isDark = theme === "dark";

	return (
		<section className="relative overflow-hidden border-b border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-[#060A14]">
			<div className="pointer-events-none absolute inset-0 overflow-hidden">
				<video
					autoPlay
					muted
					loop
					playsInline
					preload="auto"
					aria-hidden="true"
					className={`h-full w-full object-cover ${
						isDark ? "opacity-25 invert" : "opacity-80"
					}`}
				>
					<source src="/hero-bg.webm" type="video/webm" />
				</video>
				<HorizonCanvasFallback isDark={isDark} />
				<div
					className={`absolute inset-0 ${
						isDark
							? "bg-gradient-to-b from-[#060A14]/75 via-[#060A14]/65 to-[#060A14]"
							: "bg-gradient-to-b from-white/55 via-slate-50/45 to-slate-50"
					}`}
				/>
			</div>

			<div className="pointer-events-none absolute -top-28 left-1/5 h-96 w-96 rounded-full bg-sky-400/15 blur-[130px] animate-float-slow dark:bg-cyan-500/15" />
			<div className="pointer-events-none absolute top-20 right-1/6 h-80 w-80 rounded-full bg-amber-400/15 blur-[120px] animate-float-slow" />

			<div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
				<div className="grid gap-12 lg:grid-cols-12 lg:items-center">
					<motion.div
						className="lg:col-span-7"
						variants={containerVariants}
						initial="hidden"
						animate="visible"
					>
						<motion.div
							variants={itemVariants}
							className="gold-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-amber-900 dark:text-amber-200 backdrop-blur-md shadow-md shadow-amber-900/10"
						>
							<span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
							{COMPANY_INFO.legalName} • RC: {COMPANY_INFO.rcNumber}
						</motion.div>

						<motion.h1
							variants={itemVariants}
							className="hero-text-shadow mt-6 text-4xl font-extrabold tracking-tight text-[#0B1736] dark:text-white sm:text-5xl lg:text-6xl leading-[1.06] drop-shadow-[0_4px_12px_rgba(11,23,54,0.16)] dark:drop-shadow-[0_6px_16px_rgba(0,0,0,0.75)]"
						>
							Building{" "}
							<span className="gradient-headline">Digital Systems, Global Sourcing &amp; Commerce</span>{" "}
							for Modern Enterprises.
						</motion.h1>

						<motion.p
							variants={itemVariants}
							className="hero-text-shadow mt-6 max-w-2xl text-base font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-lg"
						>
							{COMPANY_INFO.heroSummary}
						</motion.p>

						<motion.div
							variants={itemVariants}
							className="mt-6 grid gap-2.5 sm:grid-cols-2 max-w-xl text-sm font-semibold text-slate-800 dark:text-slate-100"
						>
							{[
								"Digital & Technological Solutions",
								"Global Sourcing & Procurement",
								"Ranbeo E-Commerce Operations",
								"Open to Commercial Opportunities",
							].map((point) => (
								<div
									key={point}
									className="flex items-center gap-2 rounded-xl border border-white/70 bg-white/75 px-3 py-2 shadow-sm shadow-slate-900/10 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-900/65"
								>
									<CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
									<span>{point}</span>
								</div>
							))}
						</motion.div>

						<motion.div variants={itemVariants} className="mt-9 flex flex-wrap items-center gap-4">
							<MagneticButton>
								<HashLink
									to="/#works"
									smooth
									className="group inline-flex items-center gap-2 rounded-xl bg-[#0B1736] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-slate-900/25 hover:bg-[#142759] dark:bg-gradient-to-r dark:from-cyan-500 dark:via-sky-500 dark:to-indigo-600 dark:shadow-cyan-500/25 transition-all"
								>
									Explore Our Portfolio
									<ArrowRight className="h-4 w-4 text-amber-400 dark:text-white transition-transform group-hover:translate-x-1" />
								</HashLink>
							</MagneticButton>

							<MagneticButton>
								<HashLink
									to="/#about-me"
									smooth
									className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white/95 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-lg shadow-amber-900/10 backdrop-blur-md hover:border-amber-400 hover:bg-amber-50/80 dark:border-amber-400/40 dark:bg-slate-900/85 dark:text-amber-100 dark:hover:bg-slate-900 transition-all"
								>
									<Sparkles className="h-4 w-4 text-amber-500 dark:text-amber-400" />
									Company Profile &amp; CAC
								</HashLink>
							</MagneticButton>
						</motion.div>
					</motion.div>

					<motion.div
						className="lg:col-span-5"
						initial={{ opacity: 0, x: 24 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
					>
						<TiltCard maxTilt={5}>
							<div className="glass-panel rounded-2xl p-5 sm:p-6">
								<div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
									<div>
										<p className="text-[11px] font-mono uppercase tracking-wider text-amber-700 dark:text-amber-300">
											Flagship Systems &amp; Client Work
										</p>
										<h2 className="mt-1 text-lg font-bold text-[#0B1736] dark:text-white">
											Delivered by Noqtre Horizon
										</h2>
									</div>
									<span className="rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-mono text-emerald-700 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-300">
										Live &amp; Verified
									</span>
								</div>

								<div className="mt-4 space-y-3">
									{SPOTLIGHT_SYSTEMS.map((item, idx) => {
										const Icon = item.icon;
										return (
											<TiltCard key={item.name} maxTilt={6}>
												<motion.div
													initial={{ opacity: 0, y: 12 }}
													animate={{ opacity: 1, y: 0 }}
													transition={{ delay: 0.25 + idx * 0.08, duration: 0.4 }}
													className={`card-elevated rounded-xl border p-3.5 hover:border-sky-300 dark:hover:border-cyan-500/40 transition-colors ${getCardSurfaceClass(
														idx,
														{ 0: "amber", 2: "indigo" },
														"border-slate-200/90 bg-white/95 dark:border-slate-800/90 dark:bg-slate-900/80"
													)}`}
												>
													<div className="flex items-start justify-between gap-3">
														<div className="flex items-center gap-2.5">
															{item.logo ? (
																<div
																	className={`flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white p-1 ${item.accent}`}
																>
																	<img
																		src={item.logo}
																		alt={`${item.name} logo`}
																		className="h-full w-full object-contain"
																	/>
																</div>
															) : (
																<div className={`rounded-lg border p-2 ${item.accent}`}>
																	<Icon className="h-4 w-4" />
																</div>
															)}
															<h3 className="text-sm font-semibold text-slate-900 dark:text-white">
																{item.name}
															</h3>
														</div>
														{item.href ? (
															<a
																href={item.href}
																target="_blank"
																rel="noreferrer"
																className="inline-flex shrink-0 items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-mono text-sky-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-cyan-300 dark:hover:bg-slate-700"
															>
																{item.tag}
																<ExternalLink className="h-2.5 w-2.5" />
															</a>
														) : (
															<span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-mono text-slate-600 dark:bg-slate-800 dark:text-slate-300">
																{item.tag}
															</span>
														)}
													</div>
													<p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
														{item.detail}
													</p>
												</motion.div>
											</TiltCard>
										);
									})}
								</div>
							</div>
						</TiltCard>
					</motion.div>
				</div>

				<motion.div
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.45, duration: 0.5 }}
					className="mt-14 grid grid-cols-2 gap-4 border-t border-slate-200/90 pt-8 sm:grid-cols-4 dark:border-slate-800/80"
				>
					{COMPANY_INFO.stats.map((stat, idx) => (
						<TiltCard key={stat.label} maxTilt={7}>
							<div
								className={`card-elevated rounded-xl border px-4 py-3.5 transition-colors h-full ${getCardSurfaceClass(
									idx,
									{ 0: "sky", 2: "amber" },
									"border-slate-200 bg-white/95 dark:border-slate-800/80 dark:bg-slate-900/75"
								)}`}
							>
								<div className="text-lg font-bold text-[#0B1736] dark:text-white sm:text-xl">
									{stat.value}
								</div>
								<div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
							</div>
						</TiltCard>
					))}
				</motion.div>
			</div>

			<div className="relative z-10 border-t border-slate-200 bg-[#0B1736] py-3 overflow-hidden dark:border-slate-800/80 dark:bg-slate-950/75">
				<div className="animate-marquee gap-8 items-center">
					{[...MARQUEE_CAPABILITIES, ...MARQUEE_CAPABILITIES].map((cap, index) => (
						<div
							key={`${cap}-${index}`}
							className="flex items-center gap-3 text-xs font-mono uppercase tracking-wider text-slate-200 shrink-0"
						>
							<span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
							<span>{cap}</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Hero;
