# CryptoTracker - Live Cryptocurrency Dashboard

A production-ready cryptocurrency dashboard built with Next.js that fetches live market data from the CoinGecko API. Features a modern dark theme inspired by professional trading platforms.

## 🚀 Features

### Core Functionality
- **Live Market Data**: Real-time cryptocurrency prices, market caps, and volume data
- **Comprehensive Coin Table**: Sortable table with pagination/infinite scroll
- **Market Highlights**: Top gainers, losers, highest volume, and trending coins
- **Advanced Search**: Debounced search by coin name or symbol
- **Detailed Coin Views**: Modal with comprehensive coin information
- **Responsive Design**: Mobile-first approach with professional dark theme

### Technical Features
- **Secure API Integration**: Server-side API routes protect sensitive credentials
- **Error Handling**: Robust error states with retry functionality
- **Loading States**: Skeleton loaders and spinners for optimal UX
- **Performance Optimized**: Debounced search, efficient pagination, and server-side caching
- **Accessibility**: Keyboard navigation, screen reader support, and semantic HTML
- **Type Safety**: Full TypeScript implementation with proper type definitions

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with custom design tokens
- **UI Components**: shadcn/ui component library
- **API**: CoinGecko API v3 (via secure server routes)
- **State Management**: React hooks with custom data fetching
- **Icons**: Lucide React

## 🏗 Architecture & Design Patterns

### API Layer
- **Server-Side Routes**: Secure API integration using Next.js API routes
- **Adapter Pattern**: Clean abstraction over external API calls
- **Error Boundary**: Centralized error handling with user-friendly messages
- **Caching Strategy**: Server-side caching with Next.js revalidation

### Data Management
- **Custom Hooks**: `useCoinData` for centralized state management
- **Debouncing**: Search input optimization with `useDebounce` hook
- **Server-Side Caching**: API responses cached at the server level

### UI Architecture
- **Component Composition**: Small, reusable components following single responsibility
- **Separation of Concerns**: Clear separation between data, presentation, and business logic
- **Design System**: Consistent theming with CSS custom properties

### Security
- **API Key Protection**: Sensitive credentials kept server-side only
- **Request Validation**: Server-side parameter validation and sanitization
- **Rate Limiting**: Built-in protection against API abuse

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm/yarn/pnpm

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd crypto-dashboard
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Environment Setup**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   
   Add your CoinGecko API key (optional but recommended):
   \`\`\`env
   COINGECKO_API_KEY=your_api_key_here
   \`\`\`
   
   **Important**: Use `COINGECKO_API_KEY` (server-side) not `NEXT_PUBLIC_COINGECKO_API_KEY`

4. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 API Configuration

### CoinGecko API Key
While the app works without an API key, getting one is recommended for:
- Higher rate limits
- More reliable service
- Access to additional endpoints

**Get your free API key**: [CoinGecko API Documentation](https://docs.coingecko.com/docs/setting-up-your-api-key)

### Environment Variables
\`\`\`env
# Server-side API key (secure)
COINGECKO_API_KEY=your_api_key_here
\`\`\`

**Security Note**: The API key is kept server-side only and never exposed to the client.

## 📊 API Architecture

### Internal API Routes
- **`/api/coins/markets`** - Proxies CoinGecko markets endpoint
- **`/api/coins/trending`** - Proxies CoinGecko trending endpoint  
- **`/api/coins/[id]`** - Proxies CoinGecko coin details endpoint

### Benefits
- **Security**: API keys never exposed to client
- **Caching**: Server-side response caching
- **Rate Limiting**: Centralized request management
- **Error Handling**: Consistent error responses

## 🎨 Design System

### Color Palette
- **Primary**: Purple accent (`oklch(0.7 0.15 260)`)
- **Background**: Deep dark (`oklch(0.08 0 0)`)
- **Cards**: Elevated dark (`oklch(0.12 0 0)`)
- **Text**: High contrast white (`oklch(0.98 0 0)`)
- **Accents**: Green/Red for gains/losses

### Typography
- **Primary**: Geist Sans for UI elements
- **Monospace**: Geist Mono for numerical data
- **Hierarchy**: Clear heading structure with proper contrast

## 🔮 Future Enhancements

### Planned Features
- **Real-time Updates**: WebSocket integration for live price updates
- **Portfolio Tracking**: User accounts with portfolio management
- **Advanced Charts**: Interactive price charts with technical indicators
- **Price Alerts**: Customizable notifications for price movements
- **Favorites System**: Save and track preferred cryptocurrencies

### Scalability Considerations
- **Module Boundaries**: Clear separation for easy feature additions
- **State Management**: Ready for Redux/Zustand if complexity grows
- **Microservices**: API layer designed for easy backend integration
- **Database Integration**: Ready for user data persistence

### Production Hardening
- **Monitoring**: Error tracking with Sentry integration
- **Logging**: Structured logging for debugging
- **Rate Limiting**: Advanced server-side request throttling
- **Fallbacks**: Graceful degradation for API failures
- **Security**: Enhanced request validation and sanitization

## 🚨 Known Limitations

- **Rate Limits**: Free CoinGecko API has usage restrictions
- **Real-time Data**: Updates on page refresh, not live streaming
- **Historical Data**: Limited to 24h changes without premium API
- **Offline Support**: No offline functionality currently implemented

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [CoinGecko](https://coingecko.com) for providing the cryptocurrency data API
- [shadcn/ui](https://ui.shadcn.com) for the beautiful component library
- [Lucide](https://lucide.dev) for the icon set
- Design inspiration from professional trading platforms
