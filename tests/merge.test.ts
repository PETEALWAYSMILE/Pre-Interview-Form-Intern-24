import { merge } from '../src/merge';

describe('merge', () => {
  describe('normal cases', () => {
    it('merges three sorted arrays with interleaved values in ascending order', () => {
      const c1 = [1, 4, 7, 10];
      const c2 = [2, 5, 8, 11];
      const c3 = [12, 9, 6, 3, 0];

      expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    });

    it('merges non-overlapping ranges regardless of which array holds the smallest values', () => {
      expect(merge([1, 2, 3], [4, 5, 6], [9, 8, 7])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      expect(merge([7, 8, 9], [4, 5, 6], [3, 2, 1])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      expect(merge([4, 5, 6], [1, 2, 3], [9, 8, 7])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });
  });

  describe('empty arrays', () => {
    it('returns an empty array when all three inputs are empty', () => {
      expect(merge([], [], [])).toEqual([]);
    });

    it('handles one empty array', () => {
      expect(merge([], [1, 3, 5], [6, 4, 2])).toEqual([1, 2, 3, 4, 5, 6]);
      expect(merge([1, 3, 5], [], [6, 4, 2])).toEqual([1, 2, 3, 4, 5, 6]);
      expect(merge([1, 3, 5], [2, 4, 6], [])).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it('handles two empty arrays', () => {
      expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
      expect(merge([], [4, 5, 6], [])).toEqual([4, 5, 6]);
      expect(merge([], [], [9, 7, 5])).toEqual([5, 7, 9]);
    });
  });

  describe('arrays of different lengths', () => {
    it('merges arrays with vastly different sizes', () => {
      const c1 = [1];
      const c2 = [2, 3, 4, 5, 6, 7, 8];
      const c3 = [10, 9];

      expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    it('handles when collection_3 is much longer than collection_1 and collection_2', () => {
      const c1 = [5, 15];
      const c2 = [10];
      const c3 = [25, 20, 18, 12, 8, 4, 2, 0];

      expect(merge(c1, c2, c3)).toEqual([0, 2, 4, 5, 8, 10, 12, 15, 18, 20, 25]);
    });
  });

  describe('duplicate values', () => {
    it('preserves duplicates within the same array and across all three arrays', () => {
      const c1 = [1, 2, 2, 5];
      const c2 = [2, 3, 5, 5];
      const c3 = [5, 3, 2, 1, 1];

      expect(merge(c1, c2, c3)).toEqual([1, 1, 1, 2, 2, 2, 2, 3, 3, 5, 5, 5, 5]);
    });

    it('handles arrays containing only identical values', () => {
      expect(merge([7, 7], [7], [7, 7, 7])).toEqual([7, 7, 7, 7, 7, 7]);
    });
  });

  describe('single-element arrays', () => {
    it('merges three single-element arrays in all relative orderings', () => {
      expect(merge([1], [2], [3])).toEqual([1, 2, 3]);
      expect(merge([3], [1], [2])).toEqual([1, 2, 3]);
      expect(merge([2], [3], [1])).toEqual([1, 2, 3]);
    });

    it('merges a single element with empty arrays', () => {
      expect(merge([42], [], [])).toEqual([42]);
      expect(merge([], [42], [])).toEqual([42]);
      expect(merge([], [], [42])).toEqual([42]);
    });
  });

  describe('zeros, floats, and large / boundary numbers', () => {
    it('handles zeros correctly', () => {
      expect(merge([0, 0], [0], [0, 0])).toEqual([0, 0, 0, 0, 0]);
      expect(merge([-1, 0, 1], [0, 2], [3, 0, -2])).toEqual([-2, -1, 0, 0, 0, 1, 2, 3]);
    });

    it('handles floating-point numbers', () => {
      const c1 = [-1.5, 0.25, 3.14];
      const c2 = [0.1, 2.718];
      const c3 = [4.5, 0.25, -0.5];

      expect(merge(c1, c2, c3)).toEqual([-1.5, -0.5, 0.1, 0.25, 0.25, 2.718, 3.14, 4.5]);
    });

    it('handles very large and very small safe integers and Infinity', () => {
      const c1 = [Number.MIN_SAFE_INTEGER, 0, Number.MAX_SAFE_INTEGER];
      const c2 = [-Infinity, 1_000_000_000, Infinity];
      const c3 = [Infinity, Number.MAX_SAFE_INTEGER, -1_000_000_000, -Infinity];

      expect(merge(c1, c2, c3)).toEqual([
        -Infinity,
        -Infinity,
        Number.MIN_SAFE_INTEGER,
        -1_000_000_000,
        0,
        1_000_000_000,
        Number.MAX_SAFE_INTEGER,
        Number.MAX_SAFE_INTEGER,
        Infinity,
        Infinity,
      ]);
    });
  });

  describe('negative numbers', () => {
    it('merges arrays containing only negative numbers', () => {
      const c1 = [-100, -50, -10];
      const c2 = [-75, -25, -5];
      const c3 = [-1, -20, -60, -120];

      expect(merge(c1, c2, c3)).toEqual([-120, -100, -75, -60, -50, -25, -20, -10, -5, -1]);
    });

    it('merges mixed negative and positive numbers', () => {
      const c1 = [-10, -3, 4, 9];
      const c2 = [-5, 0, 7];
      const c3 = [12, 2, -1, -8];

      expect(merge(c1, c2, c3)).toEqual([-10, -8, -5, -3, -1, 0, 2, 4, 7, 9, 12]);
    });
  });

  describe('immutability', () => {
    it('does not mutate any of the input arrays and returns a new array instance', () => {
      const c1 = [1, 4, 7];
      const c2 = [2, 5, 8];
      const c3 = [9, 6, 3];

      const c1Snapshot = [...c1];
      const c2Snapshot = [...c2];
      const c3Snapshot = [...c3];

      const result = merge(c1, c2, c3);

      expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      expect(c1).toEqual(c1Snapshot);
      expect(c2).toEqual(c2Snapshot);
      expect(c3).toEqual(c3Snapshot);
      expect(result).not.toBe(c1);
      expect(result).not.toBe(c2);
      expect(result).not.toBe(c3);
    });

    it('succeeds even when input arrays are frozen', () => {
      const c1 = Object.freeze([1, 3]) as number[];
      const c2 = Object.freeze([2, 4]) as number[];
      const c3 = Object.freeze([6, 5]) as number[];

      expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6]);
    });
  });
});
