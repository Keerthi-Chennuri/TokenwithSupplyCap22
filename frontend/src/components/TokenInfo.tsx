import React, { useState, useEffect } from 'react';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { Info } from 'lucide-react';

interface TokenInfoData {
  name: string;
  symbol: string;
  totalSupply: number;
  maxSupply: number;
  owner: string;
}

interface TokenInfoProps {
  refreshTrigger: number;
}

const TokenInfo: React.FC<TokenInfoProps> = ({ refreshTrigger }) => {
  const [tokenInfo, setTokenInfo] = useState<TokenInfoData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Mock data for demonstration
    setTimeout(() => {
      setTokenInfo({
        name: "SupplyCapToken",
        symbol: "SCT",
        totalSupply: 1000000,
        maxSupply: 10000000,
        owner: "0x1234...5678"
      });
      setLoading(false);
    }, 1000);
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="glass-card p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!tokenInfo) {
    return (
      <div className="glass-card p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Token Information</h3>
        <Info className="w-5 h-5 text-gray-400" />
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-400">Name:</span>
          <span className="text-white font-medium">{tokenInfo.name}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-400">Symbol:</span>
          <span className="text-white font-medium">{tokenInfo.symbol}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-400">Total Supply:</span>
          <span className="text-white font-medium">{tokenInfo.totalSupply.toLocaleString()}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-400">Max Supply:</span>
          <span className="text-white font-medium">{tokenInfo.maxSupply.toLocaleString()}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-400">Owner:</span>
          <span className="text-white font-medium text-sm">{tokenInfo.owner}</span>
        </div>
      </div>
    </div>
  );
};

export default TokenInfo;
