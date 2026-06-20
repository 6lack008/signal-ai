/**
 * Calculate Relative Strength Index (RSI)
 * @param {number[]} prices - Array of prices
 * @param {number} period - Period for RSI calculation (default: 14)
 * @returns {number} RSI value (0-100)
 */
function calculateRSI(prices, period = 14) {
    if (prices.length < period + 1) {
        throw new Error(`Need at least ${period + 1} prices to calculate RSI`);
    }

    let gains = 0;
    let losses = 0;

    // Calculate gains and losses for the period
    for (let i = 1; i <= period; i++) {
        const diff = prices[i] - prices[i - 1];

        if (diff > 0) {
            gains += diff;
        } else {
            losses -= diff; // losses are positive
        }
    }

    const avgGain = gains / period;
    const avgLoss = losses / period;

    // Avoid division by zero
    if (avgLoss === 0) {
        return avgGain === 0 ? 50 : 100;
    }

    const rs = avgGain / avgLoss;
    const rsi = 100 - (100 / (1 + rs));

    return Math.round(rsi * 100) / 100; // Round to 2 decimals
}

module.exports = { calculateRSI };
