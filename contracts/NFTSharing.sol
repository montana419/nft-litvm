// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title NFTSharing
 * @notice A contract for temporarily sharing NFT access on LitVM testnet
 * @dev Implements secure NFT sharing with time-based access control
 */
contract NFTSharing {
    
    // Struct to store sharing details
    struct Share {
        address nftContract;
        uint256 tokenId;
        address owner;
        address borrower;
        uint256 startTime;
        uint256 endTime;
        bool active;
    }
    
    // Mapping from share ID to Share struct
    mapping(uint256 => Share) public shares;
    
    // Mapping from user address to their share IDs
    mapping(address => uint256[]) public userShares;
    
    // Mapping from user address to shares they're borrowing
    mapping(address => uint256[]) public borrowedShares;
    
    // Counter for share IDs
    uint256 private shareCounter;
    
    // Events
    event NFTShared(
        uint256 indexed shareId,
        address indexed owner,
        address indexed borrower,
        address nftContract,
        uint256 tokenId,
        uint256 startTime,
        uint256 endTime
    );
    
    event ShareRevoked(
        uint256 indexed shareId,
        address indexed owner,
        address indexed borrower
    );
    
    event ShareExpired(
        uint256 indexed shareId
    );
    
    // Modifiers
    modifier onlyShareOwner(uint256 shareId) {
        require(shares[shareId].owner == msg.sender, "Not share owner");
        _;
    }
    
    modifier shareExists(uint256 shareId) {
        require(shareId < shareCounter, "Share does not exist");
        _;
    }
    
    modifier shareActive(uint256 shareId) {
        require(shares[shareId].active, "Share is not active");
        _;
    }
    
    /**
     * @notice Share an NFT with another address for a specific duration
     * @param nftContract The address of the NFT contract
     * @param tokenId The token ID to share
     * @param borrower The address to share with
     * @param duration The duration in seconds
     */
    function shareNFT(
        address nftContract,
        uint256 tokenId,
        address borrower,
        uint256 duration
    ) external returns (uint256) {
        require(nftContract != address(0), "Invalid NFT contract");
        require(borrower != address(0), "Invalid borrower address");
        require(borrower != msg.sender, "Cannot share with yourself");
        require(duration > 0, "Duration must be greater than 0");
        require(duration <= 365 days, "Duration too long");
        
        uint256 shareId = shareCounter++;
        uint256 startTime = block.timestamp;
        uint256 endTime = startTime + duration;
        
        shares[shareId] = Share({
            nftContract: nftContract,
            tokenId: tokenId,
            owner: msg.sender,
            borrower: borrower,
            startTime: startTime,
            endTime: endTime,
            active: true
        });
        
        userShares[msg.sender].push(shareId);
        borrowedShares[borrower].push(shareId);
        
        emit NFTShared(
            shareId,
            msg.sender,
            borrower,
            nftContract,
            tokenId,
            startTime,
            endTime
        );
        
        return shareId;
    }
    
    /**
     * @notice Revoke a share before it expires
     * @param shareId The ID of the share to revoke
     */
    function revokeShare(uint256 shareId) 
        external 
        shareExists(shareId)
        onlyShareOwner(shareId)
        shareActive(shareId)
    {
        Share storage share = shares[shareId];
        share.active = false;
        
        emit ShareRevoked(shareId, share.owner, share.borrower);
    }
    
    /**
     * @notice Check if a share is currently valid
     * @param shareId The ID of the share to check
     * @return bool True if share is valid and active
     */
    function isShareValid(uint256 shareId) 
        external 
        view 
        shareExists(shareId)
        returns (bool) 
    {
        Share memory share = shares[shareId];
        
        if (!share.active) {
            return false;
        }
        
        if (block.timestamp > share.endTime) {
            return false;
        }
        
        return true;
    }
    
    /**
     * @notice Get all shares created by a user
     * @param user The address of the user
     * @return uint256[] Array of share IDs
     */
    function getUserShares(address user) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return userShares[user];
    }
    
    /**
     * @notice Get all shares borrowed by a user
     * @param user The address of the user
     * @return uint256[] Array of share IDs
     */
    function getBorrowedShares(address user) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return borrowedShares[user];
    }
    
    /**
     * @notice Get detailed information about a share
     * @param shareId The ID of the share
     * @return Share struct with all share details
     */
    function getShareDetails(uint256 shareId) 
        external 
        view 
        shareExists(shareId)
        returns (Share memory) 
    {
        return shares[shareId];
    }
    
    /**
     * @notice Get the total number of shares created
     * @return uint256 Total share count
     */
    function getTotalShares() external view returns (uint256) {
        return shareCounter;
    }
    
    /**
     * @notice Check if a user has access to a specific NFT
     * @param user The address to check
     * @param nftContract The NFT contract address
     * @param tokenId The token ID
     * @return bool True if user has valid access
     */
    function hasAccess(
        address user,
        address nftContract,
        uint256 tokenId
    ) external view returns (bool) {
        uint256[] memory borrowed = borrowedShares[user];
        
        for (uint256 i = 0; i < borrowed.length; i++) {
            Share memory share = shares[borrowed[i]];
            
            if (
                share.nftContract == nftContract &&
                share.tokenId == tokenId &&
                share.active &&
                block.timestamp <= share.endTime
            ) {
                return true;
            }
        }
        
        return false;
    }
}
