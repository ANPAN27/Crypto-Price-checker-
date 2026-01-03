const CoinCard = ({ coin, priceData, onSelect }) => {
  const coinColors = {
    'Ethereum': 'from-blue-500 to-purple-500',
    'Bitcoin': 'from-orange-500 to-yellow-500',
    'Solana': 'from-purple-500 to-pink-500',
    'Cardano': 'from-blue-600 to-cyan-500',
    'Polygon': 'from-purple-600 to-pink-500',
    'Chainlink': 'from-blue-400 to-cyan-400',
    'Polkadot': 'from-pink-500 to-red-500',
    'Avalanche': 'from-red-500 to-orange-500',
    'Uniswap': 'from-pink-500 to-red-500',
    'Litecoin': 'from-gray-400 to-blue-400',
    'Dogecoin': 'from-yellow-400 to-orange-400',
    'Binance Coin': 'from-yellow-500 to-orange-500',
  };

  const gradientClass = coinColors[coin.name] || 'from-gray-500 to-gray-600';
  const price = priceData?.price || 0;
  const change24h = priceData?.change24h || 0;
  const isPositive = change24h >= 0;

  return (
    <div
      onClick={() => onSelect(coin)}
      className={`bg-gradient-to-br ${gradientClass} rounded-2xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/20 backdrop-blur-sm`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold text-white backdrop-blur-md">
            {coin.symbol}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{coin.name}</h3>
            <p className="text-white/80 text-sm">{coin.symbol.toUpperCase()}</p>
          </div>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="text-2xl font-bold text-white">
          ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
        </div>
        <div className={`flex items-center gap-2 ${isPositive ? 'text-green-200' : 'text-red-200'}`}>
          <span className="font-semibold">
            {isPositive ? '↑' : '↓'} {Math.abs(change24h).toFixed(2)}%
          </span>
          <span className="text-sm text-white/80">24h</span>
        </div>
      </div>
    </div>
  );
};

export default CoinCard;
