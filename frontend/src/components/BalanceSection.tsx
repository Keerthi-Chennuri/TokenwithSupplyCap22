import React, { useState, useEffect } from 'react';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { Wallet, DollarSign, RefreshCw } from 'lucide-react';

interface BalanceSectionProps {
  refreshTrigger: number;
}

export const BalanceSection: React.FC<BalanceSectionProps> = ({ refreshTrigger }) => {
  const [balance, setBalance] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { account } = useWallet();

  useEffect(() => {
    if (account?.address) {
      fetchBalance();
    }
  }, [account?.address, refreshTrigger]);

  const fetchBalance = async () => {
    if (!account?.address) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Mock balance fetch - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockBalance = Math.floor(Math.random() * 10000);
      setBalance(mockBalance);
    } catch (err) {
      setError('Failed to fetch balance');
      console.error('Error fetching balance:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!account?.address) {
    return (
      <div className="glass-card p-6">
        <div className="text-center text-gray-400">
          <Wallet className="w-8 h-8 mx-auto mb-2" />
          <p>Connect wallet to view balance</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Wallet className="w-5 h-5 text-green-400" />
        <h3 className="text-lg font-semibold text-white">Your Balance</h3>
      </div>

      <div className="text-center">
        {error && (
          <div className="text-red-400 text-sm mb-4">{error}</div>
        )}
        
        {loading ? (
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-32 mx-auto"></div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-center space-x-2">
              <DollarSign className="w-8 h-8 text-green-400" />
              <span className="text-3xl font-bold text-white">
                {balance.toLocaleString()}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-2">SCT Tokens</p>
          </div>
        )}
        
        <button
          onClick={fetchBalance}
          className="mt-4 text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center mx-auto"
        >
          <RefreshCw className="w-4 h-4 mr-1" />
          Refresh Balance
        </button>
      </div>
    </div>
  );
};
