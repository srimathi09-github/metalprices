// src/services/api.js

const BASE_PRICES = {
  XAU: { name: 'Gold',      symbol: 'XAU', basePrice: 6150.50, unit: '24K / gram', icon: '🥇' },
  XAG: { name: 'Silver',    symbol: 'XAG', basePrice: 78.25,   unit: 'per gram',   icon: '🥈' },
  XPT: { name: 'Platinum',  symbol: 'XPT', basePrice: 2890.00, unit: 'per gram',   icon: '💎' },
  XPD: { name: 'Palladium', symbol: 'XPD', basePrice: 3450.75, unit: 'per gram',   icon: '⚗️'  },
};

const randomFluctuation = (base) => {
  const percent = (Math.random() - 0.5) * 0.01;
  return parseFloat((base + base * percent).toFixed(2));
};

const formatTime = (date) =>
  date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

const formatDate = (date) =>
  date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

const simulateDelay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const fetchMetalPrice = async (symbol) => {
  const delay = Math.floor(Math.random() * 500) + 300;
  await simulateDelay(delay);

  const metal = BASE_PRICES[symbol];
  if (!metal) throw new Error(`Unknown metal symbol: ${symbol}`);

  const now          = new Date();
  const currentPrice = randomFluctuation(metal.basePrice);
  const prevOpen     = randomFluctuation(metal.basePrice * 0.993);
  const prevClose    = randomFluctuation(metal.basePrice * 0.997);
  const change       = parseFloat((currentPrice - prevClose).toFixed(2));
  const changePercent = parseFloat(((change / prevClose) * 100).toFixed(2));

  return {
    symbol:        metal.symbol,
    name:          metal.name,
    unit:          metal.unit,
    icon:          metal.icon,
    price:         currentPrice,
    prevOpen,
    prevClose,
    change,
    changePercent,
    isPositive:    change >= 0,
    timestamp:     formatTime(now),
    date:          formatDate(now),
    currency:      '₹',
    high52w:       parseFloat((metal.basePrice * 1.12).toFixed(2)),
    low52w:        parseFloat((metal.basePrice * 0.88).toFixed(2)),
  };
};

export const METAL_SYMBOLS = ['XAU', 'XAG', 'XPT', 'XPD'];