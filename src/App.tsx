import React, { useState } from 'react';
import { Share2, Wallet, Image, Users } from 'lucide-react';
import { WalletConnect } from './components/WalletConnect';
import { NFTGallery } from './components/NFTGallery';
import { SharedNFTs } from './components/SharedNFTs';
import { useWallet } from './hooks/useWallet';
import { useNFTs } from './hooks/useNFTs';

type Tab = 'gallery' | 'shared';

function App() {
  const { wallet, connectWallet, disconnectWallet, isConnecting, error } = useWallet();
  const { nfts, loading } = useNFTs(wallet.address);
  const [activeTab, setActiveTab] = useState<Tab>('gallery');

  return (
    <div className="min-h-screen bg-background text-text">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Header */}
      <header className="relative border-b border-border backdrop-blur-xl bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
                <Share2 className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  LitVM NFT Share
                </h1>
                <p className="text-xs text-textSecondary">Share NFTs on LitVM Testnet</p>
              </div>
            </div>
            
            <WalletConnect
              wallet={wallet}
              onConnect={connectWallet}
              onDisconnect={disconnectWallet}
              isConnecting={isConnecting}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-error/10 border border-error/30 rounded-xl">
            <p className="text-error">{error}</p>
          </div>
        )}

        {!wallet.isConnected ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mb-6 animate-glow">
              <Wallet className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-text mb-3">Welcome to LitVM NFT Share</h2>
            <p className="text-textSecondary text-center max-w-md mb-8">
              Connect your wallet to start sharing your NFTs with others on the LitVM testnet
            </p>
            <button
              onClick={connectWallet}
              disabled={isConnecting}
              className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-xl font-semibold text-lg hover:scale-105 transition-all duration-200 shadow-xl shadow-primary/30"
            >
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </button>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex gap-2 mb-8 bg-surface border border-border rounded-xl p-1">
              <button
                onClick={() => setActiveTab('gallery')}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === 'gallery'
                    ? 'bg-gradient-to-r from-primary to-secondary shadow-lg'
                    : 'hover:bg-background'
                }`}
              >
                <Image className="w-5 h-5" />
                <span>My NFTs</span>
              </button>
              <button
                onClick={() => setActiveTab('shared')}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === 'shared'
                    ? 'bg-gradient-to-r from-primary to-secondary shadow-lg'
                    : 'hover:bg-background'
                }`}
              >
                <Users className="w-5 h-5" />
                <span>Shared NFTs</span>
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'gallery' ? (
              <NFTGallery
                nfts={nfts}
                loading={loading}
                walletAddress={wallet.address!}
              />
            ) : (
              <SharedNFTs walletAddress={wallet.address!} />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="relative border-t border-border backdrop-blur-xl bg-background/80 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-textSecondary">
              Built on LitVM Testnet • Powered by Web3
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://testnet-explorer.litprotocol.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-textSecondary hover:text-primary transition-colors"
              >
                Explorer
              </a>
              <a
                href="https://litprotocol.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-textSecondary hover:text-primary transition-colors"
              >
                Docs
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
