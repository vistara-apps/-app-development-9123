# Morpho Pulse

A real-time dashboard for monitoring Morpho Blue protocol stablecoin lending rates.

## Features

- **Real-time Lending Rates**: Live USDC and USDT supply APY from Morpho Blue protocol
- **Auto-updating Data**: Rates refresh every 60 seconds automatically
- **Market Intelligence**: Data sourced from largest markets by Total Value Locked (TVL)
- **Web3 Integration**: Connect wallet with RainbowKit
- **Alert System**: Set up rate change notifications
- **API Access**: Pro/Enterprise tiers get API access
- **Subscription Management**: Tiered access with payment integration

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Web3**: wagmi, RainbowKit, viem
- **Data Source**: Morpho Blue GraphQL API
- **Testing**: Vitest, Testing Library
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd morpho-pulse

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests in watch mode
- `npm run test:run` - Run tests once

## Data Source

The application integrates with Morpho Blue's GraphQL API to fetch real-time lending rates:

- **API Endpoint**: `https://blue-api.morpho.org/graphql`
- **Update Frequency**: 60 seconds
- **Market Selection**: Largest markets by TVL for accuracy
- **Supported Assets**: USDC, USDT

For detailed implementation information, see [MORPHO_INTEGRATION.md](./MORPHO_INTEGRATION.md).

## Architecture

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard with real-time rates
│   ├── Header.tsx       # Navigation header
│   ├── AlertsPanel.tsx  # Rate alert management
│   ├── ApiPanel.tsx     # API access panel
│   └── SubscriptionPanel.tsx # Subscription management
├── hooks/               # Custom React hooks
│   ├── useMorphoData.ts # Morpho API integration
│   └── usePaymentContext.ts # Payment handling
└── test/               # Test utilities
    └── setup.ts        # Test configuration
```

## Testing

The project includes comprehensive tests for the Morpho API integration:

```bash
# Run all tests
npm run test:run

# Run tests in watch mode
npm run test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

[License information]