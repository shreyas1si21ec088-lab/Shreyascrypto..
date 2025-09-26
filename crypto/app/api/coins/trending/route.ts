import { NextResponse } from "next/server"

const BASE_URL = "https://api.coingecko.com/api/v3"
const API_KEY = process.env.COINGECKO_API_KEY

export async function GET() {
  try {
    const params = new URLSearchParams()

    // Add API key if available
    if (API_KEY) {
      params.set("x_cg_demo_api_key", API_KEY)
    }

    const response = await fetch(`${BASE_URL}/search/trending?${params}`, {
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
    console.error("Trending API Error:", error)
    return NextResponse.json({ error: "Failed to fetch trending data" }, { status: 500 })
  }
}
