import { useState, useEffect } from 'react';
import { NFT } from '../types';
import { MOCK_NFTS } from '../utils/contract';

export const useNFTs = (address: string | null) => {
  const [nfts, setNfts] = useState<NFT[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!address) {
      setNfts([]);
      return;
    }

    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const userNFTs = MOCK_NFTS.map(nft => ({
        ...nft,
        owner: address
      }));
      setNfts(userNFTs);
      setLoading(false);
    }, 1000);
  }, [address]);

  return { nfts, loading };
};
