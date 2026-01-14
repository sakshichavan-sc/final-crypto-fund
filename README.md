# CryptoFund - Decentralized Crowdfunding Platform

A blockchain-based crowdfunding platform built on Polygon Amoy testnet that enables transparent, trustless campaign funding with direct POL donations.

![CryptoFund](public/og-image.png)

## 🚀 Features

- **Wallet Connection**: Seamless MetaMask integration with automatic network switching to Polygon Amoy
- **Campaign Creation**: Create fundraising campaigns with goals, deadlines, and descriptions stored on-chain
- **Direct Donations**: Donate POL directly from campaign cards without navigating to detail pages
- **Real-time Tracking**: View campaign progress, total raised, and backer counts
- **Blockchain Transparency**: All transactions verifiable on Polygonscan
- **NFT Rewards** *(Coming Soon)*: Badge rewards for donors based on contribution levels

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **Blockchain**: ethers.js v6, Polygon Amoy Testnet
- **Smart Contracts**: Solidity (OpenZeppelin v4.9.3)

## 📋 Prerequisites

- Node.js 18+ and npm
- MetaMask browser extension
- POL tokens on Polygon Amoy testnet ([Get from faucet](https://faucet.polygon.technology/))

## 🏃 Getting Started

### 1. Clone the repository

```bash
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

### 4. Open in browser

Navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── campaigns/       # Campaign-related components
│   │   └── CampaignCard.tsx
│   ├── layout/          # Layout components
│   │   └── Navbar.tsx
│   ├── nft/             # NFT badge components
│   │   └── BadgeDisplay.tsx
│   ├── ui/              # shadcn/ui components
│   └── web3/            # Blockchain components
│       └── WalletConnect.tsx
├── config/
│   ├── api.ts           # API configuration
│   └── contracts.ts     # Contract addresses & ABIs
├── hooks/
│   └── useCampaigns.ts  # Campaign data fetching hook
├── pages/
│   ├── Home.tsx         # Landing page with campaigns
│   ├── Dashboard.tsx    # User dashboard
│   ├── CreateCampaign.tsx
│   ├── CampaignDetail.tsx
│   └── Presentation.tsx # Project presentation slides
└── lib/
    └── utils.ts         # Utility functions
```

## 🔗 Smart Contracts

Deployed on Polygon Amoy Testnet:

| Contract | Address |
|----------|---------|
| CampaignFactory | `0x000DbD7E8eEA1C8b74bA0531872bFF4A664DdFa5` |
| NFTReward | `0x9c8879AC2a271Efe5846B2055193aAB9735cCAfe` |

## 🌐 Network Configuration

| Property | Value |
|----------|-------|
| Network | Polygon Amoy Testnet |
| Chain ID | 80002 |
| Currency | POL |
| RPC URL | https://rpc-amoy.polygon.technology |
| Explorer | https://amoy.polygonscan.com |

## 📖 Usage

### Connect Wallet
1. Click "Connect Wallet" in the navbar
2. Approve MetaMask connection
3. Network will auto-switch to Polygon Amoy

### Create a Campaign
1. Navigate to "Create Campaign"
2. Fill in title, description, goal (in POL), and deadline
3. Confirm transaction in MetaMask
4. Campaign appears on home page after confirmation

### Donate to a Campaign
1. Browse campaigns on the home page
2. Enter donation amount in POL
3. Click "Donate" button
4. Confirm transaction in MetaMask
5. View transaction on Polygonscan

## 🔧 Configuration

Contract addresses are configured in `src/config/contracts.ts`:

```typescript
export const CAMPAIGN_FACTORY_ADDRESS = "0x000DbD7E8eEA1C8b74bA0531872bFF4A664DdFa5";
export const NFT_REWARD_ADDRESS = "0x9c8879AC2a271Efe5846B2055193aAB9735cCAfe";
```

## 📱 Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with all campaigns |
| `/create` | Create new campaign form |
| `/campaign/:id` | Campaign detail view |
| `/dashboard` | User dashboard |
| `/presentation` | Interactive project presentation |

## 🚀 Deployment

### Build for production

```bash
npm run build
```



## 📄 License

MIT License - feel free to use this project for educational purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---
Author:
SAKSHI CHAVAN
BSC.BLOCKCHAIN TECHNOLOGY