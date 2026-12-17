class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     */
    minSubArrayLen(target: number, nums: number[]): number {
        let left = 0

        let minLength = Infinity
        let windowSum = 0

        for(let right = 0;right< nums.length;right++){
            windowSum+=nums[right]

            while(windowSum >= target){
                minLength = Math.min(minLength,right-left+1)

                windowSum-=nums[left]
                left++
            }
        }
        return minLength === Infinity ? 0 : minLength;
    }
}
