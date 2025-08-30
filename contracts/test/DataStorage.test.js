const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DataStorage", function () {
    let DataStorage;
    let dataStorage;
    let owner;
    let addr1;
    let addr2;
    let addrs;

    beforeEach(async function () {
        // Get the ContractFactory and Signers here.
        DataStorage = await ethers.getContractFactory("DataStorage");
        [owner, addr1, addr2, ...addrs] = await ethers.getSigners();

        // Deploy a new DataStorage contract before each test
        dataStorage = await DataStorage.deploy("Initial Test Data");
        await dataStorage.waitForDeployment();
    });

    describe("Deployment", function () {
        it("Should set the right owner", async function () {
            expect(await dataStorage.getOwner()).to.equal(owner.address);
        });

        it("Should set the initial data", async function () {
            expect(await dataStorage.getData()).to.equal("Initial Test Data");
        });

        it("Should start with zero data count", async function () {
            expect(await dataStorage.getDataCount()).to.equal(0);
        });
    });

    describe("Data Operations", function () {
        it("Should allow owner to set data", async function () {
            await dataStorage.setData("New Test Data");
            expect(await dataStorage.getData()).to.equal("New Test Data");
        });

        it("Should not allow non-owner to set data", async function () {
            await expect(
                dataStorage.connect(addr1).setData("Unauthorized Data")
            ).to.be.revertedWith("Only owner can call this function");
        });

        it("Should store data and return correct ID", async function () {
            const tx = await dataStorage.storeData("Test Data 1");
            const receipt = await tx.wait();
            
            expect(await dataStorage.getDataCount()).to.equal(1);
            expect(await dataStorage.getDataById(1)).to.equal("Test Data 1");
        });

        it("Should retrieve data by ID correctly", async function () {
            await dataStorage.storeData("Test Data 1");
            await dataStorage.storeData("Test Data 2");
            
            expect(await dataStorage.getDataById(1)).to.equal("Test Data 1");
            expect(await dataStorage.getDataById(2)).to.equal("Test Data 2");
        });

        it("Should revert when accessing invalid ID", async function () {
            await expect(dataStorage.getDataById(1)).to.be.revertedWith("Invalid data ID");
        });
    });

    describe("Ownership", function () {
        it("Should allow owner to transfer ownership", async function () {
            await dataStorage.transferOwnership(addr1.address);
            expect(await dataStorage.getOwner()).to.equal(addr1.address);
        });

        it("Should not allow non-owner to transfer ownership", async function () {
            await expect(
                dataStorage.connect(addr1).transferOwnership(addr2.address)
            ).to.be.revertedWith("Only owner can call this function");
        });

        it("Should not allow transfer to zero address", async function () {
            await expect(
                dataStorage.transferOwnership(ethers.ZeroAddress)
            ).to.be.revertedWith("New owner cannot be zero address");
        });

        it("Should correctly identify owner", async function () {
            expect(await dataStorage.isOwner(owner.address)).to.be.true;
            expect(await dataStorage.isOwner(addr1.address)).to.be.false;
        });
    });

    describe("Contract Information", function () {
        it("Should return correct contract info", async function () {
            await dataStorage.storeData("Test Data");
            
            const info = await dataStorage.getContractInfo();
            expect(info.currentData).to.equal("Initial Test Data");
            expect(info.contractOwner).to.equal(owner.address);
            expect(info.totalDataCount).to.equal(1);
        });
    });

    describe("Multiple Data Operations", function () {
        it("Should retrieve multiple data entries", async function () {
            await dataStorage.storeData("Data 1");
            await dataStorage.storeData("Data 2");
            await dataStorage.storeData("Data 3");
            
            const ids = [1, 2, 3];
            const results = await dataStorage.getMultipleData(ids);
            
            expect(results[0]).to.equal("Data 1");
            expect(results[1]).to.equal("Data 2");
            expect(results[2]).to.equal("Data 3");
        });

        it("Should handle invalid IDs in multiple data retrieval", async function () {
            await dataStorage.storeData("Data 1");
            
            const ids = [1, 999, 2]; // 999 is invalid
            const results = await dataStorage.getMultipleData(ids);
            
            expect(results[0]).to.equal("Data 1");
            expect(results[1]).to.equal(""); // Invalid ID returns empty string
            expect(results[2]).to.equal(""); // 2 doesn't exist yet
        });
    });

    describe("Events", function () {
        it("Should emit DataUpdated event when setting data", async function () {
            await expect(dataStorage.setData("New Data"))
                .to.emit(dataStorage, "DataUpdated")
                .withArgs("New Data", await ethers.provider.getBlock("latest").then(b => b.timestamp));
        });

        it("Should emit DataStored event when storing data", async function () {
            await expect(dataStorage.storeData("Stored Data"))
                .to.emit(dataStorage, "DataStored")
                .withArgs(1, "Stored Data", await ethers.provider.getBlock("latest").then(b => b.timestamp));
        });

        it("Should emit OwnershipTransferred event", async function () {
            await expect(dataStorage.transferOwnership(addr1.address))
                .to.emit(dataStorage, "OwnershipTransferred")
                .withArgs(owner.address, addr1.address);
        });
    });
});
