import React from "react";
import { Building2 } from "lucide-react";
import { CLIENTS } from "../data/companyData";
import TiltCard from "../utils/TiltCard";
import ScrollReveal from "../utils/ScrollReveal";
import { getCardSurfaceClass } from "../utils/cardGradients";

const CLIENT_GRADIENTS = { 0: "emerald", 5: "amber" };

const ClientsTrust = () => {
	return (
		<section id="clients" className="border-b border-slate-200 bg-white dark:border-slate-800/80 dark:bg-[#080D1A]">
			<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
				<ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-300">
							<Building2 className="h-3.5 w-3.5" />
							Clients &amp; Organizations Served
						</div>
						<h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1736] dark:text-white sm:text-3xl">
							Trusted by Growing Enterprises &amp; Public Initiatives
						</h2>
					</div>
					<p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
						Delivering software systems, sales management, financial intelligence, and commercial
						platforms across sectors.
					</p>
				</ScrollReveal>

				<div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{CLIENTS.map((client, idx) => (
						<ScrollReveal key={client.name} delay={idx * 0.06}>
							<TiltCard maxTilt={7} className="h-full">
								<div
									className={`card-elevated rounded-2xl border p-5 hover:border-amber-400/60 transition-all h-full ${getCardSurfaceClass(
										idx,
										CLIENT_GRADIENTS,
										"glass-panel"
									)}`}
								>
									<div className="flex items-center gap-3.5">
										{client.logo ? (
											<div
												className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white p-1 shadow-sm ${
													client.accent
												}`}
											>
												<img
													src={client.logo}
													alt={`${client.name} logo`}
													className="h-full w-full object-contain"
												/>
											</div>
										) : (
											<div
												className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-mono text-sm font-bold ${client.accent}`}
											>
												{client.initials}
											</div>
										)}
										<div>
											<h3 className="text-base font-bold text-slate-900 dark:text-white">
												{client.name}
											</h3>
											<p className="text-xs font-mono text-slate-500 dark:text-slate-400">
												{client.sector}
											</p>
										</div>
									</div>
									<p className="mt-3.5 border-t border-slate-200/80 pt-3 text-xs text-slate-600 dark:border-slate-800/80 dark:text-slate-300">
										{client.engagement}
									</p>
								</div>
							</TiltCard>
						</ScrollReveal>
					))}
				</div>
			</div>
		</section>
	);
};

export default ClientsTrust;
