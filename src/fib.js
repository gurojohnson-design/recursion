// iterative function
export function fib(n) {
    let fibArray = [0];

    if (!Number.isInteger(n) || n === null || n === undefined) {
        return undefined;
    }
    for (let i = 1; i < n; i++) {
        if (i == 1 || i == 2) {
            fibArray.push(1);
        } else if (i > 1) {
            fibArray.push((fibArray[i - 1] + fibArray[i - 2]));
        }
    }
    return fibArray;
};


// recursive function

export function fibRecursive(n) {
    if (n == 1) {
        return [0];
    }
    if (n == 2) {
        return [0, 1];
    }

    const prevArr = fibRecursive(n - 1);
    prevArr.push((prevArr[prevArr.length - 1] + prevArr[prevArr.length - 2]));

    return prevArr;
}

/* Base case 1:    when n = 1, return [0]
Base case 2:    when n = 2, return [0, 1]
Assume:         fibonacci(n-1) already returns the correct array up to that point
My job:         grab the last two numbers of that array, sum them, and push the result

*/