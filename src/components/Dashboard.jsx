"use client";
import { useCoins } from "@/hooks/useCoins";
import CoinRow from "./CoinRow";
import LoadingSkeleton from "./LoadingSkeleton";

export default function Dashboard() {
	const { coins, loading, refreshing, error, lastUpdated, refetch } =
		useCoins();

	return (
		<main className="min-h-screen bg-[#0a0a0a] px-4 py-12 sm:px-6 lg:px-8">
			<div className="max-w-5xl mx-auto">
				{/* Header */}
				<div className="flex items-start justify-between mb-8 flex-wrap gap-4">
					<div>
						<div className="flex items-center gap-2.5 mb-1">
							<h1 className="text-2xl font-bold text-white tracking-tight">
								Crypto Dashboard
							</h1>
							<span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
								<span className="relative flex h-2 w-2">
									<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
									<span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
								</span>
								LIVE
							</span>
						</div>
						<p className="text-sm text-zinc-500">
							Top 10 cryptocurrencies by market cap · prices in
							USD
						</p>
					</div>

					{lastUpdated && (
						<div className="text-right text-xs text-zinc-600 flex items-center gap-2">
							{refreshing && (
								<svg
									className="animate-spin h-3 w-3 text-zinc-500"
									fill="none"
									viewBox="0 0 24 24"
								>
									<circle
										className="opacity-25"
										cx="12"
										cy="12"
										r="10"
										stroke="currentColor"
										strokeWidth="4"
									/>
									<path
										className="opacity-75"
										fill="currentColor"
										d="M4 12a8 8 0 018-8v8z"
									/>
								</svg>
							)}
							<span>
								Updated {lastUpdated.toLocaleTimeString()}
							</span>
						</div>
					)}
				</div>

				{/* Error banner */}
				{error && (
					<div className="mb-6 rounded-xl border border-red-800/40 bg-red-950/20 px-5 py-4 flex items-center justify-between">
						<span className="text-sm text-red-400">
							Failed to load data: {error}
						</span>
						<button
							onClick={refetch}
							className="text-sm text-red-300 hover:text-white underline underline-offset-2 ml-4 transition-colors"
						>
							Retry
						</button>
					</div>
				)}

				{/* Table */}
				<div className="rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden">
					<div className="overflow-x-auto">
						<table className="w-full min-w-[600px]">
							<thead>
								<tr className="border-b border-zinc-800">
									<th className="px-6 py-3.5 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider w-10">
										#
									</th>
									<th className="px-6 py-3.5 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
										Coin
									</th>
									<th className="px-6 py-3.5 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">
										Price
									</th>
									<th className="px-6 py-3.5 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">
										24h Change
									</th>
									<th className="px-6 py-3.5 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">
										Market Cap
									</th>
								</tr>
							</thead>
							<tbody>
								{loading ? (
									<LoadingSkeleton />
								) : (
									coins.map((coin) => (
										<CoinRow key={coin.id} coin={coin} />
									))
								)}
							</tbody>
						</table>
					</div>
				</div>

				<p className="text-center text-xs text-zinc-700 mt-6">
					Data from CoinGecko · auto-refreshes every 30 seconds
				</p>
			</div>
		</main>
	);
}
