const BASE_URL = "https://api.coingecko.com/api/v3"
const API_KEY = process.env.NEXT_PUBLIC_COINGECKO_API_KEY

interface ApiRequestOptions {
  endpoint: string
  params?: Record<string, string | number>
}

class CoinGeckoAPI {
  private async makeRequest<T>(options: ApiRequestOptions): Promise<T> {
    const { endpoint, params = {} } = options

    const url = new URL(`${BASE_URL}${endpoint}`)

    // Add API key if available
    if (API_KEY) {
      url.searchParams.set("x_cg_demo_api_key", API_KEY)
    }

    // Add other parameters
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value.toString())
    })

    try {
      const response = await fetch(url.toString(), {
        headers: {
          Accept: "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error("CoinGecko API Error:", error)
      throw error
    }
  }

  async getMarkets(
    params: {
      vs_currency?: string
      order?: string
      per_page?: number
      page?: number
      sparkline?: boolean
      price_change_percentage?: string
    } = {},
  ) {
    const defaultParams = {
      vs_currency: "usd",
      order: "market_cap_desc",
      per_page: 50,
      page: 1,
      sparkline: false,
      price_change_percentage: "24h",
      ...params,
    }

    return this.makeRequest<CoinMarketData[]>({
      endpoint: "/coins/markets",
      params: defaultParams,
    })
  }

  async getTrending() {
    return this.makeRequest<TrendingResponse>({
      endpoint: "/search/trending",
    })
  }

  async getCoinDetails(id: string) {
    return this.makeRequest<CoinDetails>({
      endpoint: `/coins/${id}`,
      params: {
        localization: "false",
        tickers: "false",
        market_data: "true",
        community_data: "false",
        developer_data: "false",
        sparkline: "false",
      },
    })
  }
}

export const coinGeckoAPI = new CoinGeckoAPI()

// Type definitions
export interface CoinMarketData {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  fully_diluted_valuation: number | null
  total_volume: number
  high_24h: number
  low_24h: number
  price_change_24h: number
  price_change_percentage_24h: number
  market_cap_change_24h: number
  market_cap_change_percentage_24h: number
  circulating_supply: number
  total_supply: number | null
  max_supply: number | null
  ath: number
  ath_change_percentage: number
  ath_date: string
  atl: number
  atl_change_percentage: number
  atl_date: string
  roi: any | null
  last_updated: string
}

export interface TrendingCoin {
  item: {
    id: string
    coin_id: number
    name: string
    symbol: string
    market_cap_rank: number
    thumb: string
    small: string
    large: string
    slug: string
    price_btc: number
    score: number
  }
}

export interface TrendingResponse {
  coins: TrendingCoin[]
  nfts: any[]
  categories: any[]
}

export interface CoinDetails {
  id: string
  symbol: string
  name: string
  description: {
    en: string
  }
  image: {
    thumb: string
    small: string
    large: string
  }
  market_data: {
    current_price: {
      usd: number
    }
    market_cap: {
      usd: number
    }
    total_volume: {
      usd: number
    }
    price_change_percentage_24h: number
  }
}
