import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import {
	Send,
	AlertTriangle,
	MapPin,
	Phone,
	Mail,
	ArrowLeft,
	Sparkles,
	Clock,
	RotateCcw,
} from "lucide-react";
import { Link } from "react-router-dom";
import { COMPANY_INFO } from "../data/companyData";
import TiltCard from "../utils/TiltCard";
import MagneticButton from "../utils/MagneticButton";
import ScrollReveal from "../utils/ScrollReveal";

const SPARK_PARTICLES = [
	{ x: -58, y: -38, color: "bg-emerald-400", size: "h-2.5 w-2.5", delay: 0.15 },
	{ x: 58, y: -42, color: "bg-amber-400", size: "h-2 w-2", delay: 0.2 },
	{ x: -70, y: 12, color: "bg-sky-400", size: "h-2 w-2", delay: 0.22 },
	{ x: 68, y: 14, color: "bg-emerald-500", size: "h-2.5 w-2.5", delay: 0.18 },
	{ x: -34, y: 54, color: "bg-amber-500", size: "h-2 w-2", delay: 0.25 },
	{ x: 38, y: 52, color: "bg-cyan-400", size: "h-2 w-2", delay: 0.27 },
	{ x: 0, y: -64, color: "bg-emerald-300", size: "h-2 w-2", delay: 0.16 },
];

/**
 * Celebratory animated confirmation panel displayed after an inquiry is dispatched.
 */
const InquirySuccessPanel = ({ senderName, subject, onReset }) => (
	<motion.div
		key="inquiry-success"
		initial={{ opacity: 0, scale: 0.94, y: 18 }}
		animate={{ opacity: 1, scale: 1, y: 0 }}
		exit={{ opacity: 0, scale: 0.96, y: -12 }}
		transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
		className="glass-panel relative overflow-hidden rounded-2xl p-8 sm:p-10 text-center"
	>
		{/* Ambient gradient glow */}
		<div className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/20" />
		<div className="pointer-events-none absolute -bottom-24 right-6 h-48 w-48 rounded-full bg-amber-400/15 blur-3xl" />

		{/* Animated Checkmark Badge + Expanding Halos + Sparkles */}
		<div className="relative mx-auto flex h-24 w-24 items-center justify-center">
			<motion.span
				initial={{ scale: 0.5, opacity: 0.7 }}
				animate={{ scale: [0.85, 1.55], opacity: [0.6, 0] }}
				transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
				className="absolute inset-0 rounded-full border-2 border-emerald-400/60"
			/>
			<motion.span
				initial={{ scale: 0.6, opacity: 0.5 }}
				animate={{ scale: [0.9, 1.85], opacity: [0.45, 0] }}
				transition={{ duration: 1.8, delay: 0.45, repeat: Infinity, ease: "easeOut" }}
				className="absolute inset-0 rounded-full border border-amber-400/50"
			/>

			{SPARK_PARTICLES.map((p, idx) => (
				<motion.span
					key={idx}
					initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
					animate={{ x: p.x, y: p.y, scale: [0, 1.2, 0.8, 0], opacity: [0, 1, 1, 0] }}
					transition={{ duration: 1.15, delay: p.delay, ease: "easeOut" }}
					className={`pointer-events-none absolute rounded-full ${p.color} ${p.size}`}
				/>
			))}

			<motion.div
				initial={{ scale: 0, rotate: -20 }}
				animate={{ scale: 1, rotate: 0 }}
				transition={{ type: "spring", stiffness: 280, damping: 18 }}
				className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 shadow-xl shadow-emerald-500/30"
			>
				<svg viewBox="0 0 52 52" className="h-11 w-11 text-white" fill="none">
					<motion.circle
						cx="26"
						cy="26"
						r="22"
						stroke="rgba(255,255,255,0.35)"
						strokeWidth="2.5"
						initial={{ pathLength: 0 }}
						animate={{ pathLength: 1 }}
						transition={{ duration: 0.45, ease: "easeOut" }}
					/>
					<motion.path
						d="M15 27.2L22.4 34.6L37.2 18.8"
						stroke="currentColor"
						strokeWidth="3.6"
						strokeLinecap="round"
						strokeLinejoin="round"
						initial={{ pathLength: 0 }}
						animate={{ pathLength: 1 }}
						transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
					/>
				</svg>
			</motion.div>
		</div>

		<motion.div
			initial={{ opacity: 0, y: 12 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.25, duration: 0.4 }}
			className="relative z-10 mt-6"
		>
			<span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300">
				<Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-300" />
				Message Dispatched Successfully
			</span>

			<h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0B1736] dark:text-white sm:text-3xl">
				Thank You{senderName ? `, ${senderName}` : ""}!
			</h3>

			<p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
				Your inquiry has been delivered to{" "}
				<strong className="text-[#0B1736] dark:text-white">{COMPANY_INFO.legalName}</strong>. Our
				engineering &amp; commercial desk is reviewing your brief and will respond shortly.
			</p>

			<div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs">
				{subject && (
					<span className="rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 font-semibold text-sky-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-200">
						Scope: {subject}
					</span>
				)}
				<span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 font-semibold text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-200">
					<Clock className="h-3.5 w-3.5" />
					Typical Reply: Within 24 Hours
				</span>
			</div>

			<div className="mt-8 flex flex-wrap items-center justify-center gap-3">
				<MagneticButton>
					<button
						type="button"
						onClick={onReset}
						className="inline-flex items-center gap-2 rounded-xl bg-[#0B1736] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 hover:bg-[#142759] dark:bg-gradient-to-r dark:from-cyan-500 dark:to-indigo-600 transition-all"
					>
						<RotateCcw className="h-4 w-4 text-amber-400 dark:text-white" />
						Send Another Inquiry
					</button>
				</MagneticButton>
			</div>
		</motion.div>

		{/* Bottom shimmer bar */}
		<motion.div
			initial={{ scaleX: 0 }}
			animate={{ scaleX: 1 }}
			transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
			style={{ transformOrigin: "left" }}
			className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-cyan-500"
		/>
	</motion.div>
);

const Contact = ({ standalone = false }) => {
	const formRef = useRef(null);
	const [status, setStatus] = useState({
		state: "idle",
		message: "",
		mailtoUrl: "",
		senderName: "",
		subject: "",
	});

	const buildMailtoFallback = (formEl) => {
		const fd = new FormData(formEl);
		const name = fd.get("name") || "";
		const company = fd.get("company") || "N/A";
		const email = fd.get("email") || "";
		const subject = fd.get("subject") || "Project Inquiry";
		const message = fd.get("message") || "";

		const body = [
			`Name: ${name}`,
			`Company: ${company}`,
			`Work Email: ${email}`,
			"",
			"Project Goals & Requirements:",
			message,
		].join("\n");

		return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
			`[${subject}] Inquiry from ${name || "Website Visitor"}`
		)}&body=${encodeURIComponent(body)}`;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!formRef.current) return;

		const fd = new FormData(formRef.current);
		const senderName = String(fd.get("name") || "").trim();
		const subject = String(fd.get("subject") || "").trim();

		setStatus({ state: "sending", message: "", mailtoUrl: "", senderName: "", subject: "" });

		try {
			await emailjs.sendForm("service_f4t5cas", "template_5kwrrtc", formRef.current, {
				publicKey: "93QY13Zf4V-aPpkSR",
			});
			formRef.current.reset();
			setStatus({
				state: "success",
				message:
					"Your project inquiry has been sent to Noqtre Horizon Enterprises Limited. We will respond promptly.",
				mailtoUrl: "",
				senderName,
				subject,
			});
		} catch (err) {
			console.error("EmailJS delivery failed:", err);
			const mailtoUrl = buildMailtoFallback(formRef.current);
			setStatus({
				state: "error",
				message:
					"Automatic form delivery is temporarily unavailable. Click below to send your pre-filled inquiry via your email app, or call +234 814 857 9864.",
				mailtoUrl,
				senderName: "",
				subject: "",
			});
		}
	};

	const handleResetSuccess = () => {
		setStatus({ state: "idle", message: "", mailtoUrl: "", senderName: "", subject: "" });
	};

	return (
		<section
			id="contact-section"
			className={`border-t border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-[#090E1A] ${
				standalone ? "min-h-screen flex items-center" : ""
			}`}
		>
			<div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				{standalone && (
					<div className="mb-8">
						<Link
							to="/"
							className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-900 dark:text-cyan-300 dark:hover:text-cyan-200"
						>
							<ArrowLeft className="h-4 w-4" />
							Back to Noqtre Horizon Overview
						</Link>
					</div>
				)}

				<div className="grid gap-10 lg:grid-cols-12 lg:items-start">
					<ScrollReveal className="lg:col-span-5">
						<p className="text-xs font-mono uppercase tracking-widest text-sky-700 dark:text-cyan-400">
							Start an Engagement
						</p>
						<h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1736] dark:text-white sm:text-4xl">
							Let&apos;s Work Together
						</h2>
						<p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
							Whether you need enterprise software, a sales or logistics management system, global
							sourcing &amp; procurement, or want to explore a commercial partnership with Noqtre
							Horizon, our team is ready to connect.
						</p>

						<TiltCard maxTilt={6} className="mt-8">
							<div className="card-elevated space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1426]">
								<div className="flex items-start gap-3">
									<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-cyan-400" />
									<div>
										<div className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">
											Headquarters
										</div>
										<div className="mt-0.5 text-sm text-slate-800 dark:text-slate-200">
											{COMPANY_INFO.address}
										</div>
									</div>
								</div>

								<div className="flex items-start gap-3">
									<Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
									<div>
										<div className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">
											Direct Phone
										</div>
										<a
											href="tel:+2348148579864"
											className="mt-0.5 block text-sm font-medium text-slate-800 hover:text-sky-700 dark:text-slate-200 dark:hover:text-cyan-300"
										>
											{COMPANY_INFO.phone}
										</a>
									</div>
								</div>

								<div className="flex items-start gap-3">
									<Mail className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-indigo-400" />
									<div>
										<div className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">
											Business Email
										</div>
										<a
											href={`mailto:${COMPANY_INFO.email}`}
											className="mt-0.5 block text-sm font-medium text-slate-800 hover:text-sky-700 dark:text-slate-200 dark:hover:text-cyan-300"
										>
											{COMPANY_INFO.email}
										</a>
									</div>
								</div>
							</div>
						</TiltCard>
					</ScrollReveal>

					<ScrollReveal delay={0.08} className="lg:col-span-7">
						<AnimatePresence mode="wait">
							{status.state === "success" ? (
								<InquirySuccessPanel
									senderName={status.senderName}
									subject={status.subject}
									onReset={handleResetSuccess}
								/>
							) : (
								<motion.form
									key="inquiry-form"
									ref={formRef}
									onSubmit={handleSubmit}
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, scale: 0.96, y: -10 }}
									transition={{ duration: 0.3 }}
									className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
								>
									<div className="grid gap-4 sm:grid-cols-2">
										<div>
											<label
												htmlFor="contact-name"
												className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
											>
												Full Name *
											</label>
											<input
												id="contact-name"
												type="text"
												name="name"
												required
												placeholder="Your name"
												className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400 transition-colors"
											/>
										</div>

										<div>
											<label
												htmlFor="contact-company"
												className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
											>
												Company / Organization
											</label>
											<input
												id="contact-company"
												type="text"
												name="company"
												placeholder="Company name"
												className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400 transition-colors"
											/>
										</div>
									</div>

									<div className="grid gap-4 sm:grid-cols-2">
										<div>
											<label
												htmlFor="contact-email"
												className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
											>
												Work Email *
											</label>
											<input
												id="contact-email"
												type="email"
												name="email"
												required
												placeholder="name@company.com"
												className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400 transition-colors"
											/>
										</div>

										<div>
											<label
												htmlFor="contact-subject"
												className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
											>
												Engagement / Opportunity Scope *
											</label>
											<select
												id="contact-subject"
												name="subject"
												required
												defaultValue="Digital & Technological Solutions"
												className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:focus:border-cyan-400 transition-colors"
											>
												<option value="Digital & Technological Solutions">
													Digital &amp; Technological Solutions
												</option>
												<option value="Sales, Inventory & Commerce Platform">
													Sales, Inventory &amp; Commerce Platform
												</option>
												<option value="Logistics & Operations Software">
													Logistics &amp; Operations Software
												</option>
												<option value="Sourcing & Procurement Partnership">
													Sourcing &amp; Procurement Partnership
												</option>
												<option value="Ranbeo E-Commerce / Commercial Venture">
													Ranbeo E-Commerce / Commercial Venture
												</option>
												<option value="Data Analytics & AI Systems">
													Data Analytics &amp; AI Systems
												</option>
											</select>
										</div>
									</div>

									<div>
										<label
											htmlFor="contact-message"
											className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
										>
											Project Goals &amp; Key Requirements *
										</label>
										<textarea
											id="contact-message"
											name="message"
											rows="5"
											required
											placeholder="Tell us about your project goals, business operations, procurement needs, or partnership idea..."
											className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400 transition-colors"
										/>
									</div>

									{status.state === "error" && (
										<div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200">
											<div className="flex items-start gap-2.5">
												<AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
												<span>{status.message}</span>
											</div>
											{status.mailtoUrl && (
												<a
													href={status.mailtoUrl}
													className="inline-flex items-center gap-2 rounded-lg bg-[#0B1736] px-4 py-2 text-xs font-semibold text-white hover:bg-[#142759] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 transition-colors"
												>
													<Mail className="h-3.5 w-3.5" />
													Send Directly to {COMPANY_INFO.email}
												</a>
											)}
										</div>
									)}

									<MagneticButton>
										<button
											type="submit"
											disabled={status.state === "sending"}
											className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1736] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 hover:bg-[#142759] disabled:opacity-60 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-indigo-600 dark:shadow-cyan-500/20 transition-all sm:w-auto"
										>
											{status.state === "sending" ? "Sending Inquiry..." : "Send Inquiry"}
											<Send className="h-4 w-4 text-amber-400 dark:text-white" />
										</button>
									</MagneticButton>
								</motion.form>
							)}
						</AnimatePresence>
					</ScrollReveal>
				</div>
			</div>
		</section>
	);
};

export default Contact;