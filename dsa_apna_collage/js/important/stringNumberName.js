/**
 * @param {number} num
 * @return {string}
 */
var numberToWords = function(num) {
    const ones = [
        "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
        "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
        "Sixteen", "Seventeen", "Eighteen", "Nineteen"
    ];

    const tens = [
        "", "", "Twenty", "Thirty", "Forty", "Fifty",
        "Sixty", "Seventy", "Eighty", "Ninety"
    ];

    if (num === 0) return "Zero";

    function belowThousand(n) {
        let str = "";

        if (n >= 100) {
            str += ones[Math.floor(n / 100)] + " Hundred ";
            n %= 100;
        }

        if (n >= 20) {
            str += tens[Math.floor(n / 10)] + " ";
            n %= 10;
        }

        if (n > 0) {
            str += ones[n] + " ";
        }

        return str;
    }

    let result = "";

    // Billion
    if (num >= 1000000000) {
        result += belowThousand(Math.floor(num / 1000000000)) + "Billion ";
        num %= 1000000000;
    }

    // Million
    if (num >= 1000000) {
        result += belowThousand(Math.floor(num / 1000000)) + "Million ";
        num %= 1000000;
    }

    // Thousand
    if (num >= 1000) {
        result += belowThousand(Math.floor(num / 1000)) + "Thousand ";
        num %= 1000;
    }

    // Remaining
    result += belowThousand(num);

    return result.trim();
};