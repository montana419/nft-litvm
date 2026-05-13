export interface NFT {
  tokenId: string;
  name: string;
  image: string;
  contract: string;
  owner: string;
}

export interface Share {
  shareId: string;
  nftContract: string;
  tokenId: string;
  owner: string;
  borrower: string;
  startTime: number;
  endTime: number;
  active: boolean;
  nft?: NFT;
}

export interface WalletState {
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  balance: string;
}
