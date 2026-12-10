import React, { useState } from "react";
import { COMPANY_INFO } from "../data/companyData";

/**
 * BrandLogo renders the Noqtre Horizon logo image with an optional RC superscript badge.
 */
const BrandLogo = ({ className = "h-12 w-12", showRc = false }) => {
	const [imgFailed, setImgFailed] = useState(false);

	return (
		<div className="inline-flex flex-col items-center shrink-0">
			{!imgFailed ? (
				<img
					src="/noqtre-logo.png"
					alt="Noqtre Horizon Enterprises Limited"
					onError={() => setImgFailed(true)}
					className={`${className} rounded-xl object-contain bg-white border border-amber-400/50 p-1 shadow-md shadow-slate-900/10`}
				/>
			) : (
				<div
					className={`${className} rounded-xl bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-emerald-500/20 border border-cyan-400/30 flex items-center justify-center shadow-lg shadow-cyan-500/15`}
					aria-label="Noqtre Horizon Monogram"
				>
					<svg viewBox="0 0 36 36" fill="none" className="w-7 h-7">
						<path
							d="M6 27V9L16.5 22.5V9"
							stroke="#38BDF8"
							strokeWidth="2.6"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						<path
							d="M21 9V27M21 18H30M30 9V27"
							stroke="#34D399"
							strokeWidth="2.6"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</div>
			)}

			{showRc && (
				<span className="mt-1 rounded-md border border-amber-300/90 bg-amber-50/95 px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none tracking-tight text-amber-900 shadow-sm dark:border-amber-400/50 dark:bg-slate-900 dark:text-amber-300">
					RC: {COMPANY_INFO.rcNumber}
				</span>
			)}
		</div>
	);
};

export default BrandLogo;
