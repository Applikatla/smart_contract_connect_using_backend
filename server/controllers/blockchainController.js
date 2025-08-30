const blockchainService = require('../services/blockchainService');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const ErrorHandler = require('../utils/errorHandler');
const { CONTRACT_CONFIGS } = require('../config/contractConfig');

/**
 * Read data from smart contract
 * POST /blockchain/read
 */
exports.readFromContract = asyncErrorHandler(async (req, res, next) => {
    const { contractName, functionName, functionArgs = [] } = req.body;

    if (!contractName || !functionName) {
        return next(new ErrorHandler('Contract name and function name are required', 400));
    }

    const contractConfig = CONTRACT_CONFIGS[contractName];
    if (!contractConfig) {
        return next(new ErrorHandler(`Contract configuration not found for: ${contractName}`, 404));
    }

    try {
        const result = await blockchainService.readFromContract(
            contractConfig.address,
            contractConfig.abi,
            functionName,
            functionArgs
        );

        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

/**
 * Write to smart contract (state-changing functions)
 * POST /blockchain/write
 */
exports.writeToContract = asyncErrorHandler(async (req, res, next) => {
    const { contractName, functionName, functionArgs = [], options = {} } = req.body;

    if (!contractName || !functionName) {
        return next(new ErrorHandler('Contract name and function name are required', 400));
    }

    const contractConfig = CONTRACT_CONFIGS[contractName];
    if (!contractConfig) {
        return next(new ErrorHandler(`Contract configuration not found for: ${contractName}`, 404));
    }

    try {
        const result = await blockchainService.writeToContract(
            contractConfig.address,
            contractConfig.abi,
            functionName,
            functionArgs,
            options
        );

        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

/**
 * Get contract events
 * GET /blockchain/events/:contractName/:eventName
 */
exports.getContractEvents = asyncErrorHandler(async (req, res, next) => {
    const { contractName, eventName } = req.params;
    const { filter = {}, fromBlock = 0, toBlock = 'latest' } = req.query;

    if (!contractName || !eventName) {
        return next(new ErrorHandler('Contract name and event name are required', 400));
    }

    const contractConfig = CONTRACT_CONFIGS[contractName];
    if (!contractConfig) {
        return next(new ErrorHandler(`Contract configuration not found for: ${contractName}`, 404));
    }

    try {
        const result = await blockchainService.getContractEvents(
            contractConfig.address,
            contractConfig.abi,
            eventName,
            filter,
            parseInt(fromBlock),
            toBlock
        );

        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

/**
 * Get account balance
 * GET /blockchain/balance/:address
 */
exports.getBalance = asyncErrorHandler(async (req, res, next) => {
    const { address } = req.params;

    if (!address) {
        return next(new ErrorHandler('Address is required', 400));
    }

    try {
        const balance = await blockchainService.getBalance(address);

        res.status(200).json({
            success: true,
            data: {
                address,
                balance: balance.toString(),
                balanceInEth: balance
            }
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

/**
 * Get transaction details
 * GET /blockchain/transaction/:txHash
 */
exports.getTransaction = asyncErrorHandler(async (req, res, next) => {
    const { txHash } = req.params;

    if (!txHash) {
        return next(new ErrorHandler('Transaction hash is required', 400));
    }

    try {
        const result = await blockchainService.getTransaction(txHash);

        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

/**
 * Get current block number
 * GET /blockchain/block-number
 */
exports.getCurrentBlockNumber = asyncErrorHandler(async (req, res, next) => {
    try {
        const blockNumber = await blockchainService.getCurrentBlockNumber();

        res.status(200).json({
            success: true,
            data: {
                blockNumber: blockNumber.toString()
            }
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

/**
 * Custom contract interaction with provided ABI and address
 * POST /blockchain/custom
 */
exports.customContractInteraction = asyncErrorHandler(async (req, res, next) => {
    const { contractAddress, contractABI, functionName, functionArgs = [], operation = 'read' } = req.body;

    if (!contractAddress || !contractABI || !functionName) {
        return next(new ErrorHandler('Contract address, ABI, and function name are required', 400));
    }

    try {
        let result;
        
        if (operation === 'read') {
            result = await blockchainService.readFromContract(
                contractAddress,
                contractABI,
                functionName,
                functionArgs
            );
        } else if (operation === 'write') {
            result = await blockchainService.writeToContract(
                contractAddress,
                contractABI,
                functionName,
                functionArgs
            );
        } else {
            return next(new ErrorHandler('Operation must be either "read" or "write"', 400));
        }

        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

/**
 * Get contract information
 * GET /blockchain/contract-info/:contractName
 */
exports.getContractInfo = asyncErrorHandler(async (req, res, next) => {
    const { contractName } = req.params;

    const contractConfig = CONTRACT_CONFIGS[contractName];
    if (!contractConfig) {
        return next(new ErrorHandler(`Contract configuration not found for: ${contractName}`, 404));
    }

    res.status(200).json({
        success: true,
        data: {
            contractName,
            address: contractConfig.address,
            abi: contractConfig.abi
        }
    });
});
