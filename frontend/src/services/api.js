import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Health check
export const checkHealth = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};

// Calculate RSI
export const getRSI = async (prices, period = 14) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/indicators/rsi`, {
      prices,
      period,
    });
    return response.data.rsi;
  } catch (error) {
    console.error('Failed to calculate RSI:', error);
    throw error;
  }
};

// Calculate market score
export const getMarketScore = async (indicators) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/indicators/market-score`, indicators);
    return response.data;
  } catch (error) {
    console.error('Failed to calculate market score:', error);
    throw error;
  }
};

// Get market prices
export const getMarketPrices = async (symbol) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/market/prices/${symbol}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch market prices:', error);
    throw error;
  }
};
