const express = require("express");
const {
    readFromContract,
    writeToContract,
    getContractEvents,
    getBalance,
    getTransaction,
    getCurrentBlockNumber,
    customContractInteraction,
    getContractInfo
} = require("../controllers/blockchainController");
const {
    isAuthenticatedUser,
    authorizeRoles,
} = require("../middlewares/user_actions/auth");

const router = express.Router();

// Public endpoints (no authentication required)
router.route("/block-number").get(getCurrentBlockNumber);
router.route("/balance/:address").get(getBalance);
router.route("/transaction/:txHash").get(getTransaction);
router.route("/contract-info/:contractName").get(getContractInfo);

// Protected endpoints (authentication required)
router.route("/read").post(isAuthenticatedUser, readFromContract);
router.route("/write").post(isAuthenticatedUser, writeToContract);
router.route("/custom").post(isAuthenticatedUser, customContractInteraction);
router.route("/events/:contractName/:eventName").get(isAuthenticatedUser, getContractEvents);

// Admin-only endpoints (admin role required)
router.route("/admin/read").post(isAuthenticatedUser, authorizeRoles("admin"), readFromContract);
router.route("/admin/write").post(isAuthenticatedUser, authorizeRoles("admin"), writeToContract);
router.route("/admin/custom").post(isAuthenticatedUser, authorizeRoles("admin"), customContractInteraction);

module.exports = router;
