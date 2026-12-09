import React from "react";
import { motion } from "framer-motion";
import { Building2, MapPin, Phone, UserCheck } from "lucide-react";
import { COMPANY_INFO, DELIVERY_STEPS } from "../data/companyData";

const About = () => {
	return (
		<section id="about-me" className="border-t border-slate-800/80 bg-[#070B14]">
			<div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
				<div className="grid gap-12 lg:grid-cols-12">
					<motion.div
						className="lg:col-span-6"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: "some" }}
						transition={{ duration: 0.5 }}
					>
						<p className="text-xs font-mono uppercase tracking-widest text-amber-300">
							About the Enterprise
						</p>
						<h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
							{COMPANY_INFO.legalName}
						</h2>
						<p className="mt-4 text-base leading-relaxed text-slate-300">
							<strong className="text-white">{COMPANY_INFO.legalName}</strong> is a Nigerian
							multi-sector enterprise combining{" "}
							<strong className="text-cyan-300">Digital &amp; Technological Solutions</strong>,{" "}
							<strong className="text-amber-300">Sourcing &amp; Procurement</strong>, and live
							cross-border e-commerce operations via{" "}
							<strong className="text-emerald-300">Ranbeo</strong>—while remaining actively open to
							high-impact commercial opportunities and strategic partnerships.
						</p>
						<p className="mt-4 text-base leading-relaxed text-slate-400">
							Because we build and operate our own commerce, procurement, and CBM logistics
							pipelines, we do not write theoretical software. We engineer resilient systems built for
							real payments, freight economics, inventory accuracy, staff accountability, and
							executive visibility.
						</p>

						<div className="mt-8 grid gap-4 sm:grid-cols-2">
							<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-cyan-500/35 transition-colors">
								<div className="flex items-center gap-2 text-xs font-mono uppercase text-cyan-300">
									<UserCheck className="h-4 w-4" />
									Technical Leadership
								</div>
								<div className="mt-2 text-sm font-bold text-white">{COMPANY_INFO.leadName}</div>
								<div className="text-xs text-slate-400">{COMPANY_INFO.leadTitle}</div>
							</div>

							<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-emerald-500/35 transition-colors">
								<div className="flex items-center gap-2 text-xs font-mono uppercase text-emerald-300">
									<Building2 className="h-4 w-4" />
									Corporate Office
								</div>
								<div className="mt-2 flex items-start gap-1.5 text-xs text-slate-300">
									<MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
									<span>{COMPANY_INFO.address}</span>
								</div>
								<div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-300">
									<Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
									<span>{COMPANY_INFO.phone}</span>
								</div>
							</div>
						</div>
					</motion.div>

					<div className="lg:col-span-6">
						<p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
							How We Deliver
						</p>
						<h3 className="mt-2 text-2xl font-bold text-white">
							4-Stage Client &amp; Commercial Methodology
						</h3>

						<div className="mt-6 space-y-4">
							{DELIVERY_STEPS.map((item, idx) => (
								<motion.div
									key={item.step}
									initial={{ opacity: 0, x: 18 }}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: "some" }}
									transition={{ duration: 0.4, delay: idx * 0.08 }}
									whileHover={{ x: 4 }}
									className="flex gap-4 rounded-xl border border-slate-800 bg-[#0C1323] p-4 hover:border-slate-700 transition-colors"
								>
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 font-mono text-sm font-bold text-cyan-300">
										{item.step}
									</div>
									<div>
										<h4 className="text-base font-bold text-white">{item.title}</h4>
										<p className="mt-1 text-sm leading-relaxed text-slate-400">
											{item.description}
										</p>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;