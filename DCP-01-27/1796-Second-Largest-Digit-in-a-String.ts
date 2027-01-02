function secondHighest(s: string): number {
    let largest = -1;
    let secondLargest = -1;

    for (const char of s) {
        if (/\d/.test(char)) {
            const digit = Number(char);

            if (digit > largest) {
                secondLargest = largest;
                largest = digit;
            } else if (digit < largest && digit > secondLargest) {
                secondLargest = digit;
            }
        }
    }

    return secondLargest;
};