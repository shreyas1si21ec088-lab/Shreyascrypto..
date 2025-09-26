"use client"

import { useState } from "react"
import { CoinTable } from "@/components/coin-table"
import { HighlightsSection } from "@/components/highlights-section"
import { SearchBar } from "@/components/search-bar"
import { ErrorMessage } from "@/components/error-message"
import { useCryptoData } from "@/hooks/use-crypto-data"

export default function CryptoDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"market_cap" | "price" | "volume" | "price_change_24h">("market_cap")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const { coins, highlights, loading, error, refetch, hasMore, loadMore } = useCryptoData({
    searchQuery,
    sortBy,
    sortOrder,
  })

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">CryptoTracker</h1>
              <p className="text-muted-foreground mt-1">Live cryptocurrency market data</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleTimeString()}</div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Highlights Section */}
        <HighlightsSection highlights={highlights} loading={loading} />

        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <h2 className="text-2xl font-semibold text-foreground">All Cryptocurrencies</h2>
            <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search coins..." />
          </div>
        </div>

        {/* Coins Table */}
        <CoinTable
          coins={coins}
          loading={loading}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={(field, order) => {
            setSortBy(field)
            setSortOrder(order)
          }}
          hasMore={hasMore}
          onLoadMore={loadMore}
        />
      </main>
    </div>
  )
}
