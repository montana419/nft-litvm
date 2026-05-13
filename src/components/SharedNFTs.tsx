import React, { useState, useEffect } from 'react';
import { Clock, User, XCircle, Loader2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Share } from '../types';
import { MOCK_NFTS } from '../utils/contract';

interface SharedNFTsProps {
  walletAddress: string;
}

export const SharedNFTs: React.FC<SharedNFTsProps> = ({ walletAddress }) => {
  const [shares, setShares] = useState<Share[]>([]);
  const [loading, setLoading] = useState(true);
  const [revoking, setRevoking] = useState<string | null>(null);

  useEffect(() => {
    // Mock fetching shares
    setTimeout(() => {
      const mockShares: Share[] = [
        {
          shareId: '1',
          nftContract: '0x1234567890123456789012345678901234567890',
          tokenId: '1',
          owner: walletAddress,
          borrower: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
          startTime: Date.now() - 3600000,
          endTime: Date.now() + 86400000,
          active: true,
          nft: MOCK_NFTS[0]
        },
        {
          shareId: '2',
          nftContract: '0x1234567890123456789012345678901234567890',
          tokenId: '3',
          owner: walletAddress,
          borrower: '0x9876543210987654321098765432109876543210',
          startTime: Date.now() - 7200000,
          endTime: Date.now() + 172800000,
          active: true,
          nft: MOCK_NFTS[2]
        }
      ];
      setShares(mockShares);
      setLoading(false);
    }, 1000);
  }, [walletAddress]);

  const handleRevoke = async (shareId: string) => {
    setRevoking(shareId);
    
    // Mock revoke transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setShares(prev => prev.map(share => 
      share.shareId === shareId ? { ...share, active: false } : share
    ));
    setRevoking(null);
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (shares.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-textSecondary">No shared NFTs yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {shares.map((share) => (
        <div
          key={share.shareId}
          className="bg-surface border border-border rounded-xl p-4 hover:border-primary transition-all duration-200"
        >
          <div className="flex items-start gap-4">
            {share.nft && (
              <div className="w-20 h-20 rounded-lg overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 flex-shrink-0">
                <img
                  src={share.nft.image}
                  alt={share.nft.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-text">{share.nft?.name}</h4>
                  <p className="text-sm text-textSecondary font-mono">#{share.tokenId}</p>
                </div>
                {share.active ? (
                  <span className="px-2 py-1 bg-success/20 text-success text-xs rounded-full border border-success/30">
                    Active
                  </span>
                ) : (
                  <span className="px-2 py-1 bg-textSecondary/20 text-textSecondary text-xs rounded-full border border-textSecondary/30">
                    Revoked
                  </span>
                )}
              </div>
              
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm text-textSecondary">
                  <User className="w-4 h-4" />
                  <span>Shared with: {formatAddress(share.borrower)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-textSecondary">
                  <Clock className="w-4 h-4" />
                  <span>
                    Expires {formatDistanceToNow(share.endTime, { addSuffix: true })}
                  </span>
                </div>
              </div>
              
              {share.active && (
                <button
                  onClick={() => handleRevoke(share.shareId)}
                  disabled={revoking === share.shareId}
                  className="flex items-center gap-2 px-4 py-2 bg-error/10 text-error border border-error/30 rounded-lg hover:bg-error/20 transition-all duration-200 disabled:opacity-50 text-sm font-medium"
                >
                  {revoking === share.shareId ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Revoking...</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      <span>Revoke Access</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
