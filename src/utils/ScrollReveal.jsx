import React from "react";
import { motion } from "framer-motion";

/**
 * Consistent scroll-triggered reveal wrapper for page sections and content blocks.
 */
const ScrollReveal = ({
	children,
	className = "",
	delay = 0,
	y = 26,
	duration = 0.55,
}) => {
	return (
		<motion.div
			initial={{ opacity: 0, y }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: "some" }}
			transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
			className={className}
		>
			{children}
		</motion.div>
	);
};

export default ScrollReveal;
