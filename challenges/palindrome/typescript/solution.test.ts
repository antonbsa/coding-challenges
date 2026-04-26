import { isPalindrome } from "./solution";

describe('isPalindrome', () => {
    it('should return true for a palindrome', () => {
        expect(isPalindrome("A man a plan a canal Panama")).toBe(true);
        expect(isPalindrome("Soccoram-me, subi num onibus em marrocos")).toBe(true);
    });

    it('should return false for a non-palindrome', () => {
        expect(isPalindrome("race a car")).toBe(false);
    });
});