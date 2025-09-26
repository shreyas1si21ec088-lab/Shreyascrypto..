"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { apiClient, type CoinMarketData, type TrendingCoin } from "@/lib/api-client"

interface UseCoinDataOptions {
  searchQuery: string
  sortBy: "market_cap" | "price" | "volume" | "price_change_24h"
  sortOrder: "asc" | "desc"
}

interface HighlightData {
  topGainers: CoinMarketData[]
  topLosers: CoinMarketData[]
  highestVolume: CoinMarketData[]
  trending: TrendingCoin[]
}

export function useCoinData({ searchQuery, sortBy, sortOrder }: UseCoinDataOptions) {
  const [coins, setCoins] = useState<CoinMarketData[]>([])
  const [highlights, setHighlights] = useState<HighlightData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const fetchCoins = useCallback(
    async (pageNum = 1, reset = true) => {
      try {
        setLoading(true)
        setError(null)

        const orderMap = {
          market_cap: "market_cap_desc",
          price: "price_desc",
          volume: "volume_desc",
          price_change_24h: "price_change_percentage_24h_desc",
        }

        const order = orderMap[sortBy]
        const adjustedOrder = sortOrder === "asc" ? order.replace("_desc", "_asc") : order

        const data = await apiClient.getMarkets({
          page: pageNum,
          per_page: 50,
          order: adjustedOrder,
        })

        if (reset) {
          setCoins(data)
        } else {
          setCoins((prev) => [...prev, ...data])
        }

        setHasMore(data.length === 50)
        setPage(pageNum)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch coin data")
      } finally {
        setLoading(false)
      }
    },
    [sortBy, sortOrder],
  )

  const fetchHighlights = useCallback(async () => {
    try {
      const [marketsData, trendingData] = await Promise.all([
        apiClient.getMarkets({ per_page: 100, order: "market_cap_desc" }),
        apiClient.getTrending(),
      ])

      // Sort by 24h change for gainers/losers
      const sortedByChange = [...marketsData].sort(
        (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h,
      )

      // Sort by volume
      const sortedByVolume = [...marketsData].sort((a, b) => b.total_volume - a.total_volume)

      setHighlights({
        topGainers: sortedByChange.slice(0, 5),
        topLosers: sortedByChange.slice(-5).reverse(),
        highestVolume: sortedByVolume.slice(0, 5),
        trending: trendingData.coins.slice(0, 5),
      })
    } catch (err) {
      console.error("Failed to fetch highlights:", err)
    }
  }, [])

  // Filter coins based on search query
  const filteredCoins = useMemo(() => {
    if (!searchQuery.trim()) return coins

    const query = searchQuery.toLowerCase()
    return coins.filter((coin) => coin.name.toLowerCase().includes(query) || coin.symbol.toLowerCase().includes(query))
  }, [coins, searchQuery])

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchCoins(page + 1, false)
    }
  }, [fetchCoins, loading, hasMore, page])

  const refetch = useCallback(() => {
    fetchCoins(1, true)
    fetchHighlights()
  }, [fetchCoins, fetchHighlights])

  useEffect(() => {
    fetchCoins(1, true)
    fetchHighlights()
  }, [fetchCoins, fetchHighlights])

  return {
    coins: filteredCoins,
    highlights,
    loading,
    error,
    refetch,
    hasMore,
    loadMore,
  }
}
