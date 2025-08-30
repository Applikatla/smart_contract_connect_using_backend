const axios = require('axios');

// Configuration
const BASE_URL = 'http://localhost:4000/blockchain';
const JWT_TOKEN = 'your_jwt_token_here'; // Replace with your actual JWT token

// Your deployed contract details
const CONTRACT_ADDRESS = '0xb56c60ce9d0fa4d68910debf4446de9b0780413d';
const CONTRACT_ABI = [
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

// Test functions
async function testGetData() {
    console.log('\n🔍 Testing getData()...');
    try {
        const response = await axios.post(`${BASE_URL}/custom`, {
            contractAddress: CONTRACT_ADDRESS,
            contractABI: CONTRACT_ABI,
            functionName: 'getData',
            functionArgs: [],
            operation: 'read'
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('✅ getData result:', response.data.data.data);
        return response.data.data.data;
    } catch (error) {
        console.error('❌ getData error:', error.response?.data || error.message);
    }
}

async function testGetContractInfo() {
    console.log('\n📋 Testing getContractInfo()...');
    try {
        const response = await axios.post(`${BASE_URL}/custom`, {
            contractAddress: CONTRACT_ADDRESS,
            contractABI: CONTRACT_ABI,
            functionName: 'getContractInfo',
            functionArgs: [],
            operation: 'read'
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('✅ Contract Info:', response.data.data.data);
        return response.data.data.data;
    } catch (error) {
        console.error('❌ getContractInfo error:', error.response?.data || error.message);
    }
}

async function testGetOwner() {
    console.log('\n👤 Testing getOwner()...');
    try {
        const response = await axios.post(`${BASE_URL}/custom`, {
            contractAddress: CONTRACT_ADDRESS,
            contractABI: CONTRACT_ABI,
            functionName: 'getOwner',
            functionArgs: [],
            operation: 'read'
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('✅ Owner:', response.data.data.data);
        return response.data.data.data;
    } catch (error) {
        console.error('❌ getOwner error:', error.response?.data || error.message);
    }
}

async function testGetDataCount() {
    console.log('\n📊 Testing getDataCount()...');
    try {
        const response = await axios.post(`${BASE_URL}/custom`, {
            contractAddress: CONTRACT_ADDRESS,
            contractABI: CONTRACT_ABI,
            functionName: 'getDataCount',
            functionArgs: [],
            operation: 'read'
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('✅ Data Count:', response.data.data.data.toString());
        return response.data.data.data;
    } catch (error) {
        console.error('❌ getDataCount error:', error.response?.data || error.message);
    }
}

async function testStoreData(data) {
    console.log(`\n💾 Testing storeData("${data}")...`);
    try {
        const response = await axios.post(`${BASE_URL}/custom`, {
            contractAddress: CONTRACT_ADDRESS,
            contractABI: CONTRACT_ABI,
            functionName: 'storeData',
            functionArgs: [data],
            operation: 'write'
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('✅ Store Data Transaction:', response.data.data);
        return response.data.data;
    } catch (error) {
        console.error('❌ storeData error:', error.response?.data || error.message);
    }
}

async function testGetDataById(id) {
    console.log(`\n🔍 Testing getDataById(${id})...`);
    try {
        const response = await axios.post(`${BASE_URL}/custom`, {
            contractAddress: CONTRACT_ADDRESS,
            contractABI: CONTRACT_ABI,
            functionName: 'getDataById',
            functionArgs: [id],
            operation: 'read'
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('✅ Data by ID:', response.data.data.data);
        return response.data.data.data;
    } catch (error) {
        console.error('❌ getDataById error:', error.response?.data || error.message);
    }
}

async function testIsOwner(address) {
    console.log(`\n🔐 Testing isOwner(${address})...`);
    try {
        const response = await axios.post(`${BASE_URL}/custom`, {
            contractAddress: CONTRACT_ADDRESS,
            contractABI: CONTRACT_ABI,
            functionName: 'isOwner',
            functionArgs: [address],
            operation: 'read'
        }, {
            headers: { Authorization: `Bearer ${JWT_TOKEN}` }
        });

        console.log('✅ Is Owner:', response.data.data.data);
        return response.data.data.data;
    } catch (error) {
        console.error('❌ isOwner error:', error.response?.data || error.message);
    }
}

async function testGetBalance(address) {
    console.log(`\n💰 Testing getBalance(${address})...`);
    try {
        const response = await axios.get(`${BASE_URL}/balance/${address}`);
        console.log('✅ Balance:', response.data.data);
        return response.data.data;
    } catch (error) {
        console.error('❌ getBalance error:', error.response?.data || error.message);
    }
}

async function testGetCurrentBlock() {
    console.log('\n📦 Testing getCurrentBlock()...');
    try {
        const response = await axios.get(`${BASE_URL}/block-number`);
        console.log('✅ Current Block:', response.data.data);
        return response.data.data;
    } catch (error) {
        console.error('❌ getCurrentBlock error:', error.response?.data || error.message);
    }
}

// Main test function
async function runAllTests() {
    console.log('🚀 Starting Contract Tests...');
    console.log('Contract Address:', CONTRACT_ADDRESS);
    console.log('=====================================');

    // Test read functions
    await testGetCurrentBlock();
    await testGetData();
    await testGetContractInfo();
    await testGetOwner();
    await testGetDataCount();
    
    // Test owner check
    const ownerAddress = '0x642d2b8a1de2307a1cab2a7b13d57f018d7c02ae';
    await testIsOwner(ownerAddress);
    await testGetBalance(ownerAddress);

    // Test write functions (uncomment when ready)
    // console.log('\n⚠️  Testing write functions (requires private key)...');
    // await testStoreData('Hello from Backend API!');
    
    // After storing data, test reading it
    // const dataCount = await testGetDataCount();
    // if (dataCount > 0) {
    //     await testGetDataById(1);
    // }

    console.log('\n✅ All tests completed!');
}

// Run tests if this file is executed directly
if (require.main === module) {
    runAllTests().catch(console.error);
}

module.exports = {
    testGetData,
    testGetContractInfo,
    testGetOwner,
    testGetDataCount,
    testStoreData,
    testGetDataById,
    testIsOwner,
    testGetBalance,
    testGetCurrentBlock,
    runAllTests
};
