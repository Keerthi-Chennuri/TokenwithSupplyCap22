import React, { useState } from 'react';
import { WalletConnector } from './components/WalletConnector';
import TokenInfo from './components/TokenInfo';
import { BalanceSection } from './components/BalanceSection';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-white">
          Supply Cap Token Dashboard
        </h1>
        
        <div className="max-w-2xl mx-auto space-y-6">
          <WalletConnector />
          <TokenInfo refreshTrigger={refreshTrigger} />
          <BalanceSection refreshTrigger={refreshTrigger} />
          
          <div className="text-center">
            <button
              onClick={handleRefresh}
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
            >
              Refresh All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
