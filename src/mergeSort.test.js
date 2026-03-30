import { mergeSort } from "./mergeSort";

describe('mergeSort', () => {
    test('works on array.length = 1', () => {
        expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    })
})