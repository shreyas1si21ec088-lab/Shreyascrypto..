"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Volume2, Star } from "lucide-react"
import type { HighlightData } from "@/lib/types"
import { LoadingSpinner } from "./loading-spinner"

interface HighlightsSectionProps {
  highlights: HighlightData | null
  loading: boolean
}

export function HighlightsSection({ highlights, loading }: HighlightsSectionProps) {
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

  if (loading || !highlights) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="p-6">
            <LoadingSpinner />
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-foreground">Market Highlights</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Top Gainers */}
        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-green-500">
              <TrendingUp className="h-5 w-5" />
              Top Gainers (24h)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {highlights.topGainers.slice(0, 3).map((coin) => (
              <div key={coin.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={coin.image || "/placeholder.svg"} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <div>
                    <div className="font-medium text-sm text-foreground">{coin.symbol.toUpperCase()}</div>
                    <div className="text-xs text-muted-foreground">{formatPrice(coin.current_price)}</div>
                  </div>
                </div>
                <Badge variant="secondary" className="text-green-500 bg-green-500/10">
                  +{coin.price_change_percentage_24h.toFixed(1)}%
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Losers */}
        <Card className="bg-gradient-to-br from-red-500/10 to-red-600/5 border-red-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-red-500">
              <TrendingDown className="h-5 w-5" />
              Top Losers (24h)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {highlights.topLosers.slice(0, 3).map((coin) => (
              <div key={coin.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={coin.image || "/placeholder.svg"} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <div>
                    <div className="font-medium text-sm text-foreground">{coin.symbol.toUpperCase()}</div>
                    <div className="text-xs text-muted-foreground">{formatPrice(coin.current_price)}</div>
                  </div>
                </div>
                <Badge variant="secondary" className="text-red-500 bg-red-500/10">
                  {coin.price_change_percentage_24h.toFixed(1)}%
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Highest Volume */}
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-blue-500">
              <Volume2 className="h-5 w-5" />
              Highest Volume
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {highlights.highestVolume.slice(0, 3).map((coin) => (
              <div key={coin.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={coin.image || "/placeholder.svg"} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <div>
                    <div className="font-medium text-sm text-foreground">{coin.symbol.toUpperCase()}</div>
                    <div className="text-xs text-muted-foreground">{formatPrice(coin.current_price)}</div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground text-right">{formatMarketCap(coin.total_volume)}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Trending */}
        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-purple-500">
              <Star className="h-5 w-5" />
              Trending
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {highlights.trending.slice(0, 3).map((trending) => (
              <div key={trending.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={trending.thumb || "/placeholder.svg"}
                    alt={trending.name}
                    className="w-6 h-6 rounded-full"
                  />
                  <div>
                    <div className="font-medium text-sm text-foreground">{trending.symbol}</div>
                    <div className="text-xs text-muted-foreground">#{trending.market_cap_rank}</div>
                  </div>
                </div>
                <Badge variant="outline" className="text-purple-500 border-purple-500/30">
                  Trending
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
