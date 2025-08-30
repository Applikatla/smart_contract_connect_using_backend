# Testing Your Deployed Contract

Your contract has been successfully deployed and configured! Here's how to test it.

## 🎯 **Contract Details**
- **Address**: `0xb56c60ce9d0fa4d68910debf4446de9b0780413d`
- **Owner**: `0x642d2b8a1de2307a1cab2a7b13d57f018d7c02ae`
- **Network**: (Please specify which network you deployed to)

## 🚀 **Quick Start Testing**

### 1. Set Up Environment Variables

Create/update your `.env` file in the server directory:

```env
# Ethereum Configuration
ETHEREUM_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
PRIVATE_KEY=your_private_key_here

# Contract Details
MY_CONTRACT_ADDRESS=0xb56c60ce9d0fa4d68910debf4446de9b0780413d
NETWORK=sepolia  # or goerli, mainnet, etc.
```

### 2. Start Your Server

```bash
npm start
```

### 3. Get JWT Token

First, you need to authenticate to get a JWT token:

```bash
# Register a user (if you don't have one)
curl -X POST http://localhost:4000/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'

# Login to get JWT token
curl -X POST http://localhost:4000/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Copy the `token` from the response.

### 4. Update Test Script

Edit `server/examples/testDeployedContract.js` and replace:
```javascript
const JWT_TOKEN = 'your_jwt_token_here';
```
with your actual JWT token.

### 5. Run Tests

```bash
cd server/examples
node testDeployedContract.js
```

## 🧪 **Manual API Testing**

### Read Functions (No Authentication Required)

#### Get Current Block Number
```bash
curl -X GET http://localhost:4000/blockchain/block-number
```

#### Get Account Balance
```bash
curl -X GET http://localhost:4000/blockchain/balance/0x642d2b8a1de2307a1cab2a7b13d57f018d7c02ae
```

### Read Functions (Authentication Required)

#### Get Contract Data
```bash
curl -X POST http://localhost:4000/blockchain/custom \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractAddress": "0xb56c60ce9d0fa4d68910debf4446de9b0780413d",
    "contractABI": [/* Your ABI */],
    "functionName": "getData",
    "functionArgs": [],
    "operation": "read"
  }'
```

#### Get Contract Info
```bash
curl -X POST http://localhost:4000/blockchain/custom \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractAddress": "0xb56c60ce9d0fa4d68910debf4446de9b0780413d",
    "contractABI": [/* Your ABI */],
    "functionName": "getContractInfo",
    "functionArgs": [],
    "operation": "read"
  }'
```

#### Get Owner
```bash
curl -X POST http://localhost:4000/blockchain/custom \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractAddress": "0xb56c60ce9d0fa4d68910debf4446de9b0780413d",
    "contractABI": [/* Your ABI */],
    "functionName": "getOwner",
    "functionArgs": [],
    "operation": "read"
  }'
```

### Write Functions (Authentication + Private Key Required)

#### Store Data
```bash
curl -X POST http://localhost:4000/blockchain/custom \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractAddress": "0xb56c60ce9d0fa4d68910debf4446de9b0780413d",
    "contractABI": [/* Your ABI */],
    "functionName": "storeData",
    "functionArgs": ["Hello from API!"],
    "operation": "write"
  }'
```

#### Set Data (Owner Only)
```bash
curl -X POST http://localhost:4000/blockchain/custom \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "contractAddress": "0xb56c60ce9d0fa4d68910debf4446de9b0780413d",
    "contractABI": [/* Your ABI */],
    "functionName": "setData",
    "functionArgs": ["New data from API"],
    "operation": "write"
  }'
```

## 📋 **Expected Test Results**

When you run the test script, you should see:

```
🚀 Starting Contract Tests...
Contract Address: 0xb56c60ce9d0fa4d68910debf4446de9b0780413d
=====================================

📦 Testing getCurrentBlock()...
✅ Current Block: { blockNumber: "12345678" }

🔍 Testing getData()...
✅ getData result: "Hello from DataStorage Contract!"

📋 Testing getContractInfo()...
✅ Contract Info: {
  currentData: "Hello from DataStorage Contract!",
  contractOwner: "0x642d2b8a1de2307a1cab2a7b13d57f018d7c02ae",
  totalDataCount: "0"
}

👤 Testing getOwner()...
✅ Owner: "0x642d2b8a1de2307a1cab2a7b13d57f018d7c02ae"

📊 Testing getDataCount()...
✅ Data Count: "0"

🔐 Testing isOwner(0x642d2b8a1de2307a1cab2a7b13d57f018d7c02ae)...
✅ Is Owner: true

💰 Testing getBalance(0x642d2b8a1de2307a1cab2a7b13d57f018d7c02ae)...
✅ Balance: { address: "0x642d2b8a1de2307a1cab2a7b13d57f018d7c02ae", balance: "1.234567890123456789" }

✅ All tests completed!
```

## 🔧 **Troubleshooting**

### Common Issues:

1. **"Provider not set"**
   - Check your `ETHEREUM_RPC_URL` environment variable
   - Make sure you're using the correct network URL

2. **"Contract not found"**
   - Verify the contract address is correct
   - Check if you're connected to the right network

3. **"Unauthorized"**
   - Make sure you have a valid JWT token
   - Check if the token is expired

4. **"Insufficient gas"**
   - Make sure your wallet has enough ETH for gas fees
   - Check gas prices on the network

5. **"Only owner can call this function"**
   - Make sure you're using the owner's private key
   - Check if the function requires owner permissions

### Network-Specific Issues:

- **Sepolia**: Make sure you have Sepolia test ETH
- **Goerli**: Make sure you have Goerli test ETH
- **Mainnet**: Be very careful with real ETH

## 🎯 **Next Steps**

After successful testing:

1. **Integrate with your frontend**
2. **Add error handling**
3. **Implement caching for read operations**
4. **Add rate limiting**
5. **Monitor gas costs**
6. **Set up event listeners**

## 📞 **Need Help?**

If you encounter issues:
1. Check the network status
2. Verify your environment variables
3. Test with a simple read operation first
4. Check the server logs for detailed error messages

Your contract is ready to use! 🎉
