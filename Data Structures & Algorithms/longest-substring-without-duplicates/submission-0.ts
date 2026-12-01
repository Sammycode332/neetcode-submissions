class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        const characters = new Set<string>()
        let left = 0
        let maxLength = 0

        for(let right = 0;right<s.length;right++){
           
        while(characters.has(s[right])){
            
            characters.delete(s[left])
            left++
            }
         characters.add(s[right])   
          maxLength = Math.max(maxLength, right-left+1)
        }
        return maxLength
    }
}
