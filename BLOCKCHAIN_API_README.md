# Blockchain API Documentation

This document explains how to use the backend endpoints to interact with Ethereum smart contracts.

## Setup

### 1. Install Dependencies
```bash
npm install ethers web3
```

### 2. Environment Variables
Create a `.env` file in the server directory with the following variables:

```env
# Ethereum Configuration
ETHEREUM_RPC_URL=https://mainnet.infura.io/v3/YOUR_PROJECT_ID
PRIVATE_KEY=your_private_key_for_transactions

# Contract Addresses
MY_CONTRACT_ADDRESS=0x1234567890123456789012345678901234567890
TOKEN_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
NFT_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000

# Contract ABIs (JSON strings)
MY_CONTRACT_ABI=[{"inputs":[],"name":"getData","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"}]
TOKEN_CONTRACT_ABI=[]
NFT_CONTRACT_ABI=[]

# Network Configuration
NETWORK=mainnet
MAINNET_RPC_URL=https://mainnet.infura.io/v3/YOUR_PROJECT_ID
GOERLI_RPC_URL=https://goerli.infura.io/v3/YOUR_PROJECT_ID
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
```

### 3. Configure Your Contract
Update `server/config/contractConfig.js` with your actual contract details:

```javascript
const CONTRACT_CONFIGS = {
    'yourContract': {
        address: '0xYourContractAddress',
        abi: [/* Your contract ABI */],
        network: 'mainnet'
    }
};
```

## API Endpoints

### Public Endpoints (No Authentication Required)

#### 1. Get Current Block Number
```http
GET /blockchain/block-number
```

**Response:**
```json
{
    "success": true,
    "data": {
        "blockNumber": "18456789"
    }
}
```

#### 2. Get Account Balance
```http
GET /blockchain/balance/:address
```

**Example:**
```http
GET /blockchain/balance/0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6
```

**Response:**
```json
{
    "success": true,
    "data": {
        "address": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
        "balance": "1.234567890123456789",
        "balanceInEth": "1.234567890123456789"
    }
}
```

#### 3. Get Transaction Details
```http
GET /blockchain/transaction/:txHash
```

**Example:**
```http
GET /blockchain/transaction/0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
```

**Response:**
```json
{
    "success": true,
    "data": {
        "transaction": {
            "hash": "0x1234567890abcdef...",
            "from": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
            "to": "0xContractAddress",
            "value": "0x0",
            "gas": "0x186a0",
            "gasPrice": "0x3b9aca00"
        },
        "receipt": {
            "status": 1,
            "gasUsed": "0x12345"
        }
    }
}
```

#### 4. Get Contract Information
```http
GET /blockchain/contract-info/:contractName
```

**Example:**
```http
GET /blockchain/contract-info/myContract
```

**Response:**
```json
{
    "success": true,
    "data": {
        "contractName": "myContract",
        "address": "0x1234567890123456789012345678901234567890",
        "abi": [/* Contract ABI */]
    }
}
```

### Protected Endpoints (Authentication Required)

#### 1. Read from Smart Contract
```http
POST /blockchain/read
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
    "contractName": "myContract",
    "functionName": "getData",
    "functionArgs": []
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "success": true,
        "data": "Hello from smart contract!",
        "functionName": "getData",
        "contractAddress": "0x1234567890123456789012345678901234567890"
    }
}
```

#### 2. Write to Smart Contract
```http
POST /blockchain/write
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
    "contractName": "myContract",
    "functionName": "setData",
    "functionArgs": ["New data value"],
    "options": {
        "gasLimit": 200000,
        "gasPrice": "20000000000"
    }
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "success": true,
        "transactionHash": "0x1234567890abcdef...",
        "receipt": {
            "status": 1,
            "gasUsed": "0x12345"
        },
        "functionName": "setData",
        "contractAddress": "0x1234567890123456789012345678901234567890"
    }
}
```

#### 3. Get Contract Events
```http
GET /blockchain/events/:contractName/:eventName?fromBlock=0&toBlock=latest
Authorization: Bearer YOUR_JWT_TOKEN
```

**Example:**
```http
GET /blockchain/events/myContract/DataUpdated?fromBlock=18456000&toBlock=latest
```

**Response:**
```json
{
    "success": true,
    "data": {
        "success": true,
        "events": [
            {
                "transactionHash": "0x1234567890abcdef...",
                "blockNumber": 18456789,
                "args": {
                    "0": "New data value",
                    "data": "New data value"
                },
                "eventName": "DataUpdated"
            }
        ],
        "contractAddress": "0x1234567890123456789012345678901234567890"
    }
}
```

#### 4. Custom Contract Interaction
```http
POST /blockchain/custom
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
    "contractAddress": "0xYourContractAddress",
    "contractABI": [/* Your contract ABI */],
    "functionName": "yourFunction",
    "functionArgs": ["arg1", "arg2"],
    "operation": "read"
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "success": true,
        "data": "Function result",
        "functionName": "yourFunction",
        "contractAddress": "0xYourContractAddress"
    }
}
```

## Example Usage with Your Contract

### Step 1: Configure Your Contract
Update `server/config/contractConfig.js`:

```javascript
const CONTRACT_CONFIGS = {
    'myToken': {
        address: '0xYourTokenContractAddress',
        abi: [
            {
                "inputs": [],
                "name": "name",
                "outputs": [{"internalType": "string", "name": "", "type": "string"}],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [],
                "name": "symbol",
                "outputs": [{"internalType": "string", "name": "", "type": "string"}],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [{"internalType": "address", "name": "account", "type": "address"}],
                "name": "balanceOf",
                "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
                "stateMutability": "view",
                "type": "function"
            }
        ],
        network: 'mainnet'
    }
};
```

### Step 2: Call Contract Functions

#### Get Token Name
```bash
curl -X POST http://localhost:4000/blockchain/read \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractName": "myToken",
    "functionName": "name",
    "functionArgs": []
  }'
```

#### Get Token Balance
```bash
curl -X POST http://localhost:4000/blockchain/read \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractName": "myToken",
    "functionName": "balanceOf",
    "functionArgs": ["0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"]
  }'
```

## Error Handling

The API returns appropriate error messages for various scenarios:

- **400 Bad Request**: Missing required parameters
- **401 Unauthorized**: Invalid or missing authentication token
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Contract configuration not found
- **500 Internal Server Error**: Blockchain interaction failed

## Security Considerations

1. **Private Key Security**: Never expose your private key in client-side code
2. **Environment Variables**: Store sensitive data in environment variables
3. **Authentication**: Use JWT tokens for protected endpoints
4. **Rate Limiting**: Consider implementing rate limiting for blockchain calls
5. **Gas Estimation**: Always estimate gas before transactions
6. **Error Handling**: Handle blockchain errors gracefully

## Testing

### Test on Testnet First
Before using mainnet, test your endpoints on a testnet like Goerli or Sepolia:

```env
NETWORK=goerli
ETHEREUM_RPC_URL=https://goerli.infura.io/v3/YOUR_PROJECT_ID
```

### Example Test Script
```javascript
// test-blockchain.js
const axios = require('axios');

const BASE_URL = 'http://localhost:4000/blockchain';
const TOKEN = 'your_jwt_token';

async function testBlockchainAPI() {
    try {
        // Get current block number
        const blockResponse = await axios.get(`${BASE_URL}/block-number`);
        console.log('Current block:', blockResponse.data);

        // Read from contract
        const readResponse = await axios.post(`${BASE_URL}/read`, {
            contractName: 'myContract',
            functionName: 'getData',
            functionArgs: []
        }, {
            headers: { Authorization: `Bearer ${TOKEN}` }
        });
        console.log('Contract read result:', readResponse.data);

    } catch (error) {
        console.error('Error:', error.response?.data || error.message);
    }
}

testBlockchainAPI();
```

## Troubleshooting

### Common Issues

1. **"Provider not set"**: Check your `ETHEREUM_RPC_URL` environment variable
2. **"Contract not found"**: Verify contract address and ABI in configuration
3. **"Insufficient gas"**: Increase gas limit in transaction options
4. **"Invalid private key"**: Check your private key format and environment variable
5. **"Network error"**: Verify RPC URL and network connectivity

### Debug Mode
Enable debug logging by setting:
```env
DEBUG=blockchain:*
```

This will help you troubleshoot blockchain interactions.
