"use client"

import { useState, useEffect } from "react"
import { X, ExternalLink, TrendingUp, TrendingDown } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { apiClient, type CoinDetails } from "@/lib/api-client"
import { LoadingSpinner } from "./loading-spinner"

interface CoinDetailsModalProps {
  coinId: string
  onClose: () => void
}

export function CoinDetailsModal({ coinId, onClose }: CoinDetailsModalProps) {
  const [coin, setCoin] = useState<CoinDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCoinDetails = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await apiClient.getCoinDetails(coinId)
        setCoin(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch coin details")
      } finally {
        setLoading(false)
      }
    }

    fetchCoinDetails()
  }, [coinId])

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

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Coin Details</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        {loading && (
          <div className="py-8">
            <LoadingSpinner />
          </div>
        )}

        {error && (
          <div className="text-center py-8">
            <p className="text-destructive">{error}</p>
            <Button variant="outline" onClick={onClose} className="mt-4 bg-transparent">
              Close
            </Button>
          </div>
        )}

        {coin && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
              <img src={coin.image.large || "/placeholder.svg"} alt={coin.name} className="w-16 h-16 rounded-full" />
              <div>
                <h2 className="text-2xl font-bold text-foreground">{coin.name}</h2>
                <p className="text-muted-foreground uppercase">{coin.symbol}</p>
              </div>
            </div>

            {/* Price Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Current Price</p>
                <p className="text-2xl font-bold text-foreground">{formatPrice(coin.market_data.current_price.usd)}</p>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Market Cap</p>
                <p className="text-xl font-semibold text-foreground">
                  {formatMarketCap(coin.market_data.market_cap.usd)}
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">24h Volume</p>
                <p className="text-xl font-semibold text-foreground">
                  {formatMarketCap(coin.market_data.total_volume.usd)}
                </p>
              </div>
            </div>

            {/* 24h Change */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">24h Change:</span>
              <Badge
                variant="secondary"
                className={`${
                  coin.market_data.price_change_percentage_24h >= 0
                    ? "text-green-500 bg-green-500/10"
                    : "text-red-500 bg-red-500/10"
                }`}
              >
                {coin.market_data.price_change_percentage_24h >= 0 ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {coin.market_data.price_change_percentage_24h.toFixed(2)}%
              </Badge>
            </div>

            {/* Description */}
            {coin.description.en && (
              <div>
                <h3 className="font-semibold text-foreground mb-2">About {coin.name}</h3>
                <div
                  className="text-sm text-muted-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: coin.description.en.split(".")[0] + ".",
                  }}
                />
              </div>
            )}

            {/* External Link */}
            <div className="pt-4 border-t border-border">
              <Button
                variant="outline"
                onClick={() => window.open(`https://coingecko.com/en/coins/${coinId}`, "_blank")}
                className="w-full"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View on CoinGecko
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
