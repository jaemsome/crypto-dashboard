"use client";
import { useState, useEffect, useCallback } from "react";

export function useCoins() {
	const [coins, setCoins] = useState([]);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState(null);
	const [lastUpdated, setLastUpdated] = useState(null);

	const fetchCoins = useCallback(async (isBackground = false) => {
		if (isBackground) setRefreshing(true);
		try {
			const res = await fetch("/api/coins");
			if (!res.ok) {
				const body = await res.json().catch(() => ({}));
				throw new Error(body.error || "Request failed");
			}
			const data = await res.json();
			setCoins(data);
			setLastUpdated(new Date());
			setError(null);
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
			setRefreshing(false);
		}
	}, []);

	useEffect(() => {
		fetchCoins(false);
		const id = setInterval(() => fetchCoins(true), 30_000);
		return () => clearInterval(id);
	}, [fetchCoins]);

	return {
		coins,
		loading,
		refreshing,
		error,
		lastUpdated,
		refetch: () => fetchCoins(false),
	};
}
