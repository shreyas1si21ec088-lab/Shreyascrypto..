interface ApiRequestOptions {
  endpoint: string
  params?: Record<string, string | number>
}

class ApiClient {
  private async makeRequest<T>(options: ApiRequestOptions): Promise<T> {
    const { endpoint, params = {} } = options

    const url = new URL(`/api${endpoint}`, window.location.origin)

    // Add parameters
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
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `API Error: ${response.status} ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error("API Client Error:", error)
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
      endpoint: "/coins/trending",
    })
  }

  async getCoinDetails(id: string) {
    return this.makeRequest<CoinDetails>({
      endpoint: `/coins/${id}`,
    })
  }
}

export const apiClient = new ApiClient()

// Type definitions remain the same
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
