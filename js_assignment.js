// =======================================================
// 1. Reverse a Number
// =======================================================
function reverseNumber(num) {
    return parseInt(num.toString().split('').reverse().join(''));
}

console.log(reverseNumber(32243)); 

// =======================================================
// 2. Check Palindrome
// =======================================================
function isPalindrome(str) {
    const cleaned = str.replace(/\s+/g, '').toLowerCase();
    return cleaned === cleaned.split('').reverse().join('');
}

console.log(isPalindrome("madam")); 

// =======================================================
// 3. Generate All Combinations of a String
// =======================================================
function stringCombinations(str) {
    const result = [];

    for (let i = 0; i < str.length; i++) {
        let combo = '';
        for (let j = i; j < str.length; j++) {
            combo += str[j];
            result.push(combo);
        }
    }

    return result;
}

console.log(stringCombinations("dog"));

// =======================================================
// 4. Alphabetical Order
// =======================================================
function alphabeticalOrder(str) {
    return str.split('').sort().join('');
}

console.log(alphabeticalOrder("webmaster")); // abeemrstw

// =======================================================
// 5. Capitalize First Letter of Each Word
// =======================================================
function capitalizeWords(str) {
    return str
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

console.log(capitalizeWords("the quick brown fox"));

// =======================================================
// 6. Find Longest Word
// =======================================================
function longestWord(str) {
    const words = str.split(' ');
    let longest = '';

    for (const word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}

console.log(longestWord("Web Development Tutorial"));

// =======================================================
// 7. Count Vowels
// =======================================================
function countVowels(str) {
    const matches = str.match(/[aeiou]/gi);
    return matches ? matches.length : 0;
}

console.log(countVowels("The quick brown fox")); // 5

// =======================================================
// 8. Check Prime Number
// =======================================================
function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }

    return true;
}

console.log(isPrime(17)); // true

// =======================================================
// 9. Return Data Type
// =======================================================
function getType(value) {
    return typeof value;
}

console.log(getType(123));
console.log(getType("hello"));

// =======================================================
// 10. Identity Matrix
// =======================================================
function identityMatrix(n) {
    const matrix = [];

    for (let i = 0; i < n; i++) {
        matrix[i] = [];

        for (let j = 0; j < n; j++) {
            matrix[i][j] = i === j ? 1 : 0;
        }
    }

    return matrix;
}

console.log(identityMatrix(3));

// =======================================================
// 11. Second Lowest and Second Greatest
// =======================================================
function secondLowestGreatest(arr) {
    const unique = [...new Set(arr)].sort((a, b) => a - b);

    return [unique[1], unique[unique.length - 2]];
}

console.log(secondLowestGreatest([1, 2, 3, 4, 5]));

// =======================================================
// 12. Perfect Number
// =======================================================
function isPerfect(num) {
    let sum = 0;

    for (let i = 1; i < num; i++) {
        if (num % i === 0) {
            sum += i;
        }
    }

    return sum === num;
}

console.log(isPerfect(6)); 

// =======================================================
// 13. Compute Factors
// =======================================================
function factors(num) {
    const result = [];

    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            result.push(i);
        }
    }

    return result;
}

console.log(factors(12));

// =======================================================
// 14. Convert Amount to Coins
// =======================================================
function amountToCoins(amount, coins) {
    const result = [];

    for (const coin of coins) {
        while (amount >= coin) {
            result.push(coin);
            amount -= coin;
        }
    }

    return result;
}

console.log(amountToCoins(46, [25, 10, 5, 2, 1]));

// =======================================================
// 15. Power Function
// =======================================================
function power(base, exponent) {
    return Math.pow(base, exponent);
}

console.log(power(2, 5)); 

// =======================================================
// 16. Extract Unique Characters
// =======================================================
function uniqueCharacters(str) {
    return [...new Set(str)].join('');
}

console.log(
    uniqueCharacters("thequickbrownfoxjumpsoverthelazydog")
);

// =======================================================
// 17. Count Occurrences of Each Letter
// =======================================================
function letterOccurrences(str) {
    const count = {};

    for (const char of str) {
        count[char] = (count[char] || 0) + 1;
    }

    return count;
}

console.log(letterOccurrences("hello"));

// =======================================================
// 18. Binary Search
// =======================================================
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) return mid;

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

console.log(binarySearch([1, 2, 3, 4, 5], 4));

// =======================================================
// 19. Elements Larger Than Number
// =======================================================
function largerThan(arr, num) {
    return arr.filter(value => value > num);
}

console.log(largerThan([1, 5, 8, 10], 5));

// =======================================================
// 20. Generate Random String ID
// =======================================================
function randomString(length) {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = '';

    for (let i = 0; i < length; i++) {
        result += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );
    }

    return result;
}

console.log(randomString(10));

// =======================================================
// 21. Fixed Length Subsets
// =======================================================
function getSubsets(arr, size) {
    const result = [];

    function helper(start, subset) {
        if (subset.length === size) {
            result.push([...subset]);
            return;
        }

        for (let i = start; i < arr.length; i++) {
            subset.push(arr[i]);
            helper(i + 1, subset);
            subset.pop();
        }
    }

    helper(0, []);

    return result;
}

console.log(getSubsets([1, 2, 3], 2));

// =======================================================
// 22. Count Specific Letter
// =======================================================
function countLetter(str, letter) {
    return str.split('').filter(ch => ch === letter).length;
}

console.log(countLetter("microsoft.com", "o"));

// =======================================================
// 23. First Non-Repeated Character
// =======================================================
function firstNonRepeated(str) {
    for (const char of str) {
        if (str.indexOf(char) === str.lastIndexOf(char)) {
            return char;
        }
    }

    return null;
}

console.log(firstNonRepeated("abacddbec"));

// =======================================================
// 24. Bubble Sort Descending
// =======================================================
function bubbleSort(arr) {
    const result = [...arr];

    for (let i = 0; i < result.length - 1; i++) {
        for (let j = 0; j < result.length - 1 - i; j++) {
            if (result[j] < result[j + 1]) {
                [result[j], result[j + 1]] =
                    [result[j + 1], result[j]];
            }
        }
    }

    return result;
}

console.log(
    bubbleSort([
        12, 345, 4, 546, 122, 84, 98,
        64, 9, 1, 3223, 455, 23, 234, 213
    ])
);

// =======================================================
// 25. Longest Country Name
// =======================================================
function longestCountryName(countries) {
    return countries.reduce((longest, country) =>
        country.length > longest.length ? country : longest
    );
}

console.log(
    longestCountryName([
        "Australia",
        "Germany",
        "United States of America"
    ])
);

// =======================================================
// 26. Longest Substring Without Repeating Characters
// =======================================================
function longestUniqueSubstring(str) {
    let start = 0;
    let longest = '';
    const seen = new Map();

    for (let end = 0; end < str.length; end++) {
        const char = str[end];

        if (seen.has(char) && seen.get(char) >= start) {
            start = seen.get(char) + 1;
        }

        seen.set(char, end);

        const current = str.slice(start, end + 1);

        if (current.length > longest.length) {
            longest = current;
        }
    }

    return longest;
}

console.log(longestUniqueSubstring("abcabcbb"));

// =======================================================
// 27. Longest Palindrome
// =======================================================
function longestPalindrome(str) {
    let longest = '';

    function expand(left, right) {
        while (
            left >= 0 &&
            right < str.length &&
            str[left] === str[right]
        ) {
            left--;
            right++;
        }

        return str.slice(left + 1, right);
    }

    for (let i = 0; i < str.length; i++) {
        const odd = expand(i, i);
        const even = expand(i, i + 1);

        if (odd.length > longest.length) longest = odd;
        if (even.length > longest.length) longest = even;
    }

    return longest;
}

console.log(longestPalindrome("bananas")); // anana

// =======================================================
// 28. Pass Function as Parameter
// =======================================================
function greet(name) {
    return `Hello ${name}`;
}

function executeFunction(fn, value) {
    return fn(value);
}

console.log(executeFunction(greet, "John"));

// =======================================================
// 29. Get Function Name
// =======================================================
function sampleFunction() {}

function getFunctionName(fn) {
    return fn.name;
}

console.log(getFunctionName(sampleFunction));