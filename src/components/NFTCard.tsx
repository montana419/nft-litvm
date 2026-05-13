import React from 'react';
import { Share2, ExternalLink } from 'lucide-react';
import { NFT } from '../types';

interface NFTCardProps {
  nft: NFT;
  onShare: (nft: NFT) => void;
  isShared?: boolean;
}

export const NFTCard: React.FC<NFTCardProps> = ({ nft, onShare, isShared }) => {
  return (
    <div className="group relative bg-surface border border-border rounded-2xl overflow-hidden hover:border-primary transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/20">
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
        <img
          src={nft.image}
          alt={nft.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-text mb-1">{nft.name}</h3>
            <p className="text-xs text-textSecondary font-mono">
              #{nft.tokenId}
            </p>
          </div>
          {isShared && (
            <span className="px-2 py-1 bg-success/20 text-success text-xs rounded-full border border-success/30">
              Shared
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2 mt-4">
          <button
            onClick={() => onShare(nft)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary rounded-lg font-medium hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-primary/50"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          
          <button className="p-2 bg-surface border border-border rounded-lg hover:bg-opacity-80 transition-all duration-200 hover:scale-105">
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
