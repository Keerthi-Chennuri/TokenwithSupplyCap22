# Supply Cap Token Frontend

A professional, stylish React frontend for interacting with the Supply Cap Token smart contract on the Aptos blockchain.

## Features

- 🎨 **Modern UI**: Glassmorphism design with gradient backgrounds
- 🔗 **Wallet Integration**: Seamless Petra wallet connection
- 📊 **Token Dashboard**: Real-time token information display
- 💰 **Balance Tracking**: View your token balance
- 🪙 **Minting Interface**: Owner-only token minting functionality
- 📱 **Responsive Design**: Works on all devices

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Petra Wallet browser extension

### Installation

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Start the development server:**
```bash
npm start
```

3. **Open your browser:**
Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── WalletConnector.tsx    # Wallet connection UI
│   │   ├── TokenInfo.tsx          # Token information display
│   │   ├── BalanceSection.tsx     # User balance display
│   │   ├── MintSection.tsx        # Token minting interface
│   │   ├── Header.tsx             # App header
│   │   └── Footer.tsx             # App footer
│   ├── App.tsx                    # Main app component
│   └── index.tsx                  # App entry point
├── public/
├── package.json
├── tailwind.config.js
└── README.md
```

## Usage

1. **Connect Wallet**: Click "Connect" to connect your Petra wallet
2. **View Token Info**: See real-time token information including name, symbol, supply, and max supply
3. **Check Balance**: View your current token balance
4. **Mint Tokens**: If you're the contract owner, you can mint new tokens by specifying recipient and amount

## Configuration

The frontend is configured to work with the Aptos Testnet by default. To change to Mainnet, update the network configuration in the components.

## Styling

The frontend uses:
- **Tailwind CSS** for styling
- **Glassmorphism** design elements
- **Gradient backgrounds** for a modern look
- **Responsive design** for mobile compatibility

## Dependencies

- React 18
- TypeScript
- Tailwind CSS
- @aptos-labs/wallet-adapter-react
- @aptos-labs/ts-sdk
- lucide-react (icons)

## Development

To start development:
```bash
npm start
```

The app will automatically reload when you make changes to the code.

## Deployment

Build the app for production:
```bash
npm run build
```

The build files will be in the `build/` directory, ready for deployment to any static hosting service.

## Support

For issues or questions, please open an issue in the repository or contact the development team.
