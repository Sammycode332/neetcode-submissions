class Solution {
    minWindow(s: string, t: string): string {
        if (t.length === 0 || s.length < t.length) {
            return "";
        }

        const required = new Map<string, number>();

        for (const char of t) {
            required.set(char, (required.get(char) ?? 0) + 1);
        }

        const windowCount = new Map<string, number>();

        const need = required.size;
        let have = 0;
        let left = 0;
        let minLength = Infinity;
        let result = "";

        for (let right = 0; right < s.length; right++) {
            const char = s[right]!;

            windowCount.set(char, (windowCount.get(char) ?? 0) + 1);

            if (
                required.has(char) &&
                windowCount.get(char) === required.get(char)
            ) {
                have++;
            }

            while (have === need) {
                const currentLength = right - left + 1;

                if (currentLength < minLength) {
                    minLength = currentLength;
                    result = s.slice(left, right + 1);
                }

                const leftChar = s[left]!;

                if (
                    required.has(leftChar) &&
                    windowCount.get(leftChar) === required.get(leftChar)
                ) {
                    have--;
                }

                windowCount.set(leftChar, windowCount.get(leftChar)! - 1);
                left++;
            }
        }

        return result;
    }
}