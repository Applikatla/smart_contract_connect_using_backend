# Smart Contract Deployment Guide

This guide will help you deploy the DataStorage smart contract and integrate it with your backend API.

## 📋 Prerequisites

1. **Node.js** (v16 or higher)
2. **npm** or **yarn**
3. **MetaMask** or another Ethereum wallet
4. **Test ETH** for gas fees (for testnet deployment)
5. **Infura account** (or other RPC provider)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd contracts
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the `contracts` directory:

```env
# Your private key (without 0x prefix)
PRIVATE_KEY=your_private_key_here

# RPC URLs (replace with your own)
GOERLI_RPC_URL=https://goerli.infura.io/v3/YOUR_PROJECT_ID
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
MAINNET_RPC_URL=https://mainnet.infura.io/v3/YOUR_PROJECT_ID

# Optional: Etherscan API key for contract verification
ETHERSCAN_API_KEY=your_etherscan_api_key
```

### 3. Compile the Contract

```bash
npm run compile
```

### 4. Test the Contract (Optional)

```bash
npm test
```

### 5. Deploy to Testnet

Choose one of the following commands:

```bash
# Deploy to Goerli testnet
npm run deploy:goerli

# Deploy to Sepolia testnet
npm run deploy:sepolia

# Deploy to Mumbai testnet (Polygon)
npm run deploy:mumbai
```

### 6. Deploy to Mainnet (Production)

⚠️ **WARNING**: Only deploy to mainnet when you're ready for production!

```bash
# Deploy to Ethereum mainnet
npm run deploy:mainnet

# Deploy to Polygon mainnet
npm run deploy:polygon
```

## 📝 Contract Functions

The DataStorage contract includes the following functions:

### Read Functions (View/Pure)
- `getData()` - Get the current stored data
- `getDataById(uint256 _id)` - Get data by ID
- `getDataCount()` - Get total number of stored data entries
- `getOwner()` - Get contract owner address
- `getContractInfo()` - Get comprehensive contract information
- `isOwner(address _address)` - Check if address is owner
- `getMultipleData(uint256[] _ids)` - Get multiple data entries

### Write Functions (State-Changing)
- `setData(string _newData)` - Set new data (owner only)
- `storeData(string _data)` - Store new data with auto-incrementing ID
- `transferOwnership(address _newOwner)` - Transfer ownership (owner only)

### Events
- `DataUpdated(string newData, uint256 timestamp)`
- `DataStored(uint256 id, string data, uint256 timestamp)`
- `OwnershipTransferred(address previousOwner, address newOwner)`

## 🔧 Backend Integration

After deployment, you'll receive a contract address. Use this to update your backend configuration:

### 1. Update Environment Variables

In your backend `.env` file:

```env
# Contract details
MY_CONTRACT_ADDRESS=0xYourDeployedContractAddress
MY_CONTRACT_ABI=[{"inputs":[],"name":"getData","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},...]
```

### 2. Update Contract Configuration

In `server/config/contractConfig.js`:

```javascript
const CONTRACT_CONFIGS = {
    'dataStorage': {
        address: '0xYourDeployedContractAddress',
        abi: [/* Copy the ABI from DataStorage.abi.json */],
        network: 'sepolia' // or your chosen network
    }
};
```

### 3. Test the Integration

Use the example script:

```bash
cd server/examples
node contractUsage.js
```

## 🧪 Testing Examples

### Read Data
```bash
curl -X POST http://localhost:4000/blockchain/custom \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractAddress": "0xYourContractAddress",
    "contractABI": [/* Your ABI */],
    "functionName": "getData",
    "functionArgs": [],
    "operation": "read"
  }'
```

### Store Data
```bash
curl -X POST http://localhost:4000/blockchain/custom \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractAddress": "0xYourContractAddress",
    "contractABI": [/* Your ABI */],
    "functionName": "storeData",
    "functionArgs": ["Hello from API!"],
    "operation": "write"
  }'
```

### Get Contract Info
```bash
curl -X POST http://localhost:4000/blockchain/custom \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractAddress": "0xYourContractAddress",
    "contractABI": [/* Your ABI */],
    "functionName": "getContractInfo",
    "functionArgs": [],
    "operation": "read"
  }'
```

## 🔍 Contract Verification

After deployment, verify your contract on Etherscan:

```bash
npx hardhat verify --network sepolia 0xYourContractAddress "Hello from DataStorage Contract!"
```

## 📊 Gas Optimization

The contract is optimized for gas efficiency:
- Uses efficient data structures
- Minimizes storage operations
- Includes gas estimation in deployment

## 🛡️ Security Features

- **Ownership Control**: Only owner can modify critical data
- **Input Validation**: Proper checks for invalid inputs
- **Access Control**: Restricted functions for owner-only operations
- **Event Logging**: Comprehensive event emission for transparency

## 🚨 Important Notes

1. **Never share your private key**
2. **Test thoroughly on testnets first**
3. **Keep track of gas costs**
4. **Verify your contract after deployment**
5. **Backup your deployment information**

## 📞 Support

If you encounter issues:
1. Check the Hardhat documentation
2. Verify your environment variables
3. Ensure you have sufficient test ETH
4. Check network connectivity

## 🎯 Next Steps

After successful deployment:
1. Test all contract functions
2. Integrate with your backend API
3. Implement frontend integration
4. Monitor contract usage
5. Consider upgrading for production features
