class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const frequency = new Map<string,number>()
        let left = 0
        let maxFrequency = 0
        let maxLength = 0

        for(let right = 0;right<s.length;right++){
            frequency.set(s[right],(frequency.get(s[right])??0)+1)
            maxFrequency = Math.max(maxFrequency, frequency.get(s[right]!))
            let replacement = (right-left+1) - maxFrequency

            while(replacement > k){
                frequency.set(s[left],frequency.get(s[left])! - 1)
                left ++
                replacement = (right-left+1)- maxFrequency
            }
            maxLength = Math.max(maxLength,(right-left+1))
        }
        return maxLength
    }
}
