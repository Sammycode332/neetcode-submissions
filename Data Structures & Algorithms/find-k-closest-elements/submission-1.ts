class Solution {
    /**
     * @param {number[]} arr
     * @param {number} k
     * @param {number} x
     * @return {number[]}
     */
    findClosestElements(arr: number[], k: number, x: number): number[] {
        let left =0
        while(left+k < arr.length && (x-arr[left])> arr[left+k]-x){
            left ++
        }
        return arr.slice(left,left+k)
    }
}
