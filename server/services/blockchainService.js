const { ethers } = require('ethers');

class BlockchainService {
    constructor() {
        // Initialize provider - you can use different networks
        this.provider = new ethers.JsonRpcProvider(process.env.ETHEREUM_RPC_URL || 'https://mainnet.infura.io/v3/YOUR_PROJECT_ID');
        
        // Initialize wallet if you need to send transactions
        if (process.env.PRIVATE_KEY) {
            this.wallet = new ethers.Wallet(process.env.PRIVATE_KEY, this.provider);
        }
    }

    /**
     * Create contract instance
     * @param {string} contractAddress - The deployed contract address
     * @param {Array} contractABI - The contract ABI
     * @returns {ethers.Contract} Contract instance
     */
    createContractInstance(contractAddress, contractABI) {
        try {
            if (this.wallet) {
                return new ethers.Contract(contractAddress, contractABI, this.wallet);
            } else {
                return new ethers.Contract(contractAddress, contractABI, this.provider);
            }
        } catch (error) {
            throw new Error(`Failed to create contract instance: ${error.message}`);
        }
    }

    /**
     * Read data from smart contract (view/pure functions)
     * @param {string} contractAddress - Contract address
     * @param {Array} contractABI - Contract ABI
     * @param {string} functionName - Function name to call
     * @param {Array} functionArgs - Function arguments
     * @returns {Promise<any>} Function result
     */
    async readFromContract(contractAddress, contractABI, functionName, functionArgs = []) {
        try {
            const contract = this.createContractInstance(contractAddress, contractABI);
            
            // Call the function
            const result = await contract[functionName](...functionArgs);
            
            return {
                success: true,
                data: result,
                functionName,
                contractAddress
            };
        } catch (error) {
            throw new Error(`Failed to read from contract: ${error.message}`);
        }
    }

    /**
     * Write to smart contract (state-changing functions)
     * @param {string} contractAddress - Contract address
     * @param {Array} contractABI - Contract ABI
     * @param {string} functionName - Function name to call
     * @param {Array} functionArgs - Function arguments
     * @param {Object} options - Transaction options (gas, gasPrice, etc.)
     * @returns {Promise<Object>} Transaction result
     */
    async writeToContract(contractAddress, contractABI, functionName, functionArgs = [], options = {}) {
        try {
            if (!this.wallet) {
                throw new Error('Wallet not initialized. Private key required for write operations.');
            }

            const contract = this.createContractInstance(contractAddress, contractABI);
            
            // Estimate gas
            const gasEstimate = await contract[functionName].estimateGas(...functionArgs, options);
            
            // Execute transaction
            const tx = await contract[functionName](...functionArgs, {
                ...options,
                gasLimit: gasEstimate
            });
            
            // Wait for transaction to be mined
            const receipt = await tx.wait();
            
            return {
                success: true,
                transactionHash: tx.hash,
                receipt,
                functionName,
                contractAddress
            };
        } catch (error) {
            throw new Error(`Failed to write to contract: ${error.message}`);
        }
    }

    /**
     * Get contract events
     * @param {string} contractAddress - Contract address
     * @param {Array} contractABI - Contract ABI
     * @param {string} eventName - Event name
     * @param {Object} filter - Event filter
     * @param {number} fromBlock - Starting block number
     * @param {number} toBlock - Ending block number
     * @returns {Promise<Array>} Event logs
     */
    async getContractEvents(contractAddress, contractABI, eventName, filter = {}, fromBlock = 0, toBlock = 'latest') {
        try {
            const contract = this.createContractInstance(contractAddress, contractABI);
            
            const events = await contract.queryFilter(
                contract.filters[eventName](...Object.values(filter)),
                fromBlock,
                toBlock
            );
            
            return {
                success: true,
                events: events.map(event => ({
                    transactionHash: event.transactionHash,
                    blockNumber: event.blockNumber,
                    args: event.args,
                    eventName
                })),
                contractAddress
            };
        } catch (error) {
            throw new Error(`Failed to get contract events: ${error.message}`);
        }
    }

    /**
     * Get account balance
     * @param {string} address - Ethereum address
     * @returns {Promise<string>} Balance in ETH
     */
    async getBalance(address) {
        try {
            const balance = await this.provider.getBalance(address);
            return ethers.formatEther(balance);
        } catch (error) {
            throw new Error(`Failed to get balance: ${error.message}`);
        }
    }

    /**
     * Get transaction details
     * @param {string} transactionHash - Transaction hash
     * @returns {Promise<Object>} Transaction details
     */
    async getTransaction(transactionHash) {
        try {
            const tx = await this.provider.getTransaction(transactionHash);
            const receipt = await this.provider.getTransactionReceipt(transactionHash);
            
            return {
                success: true,
                transaction: tx,
                receipt
            };
        } catch (error) {
            throw new Error(`Failed to get transaction: ${error.message}`);
        }
    }

    /**
     * Get current block number
     * @returns {Promise<number>} Current block number
     */
    async getCurrentBlockNumber() {
        try {
            return await this.provider.getBlockNumber();
        } catch (error) {
            throw new Error(`Failed to get block number: ${error.message}`);
        }
    }
}

module.exports = new BlockchainService();
