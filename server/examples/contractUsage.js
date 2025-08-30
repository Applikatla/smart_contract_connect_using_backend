// Example usage of blockchain API with your contract
// Replace the contract details with your actual contract information

const axios = require('axios');

// Configuration
const BASE_URL = 'http://localhost:4000/blockchain';
const JWT_TOKEN = 'your_jwt_token_here'; // Get this by logging in

// Your deployed contract details
const YOUR_CONTRACT_ADDRESS = '0xb56c60ce9d0fa4d68910debf4446de9b0780413d';
const YOUR_CONTRACT_ABI = [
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
];

// Example 1: Read data from your contract using custom endpoint
async function readFromYourContract() {
    try {
        const response = await axios.post(`${BASE_URL}/custom`, {
            contractAddress: YOUR_CONTRACT_ADDRESS,
            contractABI: YOUR_CONTRACT_ABI,
            functionName: 'getData',
            functionArgs: [],
            operation: 'read'
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('Contract read result:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error reading from contract:', error.response?.data || error.message);
    }
}

// Example 2: Write data to your contract
async function writeToYourContract(newData) {
    try {
        const response = await axios.post(`${BASE_URL}/custom`, {
            contractAddress: YOUR_CONTRACT_ADDRESS,
            contractABI: YOUR_CONTRACT_ABI,
            functionName: 'setData',
            functionArgs: [newData],
            operation: 'write'
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('Contract write result:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error writing to contract:', error.response?.data || error.message);
    }
}

// Example 3: Get account balance
async function getAccountBalance(address) {
    try {
        const response = await axios.get(`${BASE_URL}/balance/${address}`);
        console.log('Account balance:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error getting balance:', error.response?.data || error.message);
    }
}

// Example 4: Get current block number
async function getCurrentBlock() {
    try {
        const response = await axios.get(`${BASE_URL}/block-number`);
        console.log('Current block:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error getting block number:', error.response?.data || error.message);
    }
}

// Example 5: Get transaction details
async function getTransactionDetails(txHash) {
    try {
        const response = await axios.get(`${BASE_URL}/transaction/${txHash}`);
        console.log('Transaction details:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error getting transaction:', error.response?.data || error.message);
    }
}

// Example 6: Using configured contract (if you add it to contractConfig.js)
async function readFromConfiguredContract() {
    try {
        const response = await axios.post(`${BASE_URL}/read`, {
            contractName: 'myContract', // This should match the name in contractConfig.js
            functionName: 'getData',
            functionArgs: []
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('Configured contract read result:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error reading from configured contract:', error.response?.data || error.message);
    }
}

// Example 7: Get contract events
async function getContractEvents(eventName, fromBlock = 0, toBlock = 'latest') {
    try {
        const response = await axios.get(`${BASE_URL}/events/myContract/${eventName}?fromBlock=${fromBlock}&toBlock=${toBlock}`, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('Contract events:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error getting events:', error.response?.data || error.message);
    }
}

// Run examples
async function runExamples() {
    console.log('=== Blockchain API Examples ===\n');

    // Get current block
    await getCurrentBlock();

    // Get balance of an address
    await getAccountBalance('0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6');

    // Read from your contract
    await readFromYourContract();

    // Write to your contract (uncomment when ready to test)
    // await writeToYourContract('Hello from backend!');

    // Read from configured contract
    await readFromConfiguredContract();

    // Get contract events (uncomment when ready to test)
    // await getContractEvents('DataUpdated', 18456000, 'latest');
}

// Export functions for use in other files
module.exports = {
    readFromYourContract,
    writeToYourContract,
    getAccountBalance,
    getCurrentBlock,
    getTransactionDetails,
    readFromConfiguredContract,
    getContractEvents,
    runExamples
};

// Run examples if this file is executed directly
if (require.main === module) {
    runExamples();
}
