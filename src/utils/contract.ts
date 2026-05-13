import { ethers } from 'ethers';

// LitVM Testnet Configuration
export const LITVM_TESTNET = {
  chainId: '0x1F91', // 8081 in hex
  chainName: 'LitVM Testnet',
  nativeCurrency: {
    name: 'LIT',
    symbol: 'LIT',
    decimals: 18
  },
  rpcUrls: ['https://testnet.litprotocol.com'],
  blockExplorerUrls: ['https://testnet-explorer.litprotocol.com']
};

// Mock NFT Sharing Contract Address (deploy your own)
export const NFT_SHARING_CONTRACT = '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb';

export const NFT_SHARING_ABI = [
  "function shareNFT(address nftContract, uint256 tokenId, address borrower, uint256 duration) external returns (uint256)",
  "function revokeShare(uint256 shareId) external",
  "function isShareValid(uint256 shareId) external view returns (bool)",
  "function getUserShares(address user) external view returns (uint256[])",
  "function getBorrowedShares(address user) external view returns (uint256[])",
  "function getShareDetails(uint256 shareId) external view returns (tuple(address nftContract, uint256 tokenId, address owner, address borrower, uint256 startTime, uint256 endTime, bool active))",
  "function hasAccess(address user, address nftContract, uint256 tokenId) external view returns (bool)",
  "event NFTShared(uint256 indexed shareId, address indexed owner, address indexed borrower, address nftContract, uint256 tokenId, uint256 startTime, uint256 endTime)",
  "event ShareRevoked(uint256 indexed shareId, address indexed owner, address indexed borrower)"
];

// Mock NFT data for demonstration
export const MOCK_NFTS = [
  {
    tokenId: '1',
    name: 'Cosmic Explorer #1',
    image: 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&w=800',
    contract: '0x1234567890123456789012345678901234567890',
    owner: ''
  },
  {
    tokenId: '2',
    name: 'Digital Dreams #42',
    image: 'https://images.pexels.com/photos/1629236/pexels-photo-1629236.jpeg?auto=compress&cs=tinysrgb&w=800',
    contract: '0x1234567890123456789012345678901234567890',
    owner: ''
  },
  {
    tokenId: '3',
    name: 'Neon Nights #7',
    image: 'https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg?auto=compress&cs=tinysrgb&w=800',
    contract: '0x1234567890123456789012345678901234567890',
    owner: ''
  },
  {
    tokenId: '4',
    name: 'Abstract Vision #15',
    image: 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=800',
    contract: '0x1234567890123456789012345678901234567890',
    owner: ''
  },
  {
    tokenId: '5',
    name: 'Cyber Punk #88',
    image: 'https://images.pexels.com/photos/2246476/pexels-photo-2246476.jpeg?auto=compress&cs=tinysrgb&w=800',
    contract: '0x1234567890123456789012345678901234567890',
    owner: ''
  }
];

export const addLitVMNetwork = async () => {
  if (!window.ethereum) {
    throw new Error('MetaMask not installed');
  }

  try {
    await window.ethereum.request({
      method: 'wallet_addEthereumChain',
      params: [LITVM_TESTNET]
    });
  } catch (error) {
    console.error('Failed to add LitVM network:', error);
    throw error;
  }
};

export const switchToLitVM = async () => {
  if (!window.ethereum) {
    throw new Error('MetaMask not installed');
  }

  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: LITVM_TESTNET.chainId }]
    });
  } catch (error: any) {
    // Chain not added, add it
    if (error.code === 4902) {
      await addLitVMNetwork();
    } else {
      throw error;
    }
  }
};

export const getContract = (provider: ethers.BrowserProvider) => {
  return new ethers.Contract(
    NFT_SHARING_CONTRACT,
    NFT_SHARING_ABI,
    provider
  );
};
