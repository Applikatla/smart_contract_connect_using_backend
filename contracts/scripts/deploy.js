const { ethers } = require("hardhat");

async function main() {
    console.log("🚀 Deploying DataStorage contract...");

    // Get the contract factory
    const DataStorage = await ethers.getContractFactory("DataStorage");
    
    // Initial data for the contract
    const initialData = "Hello from DataStorage Contract!";
    
    console.log("📝 Deploying with initial data:", initialData);
    
    // Deploy the contract
    const dataStorage = await DataStorage.deploy(initialData);
    
    // Wait for deployment to finish
    await dataStorage.waitForDeployment();
    
    // Get the deployed contract address
    const contractAddress = await dataStorage.getAddress();
    
    console.log("✅ DataStorage deployed to:", contractAddress);
    console.log("📋 Contract details:");
    console.log("   - Address:", contractAddress);
    console.log("   - Initial Data:", initialData);
    console.log("   - Owner:", await dataStorage.getOwner());
    
    // Verify the deployment by calling a function
    const currentData = await dataStorage.getData();
    console.log("   - Current Data:", currentData);
    
    console.log("\n🔧 Next Steps:");
    console.log("1. Copy the contract address above");
    console.log("2. Update your backend configuration with this address");
    console.log("3. Test the contract functions using the backend API");
    
    return {
        contractAddress,
        initialData,
        owner: await dataStorage.getOwner()
    };
}

// Handle errors
main()
    .then((result) => {
        console.log("\n🎉 Deployment successful!");
        console.log("Contract Address:", result.contractAddress);
        process.exit(0);
    })
    .catch((error) => {
        console.error("❌ Deployment failed:", error);
        process.exit(1);
    });
