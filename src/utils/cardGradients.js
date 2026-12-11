/**
 * Shared light/dark gradient presets for accented cards across sections.
 * Avoid combining with `.glass-panel` since `.glass-panel` sets its own CSS background gradient.
 */
export const CARD_GRADIENT_VARIANTS = {
	sky: "bg-gradient-to-br from-sky-100/80 via-white to-cyan-100/90 border-sky-300/80 dark:from-sky-950/75 dark:via-[#0D172B] dark:to-cyan-950/70 dark:border-cyan-500/40",
	amber:
		"bg-gradient-to-br from-amber-100/80 via-white to-orange-100/85 border-amber-300/85 dark:from-amber-950/55 dark:via-[#141728] dark:to-orange-950/55 dark:border-amber-400/40",
	emerald:
		"bg-gradient-to-br from-emerald-100/80 via-white to-teal-100/85 border-emerald-300/80 dark:from-emerald-950/60 dark:via-[#0C1928] dark:to-teal-950/65 dark:border-emerald-500/40",
	indigo:
		"bg-gradient-to-br from-indigo-100/80 via-white to-blue-100/85 border-indigo-300/80 dark:from-indigo-950/70 dark:via-[#0E152C] dark:to-blue-950/65 dark:border-indigo-400/40",
};

/**
 * Returns a gradient class for a card at `index` when `index` is mapped in `variantByIndex`,
 * or the provided `fallback` class otherwise.
 */
export const getCardSurfaceClass = (index, variantByIndex, fallback) => {
	const key = variantByIndex[index];
	if (key && CARD_GRADIENT_VARIANTS[key]) {
		return CARD_GRADIENT_VARIANTS[key];
	}
	return fallback;
};
