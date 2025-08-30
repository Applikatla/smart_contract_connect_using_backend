#!/bin/bash

echo "🚀 Setting up Blockchain Integration for Your Backend"
echo "=================================================="

# Check if .env file exists
if [ ! -f "server/config/config.env" ]; then
    echo "📝 Creating config.env file..."
    cp server/config/config.env.example server/config/config.env
    echo "✅ Created config.env file. Please update it with your contract details."
else
    echo "✅ config.env file already exists."
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
else
    echo "✅ Dependencies already installed."
fi

echo ""
echo "🔧 Next Steps:"
echo "1. Update server/config/config.env with your contract details:"
echo "   - ETHEREUM_RPC_URL (e.g., https://mainnet.infura.io/v3/YOUR_PROJECT_ID)"
echo "   - PRIVATE_KEY (your wallet private key for transactions)"
echo "   - CONTRACT_ADDRESS (your deployed contract address)"
echo "   - CONTRACT_ABI (your contract ABI as JSON string)"
echo ""
echo "2. Update server/config/contractConfig.js with your contract configurations"
echo ""
echo "3. Start your server:"
echo "   npm start"
echo ""
echo "4. Test the API endpoints using the examples in server/examples/contractUsage.js"
echo ""
echo "📚 For detailed documentation, see BLOCKCHAIN_API_README.md"
echo ""
echo "🔒 Security Reminder: Never commit your private keys or sensitive data to version control!"
