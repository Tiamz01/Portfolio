import React, { useState } from "react";

/**
 * BrandLogo attempts to load a custom logo image from /noqtre-logo.png (placed in public/),
 * and falls back cleanly to a geometric Noqtre Horizon SVG emblem if not present yet.
 */
const BrandLogo = ({ className = "h-10 w-10" }) => {
	const [imgFailed, setImgFailed] = useState(false);

	if (!imgFailed) {
		return (
			<img
				src="/noqtre-logo.png"
				alt="Noqtre Horizon Enterprises Limited"
				onError={() => setImgFailed(true)}
				className={`${className} rounded-xl object-contain bg-white border border-amber-400/40 p-1 shadow-md shadow-amber-500/10`}
			/>
		);
	}

	return (
		<div
			className={`${className} rounded-xl bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-emerald-500/20 border border-cyan-400/30 flex items-center justify-center shadow-lg shadow-cyan-500/10`}
			aria-label="Noqtre Horizon Monogram"
		>
			<svg viewBox="0 0 36 36" fill="none" className="w-6 h-6">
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
	);
};

export default BrandLogo;
