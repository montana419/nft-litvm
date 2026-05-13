import React, { useState } from 'react';
import { Loader2, Image as ImageIcon } from 'lucide-react';
import { NFT } from '../types';
import { NFTCard } from './NFTCard';
import { ShareNFTModal } from './ShareNFTModal';

interface NFTGalleryProps {
  nfts: NFT[];
  loading: boolean;
  walletAddress: string;
}

export const NFTGallery: React.FC<NFTGalleryProps> = ({ nfts, loading, walletAddress }) => {
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null);
  const [sharedNFTs, setSharedNFTs] = useState<Set<string>>(new Set());

  const handleShare = (nft: NFT) => {
    setSelectedNFT(nft);
  };

  const handleShareSuccess = (tokenId: string) => {
    setSharedNFTs(prev => new Set(prev).add(tokenId));
    setSelectedNFT(null);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-textSecondary">Loading your NFTs...</p>
      </div>
    );
  }

  if (nfts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mb-4">
          <ImageIcon className="w-10 h-10 text-textSecondary" />
        </div>
        <h3 className="text-xl font-semibold text-text mb-2">No NFTs Found</h3>
        <p className="text-textSecondary text-center max-w-md">
          You don't have any NFTs yet. Once you acquire some, they'll appear here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {nfts.map((nft) => (
          <NFTCard
            key={`${nft.contract}-${nft.tokenId}`}
            nft={nft}
            onShare={handleShare}
            isShared={sharedNFTs.has(nft.tokenId)}
          />
        ))}
      </div>

      {selectedNFT && (
        <ShareNFTModal
          nft={selectedNFT}
          walletAddress={walletAddress}
          onClose={() => setSelectedNFT(null)}
          onSuccess={handleShareSuccess}
        />
      )}
    </>
  );
};
