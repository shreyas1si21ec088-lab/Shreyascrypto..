"use client"

import type React from "react"

import { useState } from "react"
import { ChevronUp, ChevronDown, TrendingUp, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { CoinMarketData } from "@/lib/coingecko-api"
import { CoinDetailsModal } from "./coin-details-modal"
import { LoadingSpinner } from "./loading-spinner"

interface CoinTableProps {
  coins: CoinMarketData[]
  loading: boolean
  sortBy: "market_cap" | "price" | "volume" | "price_change_24h"
  sortOrder: "asc" | "desc"
  onSort: (field: "market_cap" | "price" | "volume" | "price_change_24h", order: "asc" | "desc") => void
  hasMore: boolean
  onLoadMore: () => void
}

export function CoinTable({ coins, loading, sortBy, sortOrder, onSort, hasMore, onLoadMore }: CoinTableProps) {
  const [selectedCoin, setSelectedCoin] = useState<string | null>(null)

  const handleSort = (field: typeof sortBy) => {
    const newOrder = sortBy === field && sortOrder === "desc" ? "asc" : "desc"
    onSort(field, newOrder)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: price < 1 ? 6 : 2,
      maximumFractionDigits: price < 1 ? 6 : 2,
    }).format(price)
  }

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`
    return `$${marketCap.toLocaleString()}`
  }

  const SortButton = ({ field, children }: { field: typeof sortBy; children: React.ReactNode }) => (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => handleSort(field)}
      className="h-auto p-1 font-semibold text-muted-foreground hover:text-foreground"
    >
      <span className="flex items-center gap-1">
        {children}
        {sortBy === field &&
          (sortOrder === "desc" ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />)}
      </span>
    </Button>
  )

  if (loading && coins.length === 0) {
    return (
      <Card className="p-8">
        <LoadingSpinner />
      </Card>
    )
  }

  return (
    <>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="text-left p-4 font-semibold text-muted-foreground">#</th>
                <th className="text-left p-4 font-semibold text-muted-foreground">Name</th>
                <th className="text-right p-4">
                  <SortButton field="price">Price</SortButton>
                </th>
                <th className="text-right p-4">
                  <SortButton field="price_change_24h">24h Change</SortButton>
                </th>
                <th className="text-right p-4">
                  <SortButton field="market_cap">Market Cap</SortButton>
                </th>
                <th className="text-right p-4">
                  <SortButton field="volume">Volume (24h)</SortButton>
                </th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin) => (
                <tr
                  key={coin.id}
                  className="border-b border-border hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedCoin(coin.id)}
                >
                  <td className="p-4 text-muted-foreground">{coin.market_cap_rank}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={coin.image || "/placeholder.svg"}
                        alt={coin.name}
                        className="w-8 h-8 rounded-full"
                        loading="lazy"
                      />
                      <div>
                        <div className="font-semibold text-foreground">{coin.name}</div>
                        <div className="text-sm text-muted-foreground uppercase">{coin.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-right font-mono text-foreground">{formatPrice(coin.current_price)}</td>
                  <td className="p-4 text-right">
                    <div
                      className={`flex items-center justify-end gap-1 ${
                        coin.price_change_percentage_24h >= 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {coin.price_change_percentage_24h >= 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      <span className="font-mono">{coin.price_change_percentage_24h.toFixed(2)}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-right font-mono text-foreground">{formatMarketCap(coin.market_cap)}</td>
                  <td className="p-4 text-right font-mono text-foreground">{formatMarketCap(coin.total_volume)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {hasMore && (
          <div className="p-4 border-t border-border text-center">
            <Button
              onClick={onLoadMore}
              disabled={loading}
              variant="outline"
              className="w-full sm:w-auto bg-transparent"
            >
              {loading ? <LoadingSpinner size="sm" /> : "Load More"}
            </Button>
          </div>
        )}
      </Card>

      {selectedCoin && <CoinDetailsModal coinId={selectedCoin} onClose={() => setSelectedCoin(null)} />}
    </>
  )
}
