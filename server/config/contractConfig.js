// Contract configurations - Store your actual contract details here
// You can also use environment variables for sensitive data

const CONTRACT_CONFIGS = {
    // Your deployed DataStorage contract
    'dataStorage': {
        address: '0xb56c60ce9d0fa4d68910debf4446de9b0780413d',
        abi: [
            {
                "inputs": [
                    {
                        "internalType": "string",
                        "name": "_initialData",
                        "type": "string"
                    }
                ],
                "stateMutability": "nonpayable",
                "type": "constructor"
            },
            {
                "anonymous": false,
                "inputs": [
                    {
                        "indexed": false,
                        "internalType": "uint256",
                        "name": "id",
                        "type": "uint256"
                    },
                    {
                        "indexed": false,
                        "internalType": "string",
                        "name": "data",
                        "type": "string"
                    },
                    {
                        "indexed": false,
                        "internalType": "uint256",
                        "name": "timestamp",
                        "type": "uint256"
                    }
                ],
                "name": "DataStored",
                "type": "event"
            },
            {
                "anonymous": false,
                "inputs": [
                    {
                        "indexed": false,
                        "internalType": "string",
                        "name": "newData",
                        "type": "string"
                    },
                    {
                        "indexed": false,
                        "internalType": "uint256",
                        "name": "timestamp",
                        "type": "uint256"
                    }
                ],
                "name": "DataUpdated",
                "type": "event"
            },
            {
                "anonymous": false,
                "inputs": [
                    {
                        "indexed": true,
                        "internalType": "address",
                        "name": "previousOwner",
                        "type": "address"
                    },
                    {
                        "indexed": true,
                        "internalType": "address",
                        "name": "newOwner",
                        "type": "address"
                    }
                ],
                "name": "OwnershipTransferred",
                "type": "event"
            },
            {
                "inputs": [
                    {
                        "internalType": "string",
                        "name": "_newData",
                        "type": "string"
                    }
                ],
                "name": "setData",
                "outputs": [],
                "stateMutability": "nonpayable",
                "type": "function"
            },
            {
                "inputs": [
                    {
                        "internalType": "string",
                        "name": "_data",
                        "type": "string"
                    }
                ],
                "name": "storeData",
                "outputs": [
                    {
                        "internalType": "uint256",
                        "name": "",
                        "type": "uint256"
                    }
                ],
                "stateMutability": "nonpayable",
                "type": "function"
            },
            {
                "inputs": [
                    {
                        "internalType": "address",
                        "name": "_newOwner",
                        "type": "address"
                    }
                ],
                "name": "transferOwnership",
                "outputs": [],
                "stateMutability": "nonpayable",
                "type": "function"
            },
            {
                "inputs": [],
                "name": "getContractInfo",
                "outputs": [
                    {
                        "internalType": "string",
                        "name": "currentData",
                        "type": "string"
                    },
                    {
                        "internalType": "address",
                        "name": "contractOwner",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "totalDataCount",
                        "type": "uint256"
                    }
                ],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [],
                "name": "getData",
                "outputs": [
                    {
                        "internalType": "string",
                        "name": "",
                        "type": "string"
                    }
                ],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [
                    {
                        "internalType": "uint256",
                        "name": "_id",
                        "type": "uint256"
                    }
                ],
                "name": "getDataById",
                "outputs": [
                    {
                        "internalType": "string",
                        "name": "",
                        "type": "string"
                    }
                ],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [],
                "name": "getDataCount",
                "outputs": [
                    {
                        "internalType": "uint256",
                        "name": "",
                        "type": "uint256"
                    }
                ],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [
                    {
                        "internalType": "uint256[]",
                        "name": "_ids",
                        "type": "uint256[]"
                    }
                ],
                "name": "getMultipleData",
                "outputs": [
                    {
                        "internalType": "string[]",
                        "name": "",
                        "type": "string[]"
                    }
                ],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [],
                "name": "getOwner",
                "outputs": [
                    {
                        "internalType": "address",
                        "name": "",
                        "type": "address"
                    }
                ],
                "stateMutability": "view",
                "type": "function"
            },
            {
                "inputs": [
                    {
                        "internalType": "address",
                        "name": "_address",
                        "type": "address"
                    }
                ],
                "name": "isOwner",
                "outputs": [
                    {
                        "internalType": "bool",
                        "name": "",
                        "type": "bool"
                    }
                ],
                "stateMutability": "view",
                "type": "function"
            }
        ],
        network: process.env.NETWORK || 'sepolia' // Update this to your deployment network
    },
    
    // Example contract configuration
    'myContract': {
        address: process.env.MY_CONTRACT_ADDRESS || '0x1234567890123456789012345678901234567890',
        abi: JSON.parse(process.env.MY_CONTRACT_ABI || '[]'),
        network: process.env.NETWORK || 'mainnet'
    },
    
    // Add more contracts as needed
    'tokenContract': {
        address: process.env.TOKEN_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000',
        abi: JSON.parse(process.env.TOKEN_CONTRACT_ABI || '[]'),
        network: process.env.NETWORK || 'mainnet'
    },
    
    'nftContract': {
        address: process.env.NFT_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000',
        abi: JSON.parse(process.env.NFT_CONTRACT_ABI || '[]'),
        network: process.env.NETWORK || 'mainnet'
    }
};

// Network configurations
const NETWORK_CONFIGS = {
    mainnet: {
        rpcUrl: process.env.MAINNET_RPC_URL || 'https://mainnet.infura.io/v3/YOUR_PROJECT_ID',
        chainId: 1,
        name: 'Ethereum Mainnet'
    },
    goerli: {
        rpcUrl: process.env.GOERLI_RPC_URL || 'https://goerli.infura.io/v3/YOUR_PROJECT_ID',
        chainId: 5,
        name: 'Goerli Testnet'
    },
    sepolia: {
        rpcUrl: process.env.SEPOLIA_RPC_URL || 'https://sepolia.infura.io/v3/YOUR_PROJECT_ID',
        chainId: 11155111,
        name: 'Sepolia Testnet'
    },
    polygon: {
        rpcUrl: process.env.POLYGON_RPC_URL || 'https://polygon-rpc.com',
        chainId: 137,
        name: 'Polygon Mainnet'
    },
    mumbai: {
        rpcUrl: process.env.MUMBAI_RPC_URL || 'https://rpc-mumbai.maticvigil.com',
        chainId: 80001,
        name: 'Mumbai Testnet'
    }
};

module.exports = {
    CONTRACT_CONFIGS,
    NETWORK_CONFIGS
};
