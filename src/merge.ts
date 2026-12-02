/**
 * Merges three pre-sorted numeric arrays into a single new array sorted in ascending order.
 *
 * Preconditions:
 * - `collection_1` is sorted in ascending order (min to max).
 * - `collection_2` is sorted in ascending order (min to max).
 * - `collection_3` is sorted in descending order (max to min).
 *
 * Algorithm:
 * Uses an optimal three-pointer linear scan:
 * - Pointer `i` traverses `collection_1` from start to end.
 * - Pointer `j` traverses `collection_2` from start to end.
 * - Pointer `k` traverses `collection_3` from end to start (ascending order without reversing).
 *
 * Complexity:
 * - Time: O(n1 + n2 + n3)
 * - Space: O(n1 + n2 + n3) for the returned array, O(1) auxiliary space.
 *
 * None of the input arrays are mutated.
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  const n1 = collection_1.length;
  const n2 = collection_2.length;
  const result: number[] = [];

  let i = 0;
  let j = 0;
  let k = collection_3.length - 1;

  while (i < n1 || j < n2 || k >= 0) {
    let nextValue: number;
    let source: 1 | 2 | 3;

    if (i < n1) {
      nextValue = collection_1[i];
      source = 1;
    } else if (j < n2) {
      nextValue = collection_2[j];
      source = 2;
    } else {
      nextValue = collection_3[k];
      source = 3;
    }

    if (j < n2 && source !== 2 && collection_2[j] < nextValue) {
      nextValue = collection_2[j];
      source = 2;
    }

    if (k >= 0 && source !== 3 && collection_3[k] < nextValue) {
      nextValue = collection_3[k];
      source = 3;
    }

    result.push(nextValue);

    if (source === 1) {
      i++;
    } else if (source === 2) {
      j++;
    } else {
      k--;
    }
  }

  return result;
}
