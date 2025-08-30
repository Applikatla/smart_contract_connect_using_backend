// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title DataStorage
 * @dev A simple smart contract for storing and retrieving data
 * This contract demonstrates basic read/write operations and events
 */
contract DataStorage {
    // State variables
    string private data;
    uint256 private dataCount;
    address private owner;
    
    // Mapping to store data by ID
    mapping(uint256 => string) private dataById;
    
    // Events
    event DataUpdated(string newData, uint256 timestamp);
    event DataStored(uint256 id, string data, uint256 timestamp);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
    
    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    // Constructor
    constructor(string memory _initialData) {
        data = _initialData;
        owner = msg.sender;
        dataCount = 0;
        emit DataUpdated(_initialData, block.timestamp);
    }
    
    /**
     * @dev Get the current stored data
     * @return The current data string
     */
    function getData() public view returns (string memory) {
        return data;
    }
    
    /**
     * @dev Set new data (only owner)
     * @param _newData The new data to store
     */
    function setData(string memory _newData) public onlyOwner {
        data = _newData;
        emit DataUpdated(_newData, block.timestamp);
    }
    
    /**
     * @dev Store data with an ID
     * @param _data The data to store
     * @return The ID of the stored data
     */
    function storeData(string memory _data) public returns (uint256) {
        dataCount++;
        dataById[dataCount] = _data;
        emit DataStored(dataCount, _data, block.timestamp);
        return dataCount;
    }
    
    /**
     * @dev Get data by ID
     * @param _id The ID of the data to retrieve
     * @return The stored data
     */
    function getDataById(uint256 _id) public view returns (string memory) {
        require(_id > 0 && _id <= dataCount, "Invalid data ID");
        return dataById[_id];
    }
    
    /**
     * @dev Get the total count of stored data
     * @return The total count
     */
    function getDataCount() public view returns (uint256) {
        return dataCount;
    }
    
    /**
     * @dev Get the contract owner
     * @return The owner address
     */
    function getOwner() public view returns (address) {
        return owner;
    }
    
    /**
     * @dev Transfer ownership to a new address
     * @param _newOwner The new owner address
     */
    function transferOwnership(address _newOwner) public onlyOwner {
        require(_newOwner != address(0), "New owner cannot be zero address");
        address oldOwner = owner;
        owner = _newOwner;
        emit OwnershipTransferred(oldOwner, _newOwner);
    }
    
    /**
     * @dev Get contract information
     * @return The current data, owner, and data count
     */
    function getContractInfo() public view returns (
        string memory currentData,
        address contractOwner,
        uint256 totalDataCount
    ) {
        return (data, owner, dataCount);
    }
    
    /**
     * @dev Check if an address is the owner
     * @param _address The address to check
     * @return True if the address is the owner
     */
    function isOwner(address _address) public view returns (bool) {
        return _address == owner;
    }
    
    /**
     * @dev Get multiple data entries by IDs
     * @param _ids Array of IDs to retrieve
     * @return Array of data strings
     */
    function getMultipleData(uint256[] memory _ids) public view returns (string[] memory) {
        string[] memory results = new string[](_ids.length);
        for (uint256 i = 0; i < _ids.length; i++) {
            if (_ids[i] > 0 && _ids[i] <= dataCount) {
                results[i] = dataById[_ids[i]];
            } else {
                results[i] = "";
            }
        }
        return results;
    }
}
