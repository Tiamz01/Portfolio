import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Reusable 3D tilt wrapper for cards with smooth spring physics and subtle pointer sheen.
 */
const TiltCard = ({ children, className = "", maxTilt = 8, ...rest }) => {
	const cardRef = useRef(null);
	const x = useMotionValue(0);
	const y = useMotionValue(0);

	const springX = useSpring(x, { stiffness: 260, damping: 20 });
	const springY = useSpring(y, { stiffness: 260, damping: 20 });

	const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt]);
	const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt]);

	const handleMouseMove = (e) => {
		if (!cardRef.current) return;
		const rect = cardRef.current.getBoundingClientRect();
		const px = (e.clientX - rect.left) / rect.width - 0.5;
		const py = (e.clientY - rect.top) / rect.height - 0.5;
		x.set(px);
		y.set(py);
	};

	const handleMouseLeave = () => {
		x.set(0);
		y.set(0);
	};

	return (
		<motion.div
			ref={cardRef}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			whileHover={{ y: -5, scale: 1.01 }}
			transition={{ type: "spring", stiffness: 280, damping: 22 }}
			style={{
				rotateX,
				rotateY,
				transformStyle: "preserve-3d",
				transformPerspective: 900,
			}}
			className={`will-change-transform ${className}`}
			{...rest}
		>
			{children}
		</motion.div>
	);
};

export default TiltCard;
