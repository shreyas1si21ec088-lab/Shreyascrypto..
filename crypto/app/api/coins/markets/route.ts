import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    // Extract query parameters
    const params = {
      vs_currency: searchParams.get("vs_currency") || "usd",
      order: searchParams.get("order") || "market_cap_desc",
      per_page: Number.parseInt(searchParams.get("per_page") || "50"),
      page: Number.parseInt(searchParams.get("page") || "1"),
      sparkline: searchParams.get("sparkline") === "true",
      price_change_percentage: searchParams.get("price_change_percentage") || "24h",
    }

    // TODO: Replace this with your actual API integration
    // Example integrations:
    // 1. CoinGecko API
    // 2. CoinMarketCap API
    // 3. Your own database
    // 4. Third-party crypto data service

    const mockData = generateMockMarketData(params.per_page, params.page)

    return NextResponse.json(mockData, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    })
  } catch (error) {
    console.error("Markets API Error:", error)
    return NextResponse.json({ error: "Failed to fetch market data" }, { status: 500 })
  }
}

// TODO: Remove this mock function and replace with real API calls
function generateMockMarketData(perPage: number, page: number) {
  const coins = [
    { id: "bitcoin", symbol: "btc", name: "Bitcoin" },
    { id: "ethereum", symbol: "eth", name: "Ethereum" },
    { id: "binancecoin", symbol: "bnb", name: "BNB" },
    { id: "solana", symbol: "sol", name: "Solana" },
    { id: "ripple", symbol: "xrp", name: "XRP" },
  ]

  return coins.map((coin, index) => ({
    id: coin.id,
    symbol: coin.symbol,
    name: coin.name,
    image: `/placeholder.svg?height=32&width=32&query=${coin.name}+logo`,
    current_price: Math.random() * 50000 + 100,
    market_cap: Math.random() * 1000000000000,
    market_cap_rank: (page - 1) * perPage + index + 1,
    fully_diluted_valuation: null,
    total_volume: Math.random() * 10000000000,
    high_24h: Math.random() * 55000 + 100,
    low_24h: Math.random() * 45000 + 100,
    price_change_24h: (Math.random() - 0.5) * 1000,
    price_change_percentage_24h: (Math.random() - 0.5) * 20,
    market_cap_change_24h: (Math.random() - 0.5) * 1000000000,
    market_cap_change_percentage_24h: (Math.random() - 0.5) * 10,
    circulating_supply: Math.random() * 1000000000,
    total_supply: Math.random() * 1000000000,
    max_supply: Math.random() * 1000000000,
    ath: Math.random() * 70000 + 100,
    ath_change_percentage: (Math.random() - 1) * 50,
    ath_date: new Date().toISOString(),
    atl: Math.random() * 100,
    atl_change_percentage: Math.random() * 1000,
    atl_date: new Date().toISOString(),
    roi: null,
    last_updated: new Date().toISOString(),
  }))
}
