class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let minPrice = prices[0]
        let maxProfit = 0

        for(let i = 0;i<prices.length;i++){
            let todayProfit  = prices[i] -minPrice

            if(maxProfit < todayProfit){
                maxProfit = todayProfit
            }
            if(prices[i] < minPrice){
                minPrice = prices[i]
            } 
        }
        return maxProfit
        
    }
}

