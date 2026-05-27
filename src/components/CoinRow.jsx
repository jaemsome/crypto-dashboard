import Image from "next/image";
import { formatPrice, formatMarketCap, formatChange } from "@/lib/utils";

export default function CoinRow({ coin }) {
	const isPositive = (coin.price_change_percentage_24h ?? 0) >= 0;

	return (
		<tr className="border-b border-zinc-800/60 hover:bg-zinc-800/30 transition-colors">
			<td className="px-6 py-4 text-sm text-zinc-600 w-10 tabular-nums">
				{coin.market_cap_rank}
			</td>
			<td className="px-6 py-4">
				<div className="flex items-center gap-3">
					<Image
						src={coin.image}
						alt={coin.name}
						width={32}
						height={32}
						className="rounded-full"
					/>
					<div className="flex flex-col">
						<span className="text-sm font-medium text-white leading-tight">
							{coin.name}
						</span>
						<span className="text-xs text-zinc-500 uppercase leading-tight mt-0.5">
							{coin.symbol}
						</span>
					</div>
				</div>
			</td>
			<td className="px-6 py-4 text-sm font-mono text-zinc-100 text-right tabular-nums">
				{formatPrice(coin.current_price)}
			</td>
			<td
				className={`px-6 py-4 text-sm font-mono text-right tabular-nums ${
					isPositive ? "text-emerald-400" : "text-red-400"
				}`}
			>
				{formatChange(coin.price_change_percentage_24h)}
			</td>
			<td className="px-6 py-4 text-sm text-zinc-400 text-right tabular-nums">
				{formatMarketCap(coin.market_cap)}
			</td>
		</tr>
	);
}
