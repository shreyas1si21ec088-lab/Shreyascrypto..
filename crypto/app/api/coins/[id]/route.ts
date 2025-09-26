import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://api.coingecko.com/api/v3"
const API_KEY = process.env.COINGECKO_API_KEY

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const searchParams = new URLSearchParams({
      localization: "false",
      tickers: "false",
      market_data: "true",
      community_data: "false",
      developer_data: "false",
      sparkline: "false",
    })

    // Add API key if available
    if (API_KEY) {
      searchParams.set("x_cg_demo_api_key", API_KEY)
    }

    const response = await fetch(`${BASE_URL}/coins/${id}?${searchParams}`, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 300 }, // Cache for 5 minutes
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Coin Details API Error:", error)
    return NextResponse.json({ error: "Failed to fetch coin details" }, { status: 500 })
  }
}
