import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Lightweight smooth-scrolling HashLink compatible with React 19 and react-router-dom v7.
 */
const HashLink = ({ to, smooth = true, onClick, className = "", children, ...rest }) => {
	const navigate = useNavigate();
	const location = useLocation();

	const handleClick = (e) => {
		if (onClick) onClick(e);
		if (e.defaultPrevented) return;

		const [rawPath, hash] = String(to).split("#");
		const targetPath = rawPath || "/";

		if (!hash) return;
		e.preventDefault();

		const scrollToTarget = () => {
			const el = document.getElementById(hash);
			if (el) {
				el.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
			}
		};

		if (location.pathname !== targetPath) {
			navigate(targetPath);
			setTimeout(scrollToTarget, 60);
		} else {
			scrollToTarget();
		}
	};

	return (
		<a href={to} onClick={handleClick} className={className} {...rest}>
			{children}
		</a>
	);
};

export default HashLink;
