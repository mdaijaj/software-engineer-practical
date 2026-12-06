class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit=0;
        let bestBuy=prices[0];
        for(let i=1; i<prices.length; i++){
            if(prices[i]> bestBuy){
                maxProfit= Math.max(maxProfit, prices[i] - bestBuy)   // Calculate the profit if we sell at the current price and update maxProfit if it's higher
            }
            bestBuy= Math.min(bestBuy, prices[i])  // Update bestBuy to the lowest price seen so far
        }
        return maxProfit;
    }
}

