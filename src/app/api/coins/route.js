import { NextResponse } from "next/server";

const COINGECKO_URL =
	"https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

export async function GET() {
	try {
		const res = await fetch(COINGECKO_URL, {
			headers: { Accept: "application/json" },
			cache: "no-store",
		});

		if (!res.ok) {
			return NextResponse.json(
				{ error: `CoinGecko returned ${res.status}` },
				{ status: 502 },
			);
		}

		const data = await res.json();
		return NextResponse.json(data);
	} catch {
		return NextResponse.json(
			{ error: "Failed to fetch data" },
			{ status: 500 },
		);
	}
}
