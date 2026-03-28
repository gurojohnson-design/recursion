import { fib, fibRecursive } from "./fib";

describe('fib', () => {
    test.skip('will it return any number', () => {
        expect(fib(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    })
})


describe('fibRecursive', () => {
    test('will it return any number', () => {
        expect(fibRecursive(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    })
})





/*
npm run test

describe('//write your testing in here', () => {
    test('describe test', () => {
        //write the test with expect(fib()).toBe(whatever it should be)
    });
    
})


*/