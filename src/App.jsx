
import { useState, useEffect } from 'react';
import Wallet from './components/Wallet';
import CoinCard from './components/CoinCard';
import CoinChart from './components/CoinChart';
import axios from 'axios';

const coins = [
  { name: 'Bitcoin', symbol: '₿' },
  { name: 'Ethereum', symbol: 'Ξ' },
  { name: 'Solana', symbol: '◎' },
  { name: 'Cardano', symbol: '₳' },
  { name: 'Polygon', symbol: '⬟' },
  { name: 'Chainlink', symbol: '🔗' },
  { name: 'Polkadot', symbol: '●' },
  { name: 'Avalanche', symbol: '🔺' },
  { name: 'Uniswap', symbol: '🦄' },
  { name: 'Litecoin', symbol: 'Ł' },
  { name: 'Dogecoin', symbol: 'Ð' },
  { name: 'Binance Coin', symbol: 'BNB' },
];

const coinIds = {
  'Bitcoin': 'bitcoin',
  'Ethereum': 'ethereum',
  'Solana': 'solana',
  'Cardano': 'cardano',
  'Polygon': 'matic-network',
  'Chainlink': 'chainlink',
  'Polkadot': 'polkadot',
  'Avalanche': 'avalanche-2',
  'Uniswap': 'uniswap',
  'Litecoin': 'litecoin',
  'Dogecoin': 'dogecoin',
  'Binance Coin': 'binancecoin',
};

function App() {
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllPrices();
    const interval = setInterval(fetchAllPrices, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const fetchAllPrices = async () => {
    try {
      const coinIdList = Object.values(coinIds).join(',');
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price?ids=${coinIdList}&vs_currencies=usd&include_24hr_change=true`
      );

      const priceData = {};
      Object.entries(coinIds).forEach(([coinName, coinId]) => {
        if (response.data[coinId]) {
          priceData[coinName] = {
            price: response.data[coinId].usd,
            change24h: response.data[coinId].usd_24h_change || 0,
          };
        }
      });

      setPrices(priceData);
    } catch (error) {
      console.error('Error fetching prices:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl">
            Crypto DApp
          </h1>
          <p className="text-xl text-white/90">
            Explore real-time cryptocurrency prices and charts
          </p>
        </div>

        {/* Wallet Component - Optional */}
        <div className="mb-8">
          <Wallet />
        </div>

        {/* Coins Grid */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">Popular Cryptocurrencies</h2>
          {loading ? (
            <div className="text-center text-white text-xl py-12">Loading prices...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {coins.map((coin) => (
                <CoinCard
                  key={coin.name}
                  coin={coin}
                  priceData={prices[coin.name]}
                  onSelect={setSelectedCoin}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Coin Chart Modal */}
      {selectedCoin && (
        <CoinChart
          coin={selectedCoin}
          onClose={() => setSelectedCoin(null)}
        />
      )}
    </div>
  );
}

export default App;
