# Morpho Blue API Integration

## Overview

This document describes the real-time stablecoin lending rates integration with Morpho Blue protocol implemented in the Morpho Pulse application.

## Implementation

### API Integration

The application now fetches real-time lending rates from Morpho Blue's GraphQL API:

- **Endpoint**: `https://blue-api.morpho.org/graphql`
- **Update Frequency**: Every 60 seconds
- **Supported Assets**: USDC, USDT

### Key Components

#### `useMorphoData` Hook

Located in `src/hooks/useMorphoData.ts`, this hook:

- Fetches real-time lending rates from Morpho Blue API
- Processes GraphQL responses to extract supply APY data
- Selects the largest markets by Total Value Locked (TVL)
- Converts decimal APY values to percentages
- Handles errors gracefully with user-friendly messages
- Updates data every 60 seconds automatically

#### GraphQL Query

```graphql
query {
  markets(
    where: {
      loanAsset: { symbol_in: ["USDC", "USDT"] }
    }
    orderBy: supplyAssetsUsd
    orderDirection: desc
    first: 10
  ) {
    items {
      uniqueKey
      loanAsset {
        symbol
      }
      supplyAPY
      borrowAPY
      state {
        supplyAssetsUsd
        borrowAssetsUsd
      }
    }
  }
}
```

### Data Processing

1. **Market Selection**: The app selects the largest markets by TVL for each stablecoin
2. **Rate Conversion**: APY values are converted from decimal (0.045) to percentage (4.5%)
3. **Error Handling**: Network errors, invalid responses, and HTTP errors are handled gracefully

### UI Updates

The Dashboard component now displays:

- Real-time lending rates from Morpho Blue
- Last updated timestamp
- Protocol information (Morpho Blue)
- Market data sourced from largest markets by TVL

### Testing

Tests are located in `src/hooks/__tests__/useMorphoData.test.ts` and cover:

- Correct API response processing
- Empty markets response handling
- Rate conversion accuracy
- API call verification

## Usage

The integration is automatically active when the application loads. Users will see:

1. Loading state while fetching initial data
2. Real-time USDC and USDT lending rates
3. Automatic updates every 60 seconds
4. Error messages if API is unavailable

## Technical Details

### Dependencies

- Native `fetch` API for HTTP requests
- React hooks for state management
- TypeScript for type safety

### Error Handling

The implementation includes comprehensive error handling for:

- Network connectivity issues
- API response format changes
- HTTP status errors
- Invalid or missing data

### Performance Considerations

- 60-second update interval to avoid rate limiting
- Efficient market selection by TVL
- Minimal re-renders through proper state management

## Future Enhancements

Potential improvements include:

1. WebSocket integration for real-time updates
2. Historical rate data visualization
3. Additional stablecoin support (DAI, FRAX, etc.)
4. Rate change notifications
5. Market depth information