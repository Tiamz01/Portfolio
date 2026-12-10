import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import MagneticButton from "../utils/MagneticButton";

const BackToTop = () => {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => {
			setVisible(window.scrollY > 360);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<AnimatePresence>
			{visible && (
				<motion.div
					initial={{ opacity: 0, scale: 0.7, y: 16 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					exit={{ opacity: 0, scale: 0.7, y: 16 }}
					transition={{ type: "spring", stiffness: 340, damping: 24 }}
					className="fixed bottom-6 right-6 z-40 print:hidden"
				>
					<MagneticButton strength={0.35}>
						<button
							type="button"
							onClick={scrollToTop}
							aria-label="Back to top"
							className="group flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/50 bg-[#0B1736] text-white shadow-xl shadow-slate-900/25 hover:bg-[#142759] dark:border-cyan-400/40 dark:bg-slate-900 dark:hover:bg-slate-800 transition-colors"
						>
							<ArrowUp className="h-5 w-5 text-amber-400 dark:text-cyan-300 transition-transform group-hover:-translate-y-0.5" />
						</button>
					</MagneticButton>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default BackToTop;
