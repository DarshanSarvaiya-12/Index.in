const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => res.json({ status: 'ok', message: 'Server is running' }));
const PORT = process.env.PORT || 5000;

// Expanded Asset List grouped by structural navigation categories
const INDICES = [
    // India Category
    { name: "Nifty 50", symbol: "^NSEI", category: "India" },
    { name: "Sensex", symbol: "^BSESN", category: "India" },
    
    // US Category
    { name: "Nasdaq", symbol: "^IXIC", category: "US" },
    { name: "S&P 500", symbol: "^GSPC", category: "US" },
    { name: "Dow Jones", symbol: "^DJI", category: "US" },
    
    // Asian Category
    { name: "Nikkei 225", symbol: "^N225", category: "Asian" },
    { name: "Hang Seng", symbol: "^HSI", category: "Asian" },
    { name: "KOSPI", symbol: "^KS11", category: "Asian" },
    
    // Global Standalones
    { name: "FTSE 100", symbol: "^FTSE", category: "Global" },
    { name: "DAX", symbol: "^GDAXI", category: "Global" },
    
    // Middle East Category
    { name: "Tadawul Index", symbol: "^TASI.SR", category: "Middle East" },
    { name: "TA-35 Index", symbol: "^TA35", category: "Middle East" },
    
    // Commodity Category
    { name: "Gold Gold", symbol: "GC=F", category: "Commodity" },
    { name: "Crude Oil", symbol: "CL=F", category: "Commodity" },
    { name: "Silver", symbol: "SI=F", category: "Commodity" },
    
    // Forex Category
    { name: "EUR / USD", symbol: "EURUSD=X", category: "Forex" },
    { name: "USD / INR", symbol: "USDINR=X", category: "Forex" },
    { name: "GBP / USD", symbol: "GBPUSD=X", category: "Forex" },
    
    // Crypto Category
    { name: "Bitcoin USD", symbol: "BTC-USD", category: "Crypto" },
    { name: "Ethereum USD", symbol: "ETH-USD", category: "Crypto" }
];

let stockDataCache = [];

async function fetchIndexData(index) {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${index.symbol}`;
    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        });
        const result = response.data.chart.result[0];
        const meta = result.meta;

        const currentPrice = meta.regularMarketPrice;
        const previousClose = meta.previousClose;
        const change = currentPrice - previousClose;
        const changePercent = (change / previousClose) * 100;

        return {
            name: index.name,
            symbol: index.symbol,
            category: index.category,
            price: currentPrice.toFixed(2),
            change: change.toFixed(2),
            changePercent: changePercent.toFixed(2),
            currency: meta.currency,
            status: "success",
            updatedAt: new Date().toLocaleTimeString()
        };
    } catch (error) {
        return {
            name: index.name,
            symbol: index.symbol,
            category: index.category,
            status: "error",
            message: error.message
        };
    }
}

async function updateMarketDataCache() {
    console.log(`[${new Date().toLocaleTimeString()}] Fetching fresh data from Yahoo...`);
    const requests = INDICES.map(index => fetchIndexData(index));
    stockDataCache = await Promise.all(requests);
    console.log("Cache updated successfully.");
}

updateMarketDataCache();
setInterval(updateMarketDataCache, 60000);

app.get('/api/indices', (req, res) => {
    res.json(stockDataCache);
});

app.listen(PORT, () => {
    console.log(`Backend production server active on port ${PORT}`);
});
