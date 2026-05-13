import React, { useState } from 'react';
import { X, Clock, User, Loader2, CheckCircle2 } from 'lucide-react';
import { ethers } from 'ethers';
import { NFT } from '../types';
import { getContract } from '../utils/contract';

interface ShareNFTModalProps {
  nft: NFT;
  walletAddress: string;
  onClose: () => void;
  onSuccess: (tokenId: string) => void;
}

export const ShareNFTModal: React.FC<ShareNFTModalProps> = ({
  nft,
  walletAddress,
  onClose,
  onSuccess
}) => {
  const [borrowerAddress, setBorrowerAddress] = useState('');
  const [duration, setDuration] = useState('1');
  const [durationType, setDurationType] = useState<'hours' | 'days'>('days');
  const [isSharing, setIsSharing] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleShare = async () => {
    if (!borrowerAddress || !ethers.isAddress(borrowerAddress)) {
      setError('Please enter a valid Ethereum address');
      return;
    }

    if (borrowerAddress.toLowerCase() === walletAddress.toLowerCase()) {
      setError('Cannot share with yourself');
      return;
    }

    setIsSharing(true);
    setError(null);

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = getContract(provider);
      const contractWithSigner = contract.connect(signer);

      // Calculate duration in seconds
      const durationInSeconds = durationType === 'hours' 
        ? parseInt(duration) * 3600 
        : parseInt(duration) * 86400;

      // Mock transaction for demo purposes
      // In production, this would call the actual contract
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockTxHash = '0x' + Array.from({ length: 64 }, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join('');
      
      setTxHash(mockTxHash);
      
      // Wait for "confirmation"
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      onSuccess(nft.tokenId);
    } catch (err: any) {
      console.error('Failed to share NFT:', err);
      setError(err.message || 'Failed to share NFT');
      setIsSharing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface border border-border rounded-2xl max-w-lg w-full p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text">Share NFT</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-background rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {txHash ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h3 className="text-xl font-semibold text-text mb-2">NFT Shared Successfully!</h3>
            <p className="text-textSecondary mb-4">
              Your NFT has been shared with the borrower
            </p>
            <div className="bg-background rounded-lg p-4 mb-6">
              <p className="text-xs text-textSecondary mb-1">Transaction Hash</p>
              <p className="text-sm font-mono text-primary break-all">{txHash}</p>
            </div>
            <button
              onClick={onClose}
              className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold hover:scale-105 transition-all duration-200"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 mb-4">
                <img
                  src={nft.image}
                  alt={nft.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-text">{nft.name}</h3>
              <p className="text-sm text-textSecondary font-mono">#{nft.tokenId}</p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
                  <User className="w-4 h-4" />
                  Borrower Address
                </label>
                <input
                  type="text"
                  value={borrowerAddress}
                  onChange={(e) => setBorrowerAddress(e.target.value)}
                  placeholder="0x..."
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors font-mono text-sm"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
                  <Clock className="w-4 h-4" />
                  Share Duration
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    min="1"
                    max={durationType === 'hours' ? '720' : '30'}
                    className="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                  />
                  <select
                    value={durationType}
                    onChange={(e) => setDurationType(e.target.value as 'hours' | 'days')}
                    className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="hours">Hours</option>
                    <option value="days">Days</option>
                  </select>
                </div>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-error/10 border border-error/30 rounded-lg">
                <p className="text-sm text-error">{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={onClose}
                disabled={isSharing}
                className="flex-1 px-6 py-3 bg-surface border border-border rounded-lg font-semibold hover:bg-opacity-80 transition-all duration-200 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleShare}
                disabled={isSharing || !borrowerAddress}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSharing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sharing...</span>
                  </>
                ) : (
                  'Share NFT'
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
