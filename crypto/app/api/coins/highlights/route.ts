import { NextResponse } from "next/server"

export async function GET() {
  try {
    // TODO: Replace with your actual API integration
    // This should fetch:
    // - Top gainers (sorted by 24h price change desc)
    // - Top losers (sorted by 24h price change asc)
    // - Highest volume coins
    // - Trending coins

    const mockHighlights = {
      topGainers: generateMockCoins(5, "gainers"),
      topLosers: generateMockCoins(5, "losers"),
      highestVolume: generateMockCoins(5, "volume"),
      trending: generateMockTrending(5),
    }

    return NextResponse.json(mockHighlights, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    })
  } catch (error) {
    console.error("Highlights API Error:", error)
    return NextResponse.json({ error: "Failed to fetch highlights" }, { status: 500 })
  }
}

// TODO: Remove these mock functions
function generateMockCoins(count: number, type: "gainers" | "losers" | "volume") {
  const coins = ["Bitcoin", "Ethereum", "BNB", "Solana", "XRP", "Cardano", "Dogecoin"]

  return Array.from({ length: count }, (_, i) => ({
    id: `coin-${i}`,
    symbol: coins[i]?.toLowerCase() || `coin${i}`,
    name: coins[i] || `Coin ${i}`,
    image: `/placeholder.svg?height=32&width=32&query=${coins[i]}+logo`,
    current_price: Math.random() * 10000 + 100,
    market_cap: Math.random() * 1000000000000,
    market_cap_rank: i + 1,
    total_volume: Math.random() * 10000000000,
    price_change_percentage_24h:
      type === "gainers"
        ? Math.random() * 50 + 10
        : type === "losers"
          ? -(Math.random() * 30 + 5)
          : (Math.random() - 0.5) * 20,
    // ... other required fields
  }))
}

function generateMockTrending(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: `trending-${i}`,
    name: `Trending Coin ${i + 1}`,
    symbol: `TC${i + 1}`,
    market_cap_rank: i + 1,
    thumb: `/placeholder.svg?height=32&width=32&query=trending+coin+${i + 1}`,
  }))
}
