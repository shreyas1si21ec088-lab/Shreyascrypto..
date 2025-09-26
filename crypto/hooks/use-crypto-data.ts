"use client"

import { useState, useEffect, useCallback } from "react"
import { cryptoApi } from "@/lib/api-service"
import type { CoinMarketData, HighlightData } from "@/lib/types"

interface UseCryptoDataOptions {
  searchQuery?: string
  sortBy?: "market_cap" | "price" | "volume" | "price_change_24h"
  sortOrder?: "asc" | "desc"
}

export function useCryptoData(options: UseCryptoDataOptions = {}) {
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

        // TODO: Implement your sorting logic here
        const data = await cryptoApi.getMarkets({
          page: pageNum,
          per_page: 50,
          order: `${options.sortBy || "market_cap"}_${options.sortOrder || "desc"}`,
        })

        if (reset) {
          setCoins(data)
        } else {
          setCoins((prev) => [...prev, ...data])
        }

        setHasMore(data.length === 50)
        setPage(pageNum)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch data")
      } finally {
        setLoading(false)
      }
    },
    [options.sortBy, options.sortOrder],
  )

  const fetchHighlights = useCallback(async () => {
    try {
      const data = await cryptoApi.getHighlights()
      setHighlights(data)
    } catch (err) {
      console.error("Failed to fetch highlights:", err)
    }
  }, [])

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

  // Filter coins based on search query
  const filteredCoins = coins.filter((coin) => {
    if (!options.searchQuery) return true
    const query = options.searchQuery.toLowerCase()
    return coin.name.toLowerCase().includes(query) || coin.symbol.toLowerCase().includes(query)
  })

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
