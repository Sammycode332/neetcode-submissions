class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        const window = s1.length
        const s1count: number[] = new Array<number>(26).fill(0);
        const s2count: number[] = new Array<number>(26).fill(0);
        const BASE_CODE = 'a'.charCodeAt(0);
        if(s1.length> s2.length){
            return false
        }
        for(let i = 0;i<s1.length;i++){
            s1count[s1.charCodeAt(i)-BASE_CODE]++;
            s2count[s2.charCodeAt(i)-BASE_CODE]++;

        }
        if (s1count.every((count, index) => count ===  s2count[index])) {
        return true;
        }
        for(let right = s1.length; right<s2.length;right++){
            s2count[s2.charCodeAt(right)-97]++
            s2count[s2.charCodeAt(right-s1.length)-97]--

            if (s1count.every((count, index) => count === s2count[index])) {
           return true;
           }
        }
        return false
    }
}
