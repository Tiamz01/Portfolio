import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, AlertTriangle, MapPin, Phone, Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { COMPANY_INFO } from "../data/companyData";

const Contact = ({ standalone = false }) => {
	const formRef = useRef(null);
	const [status, setStatus] = useState({ state: "idle", message: "" });

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!formRef.current) return;

		setStatus({ state: "sending", message: "" });

		try {
			await emailjs.sendForm(
				"service_f4t5cas",
				"template_5kwrrtc",
				formRef.current,
				{ publicKey: "93QY13Zf4V-aPpkSR" }
			);
			formRef.current.reset();
			setStatus({
				state: "success",
				message:
					"Your project inquiry has been sent to Noqtre Horizon Enterprises Limited. We will respond promptly.",
			});
		} catch (err) {
			setStatus({
				state: "error",
				message:
					"We could not send your message automatically right now. Please call +234 814 857 9864 or reach us directly.",
			});
		}
	};

	return (
		<section
			id="contact-section"
			className={`border-t border-slate-800/80 bg-[#090E1A] ${
				standalone ? "min-h-screen flex items-center" : ""
			}`}
		>
			<div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				{standalone && (
					<div className="mb-8">
						<Link
							to="/"
							className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200"
						>
							<ArrowLeft className="h-4 w-4" />
							Back to Noqtre Horizon Overview
						</Link>
					</div>
				)}

				<div className="grid gap-10 lg:grid-cols-12 lg:items-start">
					<div className="lg:col-span-5">
						<p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
							Start a Technical Engagement
						</p>
						<h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
							Let&apos;s Architect Your System
						</h2>
						<p className="mt-4 text-base leading-relaxed text-slate-300">
							Whether you are building a logistics &amp; fleet management platform, a multi-branch
							sales system, or an automated data/ML pipeline, we scope and deliver production software
							built around your exact operational rules.
						</p>

						<div className="mt-8 space-y-4 rounded-2xl border border-slate-800 bg-[#0D1426] p-6">
							<div className="flex items-start gap-3">
								<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
								<div>
									<div className="text-xs font-mono uppercase text-slate-400">Headquarters</div>
									<div className="mt-0.5 text-sm text-slate-200">{COMPANY_INFO.address}</div>
								</div>
							</div>

							<div className="flex items-start gap-3">
								<Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
								<div>
									<div className="text-xs font-mono uppercase text-slate-400">Direct Phone</div>
									<a
										href="tel:+2348148579864"
										className="mt-0.5 block text-sm font-medium text-slate-200 hover:text-cyan-300"
									>
										{COMPANY_INFO.phone}
									</a>
								</div>
							</div>

							<div className="flex items-start gap-3">
								<Mail className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
								<div>
									<div className="text-xs font-mono uppercase text-slate-400">Business Email</div>
									<a
										href={`mailto:${COMPANY_INFO.email}`}
										className="mt-0.5 block text-sm font-medium text-slate-200 hover:text-cyan-300"
									>
										{COMPANY_INFO.email}
									</a>
								</div>
							</div>
						</div>
					</div>

					<div className="lg:col-span-7">
						<form
							ref={formRef}
							onSubmit={handleSubmit}
							className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
						>
							<div className="grid gap-4 sm:grid-cols-2">
								<div>
									<label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
										Full Name *
									</label>
									<input
										id="contact-name"
										type="text"
										name="name"
										required
										placeholder="Your name"
										className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 transition-colors"
									/>
								</div>

								<div>
									<label htmlFor="contact-company" className="block text-xs font-medium text-slate-300 mb-1.5">
										Company / Organization
									</label>
									<input
										id="contact-company"
										type="text"
										name="company"
										placeholder="Company name"
										className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 transition-colors"
									/>
								</div>
							</div>

							<div className="grid gap-4 sm:grid-cols-2">
								<div>
									<label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
										Work Email *
									</label>
									<input
										id="contact-email"
										type="email"
										name="email"
										required
										placeholder="name@company.com"
										className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 transition-colors"
									/>
								</div>

								<div>
									<label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
										Engagement / Opportunity Scope *
									</label>
									<select
										id="contact-subject"
										name="subject"
										required
										defaultValue="Logistics & Fleet Management System"
										className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 transition-colors"
									>
										<option value="Logistics & Fleet Management System">
											Logistics &amp; Fleet Management System
										</option>
										<option value="Sales, Inventory & Commerce Platform">
											Sales, Inventory &amp; Commerce Platform
										</option>
										<option value="Data Engineering, BI & ML Analytics">
											Data Engineering, BI &amp; ML Analytics
										</option>
										<option value="Sourcing & Procurement Partnership">
											Sourcing &amp; Procurement Partnership
										</option>
										<option value="Ranbeo E-Commerce / Commercial Venture">
											Ranbeo E-Commerce / Commercial Venture
										</option>
										<option value="Custom Enterprise Web / API System">
											Custom Enterprise Web / API System
										</option>
									</select>
								</div>
							</div>

							<div>
								<label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
									Project Goals &amp; Key Requirements *
								</label>
								<textarea
									id="contact-message"
									name="message"
									rows="5"
									required
									placeholder="Tell us about your operations, number of branches/vehicles, billing needs, or target timeline..."
									className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 transition-colors"
								/>
							</div>

							{status.state === "success" && (
								<div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-sm text-emerald-200">
									<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
									<span>{status.message}</span>
								</div>
							)}

							{status.state === "error" && (
								<div className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-sm text-amber-200">
									<AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
									<span>{status.message}</span>
								</div>
							)}

							<button
								type="submit"
								disabled={status.state === "sending"}
								className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-60 transition-all sm:w-auto"
							>
								{status.state === "sending" ? "Sending Inquiry..." : "Request Technical Scoping"}
								<Send className="h-4 w-4" />
							</button>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Contact;