const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.get('/', (req, res) => res.json({ status: 'ok', message: 'Server is running' }));
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const INDICES = [
    { name: "Nifty 50", symbol: "^NSEI" },
    { name: "Sensex", symbol: "^BSESN" },
    { name: "Nasdaq", symbol: "^IXIC" },
    { name: "S&P 500", symbol: "^GSPC" },
    { name: "Dow Jones", symbol: "^DJI" },
    { name: "Nikkei 225", symbol: "^N225" },
    { name: "FTSE 100", symbol: "^FTSE" },
    { name: "DAX", symbol: "^GDAXI" },
    { name: "Hang Seng", symbol: "^HSI" },
    { name: "KOSPI", symbol: "^KS11" }
];

// In-memory variable to hold the latest stock data
let stockDataCache = [];

// Helper function to fetch data for an individual index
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
            status: "error",
            message: error.message
        };
    }
}

// Core Function: Fetches all data and updates the memory storage
async function updateMarketDataCache() {
    console.log(`[${new Date().toLocaleTimeString()}] Fetching fresh data from Yahoo...`);
    const requests = INDICES.map(index => fetchIndexData(index));
    stockDataCache = await Promise.all(requests);
    console.log("Cache updated successfully.");
}

// 1. Fetch data immediately when the server starts up
updateMarketDataCache();

// 2. Automatically repeat the fetch process every 60 seconds (60000 ms)
setInterval(updateMarketDataCache, 60000);

// API Route: Serves the stored background data instantly to your frontend
app.get('/api/indices', (req, res) => {
    res.json(stockDataCache);
});

app.listen(PORT, () => {
    console.log(`Backend production server active on port ${PORT}`);
});
