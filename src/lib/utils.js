export function formatPrice(price) {
	if (price >= 1) {
		return new Intl.NumberFormat("en-US", {
			style: "currency",
			currency: "USD",
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		}).format(price);
	}
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		minimumFractionDigits: 2,
		maximumFractionDigits: 6,
	}).format(price);
}

export function formatMarketCap(cap) {
	if (cap >= 1e12) return `$${(cap / 1e12).toFixed(2)}T`;
	if (cap >= 1e9) return `$${(cap / 1e9).toFixed(2)}B`;
	return `$${(cap / 1e6).toFixed(2)}M`;
}

export function formatChange(pct) {
	if (pct == null) return "—";
	const sign = pct >= 0 ? "+" : "";
	return `${sign}${pct.toFixed(2)}%`;
}
