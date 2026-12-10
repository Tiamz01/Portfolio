import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Magnetic wrapper that subtly pulls CTA buttons toward the user's pointer.
 */
const MagneticButton = ({ children, className = "", strength = 0.28 }) => {
	const ref = useRef(null);
	const x = useMotionValue(0);
	const y = useMotionValue(0);

	const springX = useSpring(x, { stiffness: 280, damping: 18, mass: 0.4 });
	const springY = useSpring(y, { stiffness: 280, damping: 18, mass: 0.4 });

	const handleMouseMove = (e) => {
		if (!ref.current) return;
		const rect = ref.current.getBoundingClientRect();
		const dx = e.clientX - (rect.left + rect.width / 2);
		const dy = e.clientY - (rect.top + rect.height / 2);
		x.set(dx * strength);
		y.set(dy * strength);
	};

	const handleMouseLeave = () => {
		x.set(0);
		y.set(0);
	};

	return (
		<motion.div
			ref={ref}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			style={{ x: springX, y: springY }}
			className={`inline-block will-change-transform ${className}`}
		>
			{children}
		</motion.div>
	);
};

export default MagneticButton;
