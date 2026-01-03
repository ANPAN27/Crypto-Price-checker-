import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import axios from 'axios';

const CoinChart = ({ coin, onClose }) => {
  const [chartData, setChartData] = useState([]);
  const [price, setPrice] = useState(0);
  const [change24h, setChange24h] = useState(0);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7');

  const coinIds = {
    'Ethereum': 'ethereum',
    'Bitcoin': 'bitcoin',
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

  const coinColors = {
    'Ethereum': { gradient: ['#3B82F6', '#8B5CF6'], bg: 'from-blue-500 to-purple-500' },
    'Bitcoin': { gradient: ['#F97316', '#FBBF24'], bg: 'from-orange-500 to-yellow-500' },
    'Solana': { gradient: ['#8B5CF6', '#EC4899'], bg: 'from-purple-500 to-pink-500' },
    'Cardano': { gradient: ['#2563EB', '#06B6D4'], bg: 'from-blue-600 to-cyan-500' },
    'Polygon': { gradient: ['#9333EA', '#EC4899'], bg: 'from-purple-600 to-pink-500' },
    'Chainlink': { gradient: ['#60A5FA', '#22D3EE'], bg: 'from-blue-400 to-cyan-400' },
    'Polkadot': { gradient: ['#EC4899', '#EF4444'], bg: 'from-pink-500 to-red-500' },
    'Avalanche': { gradient: ['#EF4444', '#F97316'], bg: 'from-red-500 to-orange-500' },
    'Uniswap': { gradient: ['#EC4899', '#EF4444'], bg: 'from-pink-500 to-red-500' },
    'Litecoin': { gradient: ['#9CA3AF', '#60A5FA'], bg: 'from-gray-400 to-blue-400' },
    'Dogecoin': { gradient: ['#FBBF24', '#F97316'], bg: 'from-yellow-400 to-orange-400' },
    'Binance Coin': { gradient: ['#FBBF24', '#F97316'], bg: 'from-yellow-500 to-orange-500' },
  };

  useEffect(() => {
    fetchData();
  }, [coin, timeRange]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const coinId = coinIds[coin.name];
      if (!coinId) {
        setLoading(false);
        return;
      }

      const days = timeRange === '1' ? '1' : timeRange === '7' ? '7' : timeRange === '30' ? '30' : '365';
      
      const [priceResponse, chartResponse] = await Promise.all([
        axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true`),
        axios.get(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`)
      ]);

      if (priceResponse.data[coinId]) {
        setPrice(priceResponse.data[coinId].usd);
        setChange24h(priceResponse.data[coinId].usd_24h_change || 0);
      }

      if (chartResponse.data.prices) {
        const formattedData = chartResponse.data.prices.map(([timestamp, value]) => ({
          time: new Date(timestamp).toLocaleDateString(),
          price: value,
        }));
        setChartData(formattedData);
      }
    } catch (error) {
      console.error('Error fetching chart data:', error);
    } finally {
      setLoading(false);
    }
  };

  const gradientClass = coinColors[coin.name]?.bg || 'from-gray-500 to-gray-600';
  const gradientColors = coinColors[coin.name]?.gradient || ['#6B7280', '#4B5563'];
  const isPositive = change24h >= 0;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className={`bg-gradient-to-br ${gradientClass} rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20 shadow-2xl`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold text-white backdrop-blur-md">
              {coin.symbol}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">{coin.name}</h2>
              <p className="text-white/80">{coin.symbol.toUpperCase()}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white text-xl font-bold transition-all backdrop-blur-md"
          >
            ×
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/20">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
            <div>
              <p className="text-white/80 text-sm mb-1">Current Price</p>
              <p className="text-4xl font-bold text-white">
                ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-white/80 text-sm mb-1">24h Change</p>
              <p className={`text-2xl font-bold ${isPositive ? 'text-green-200' : 'text-red-200'}`}>
                {isPositive ? '+' : ''}{change24h.toFixed(2)}%
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            {['1', '7', '30', '365'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  timeRange === range
                    ? 'bg-white text-purple-600'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {range === '365' ? '1Y' : `${range}D`}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="h-96 flex items-center justify-center text-white text-xl">Loading chart...</div>
        ) : (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={gradientColors[0]} stopOpacity={0.8}/>
                    <stop offset="95%" stopColor={gradientColors[1]} stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="time" 
                  stroke="rgba(255,255,255,0.7)"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.7)"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `$${value.toLocaleString()}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: 'white'
                  }}
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Price']}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={gradientColors[0]}
                  strokeWidth={2}
                  fill="url(#colorPrice)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoinChart;



