import React from 'react';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { Wallet, LogOut } from 'lucide-react';

export const WalletConnector: React.FC = () => {
  const { connect, disconnect, account, connected } = useWallet();

  const formatAddress = (address: string | undefined) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">Wallet Connection</h3>
          <p className="text-sm text-gray-400">
            {connected ? 'Connected to Petra Wallet' : 'Connect your Petra wallet'}
          </p>
        </div>
        
        {!connected ? (
          <button
            onClick={() => connect('Petra')}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
          >
            <Wallet className="w-4 h-4" />
            <span>Connect</span>
          </button>
        ) : (
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm text-gray-300 font-mono">
                {formatAddress(account?.address?.toString())}
              </p>
              <p className="text-xs text-gray-400">Connected</p>
            </div>
            <button
              onClick={() => disconnect()}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
