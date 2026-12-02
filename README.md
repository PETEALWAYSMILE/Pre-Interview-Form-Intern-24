# Pre-Interview-Form-Intern-24

A TypeScript implementation of an optimal three-pointer merge algorithm with Jest unit tests.

## Problem Statement

Implement a function with the following signature:

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

- `collection_1` and `collection_2` are already sorted in **ascending** order (`min` to `max`).
- `collection_3` is already sorted in **descending** order (`max` to `min`).
- Return a **new array** containing all elements sorted in **ascending** order.
- **Constraints**:
  - Do **not** use any built-in `.sort()` method or external sorting library.
  - Do **not** mutate or reverse any of the input arrays.
  - Written in strict TypeScript (`strict: true`, no `any`).

## Algorithm & Complexity

The `merge` function in `src/merge.ts` uses a **three-pointer linear scan**:

1. `i` starts at `0` and moves forward through `collection_1` (`0 -> n1 - 1`).
2. `j` starts at `0` and moves forward through `collection_2` (`0 -> n2 - 1`).
3. `k` starts at `collection_3.length - 1` and moves backward through `collection_3` (`n3 - 1 -> 0`), reading its elements in ascending order without reversing or mutating `collection_3`.

At each iteration, the algorithm compares the current candidate values from the active pointers using explicit bounds checks (avoiding sentinel values so `±Infinity` is handled accurately), appends the smallest value to `result`, and advances only that pointer.

| Metric | Complexity | Notes |
| --- | --- | --- |
| **Time** | $O(n_1 + n_2 + n_3)$ | Each element across all three arrays is visited and placed once. |
| **Space** | $O(n_1 + n_2 + n_3)$ | Output array size; $O(1)$ auxiliary working memory. |

## Project Structure

```text
.
├── jest.config.js       # Jest configuration with ts-jest
├── package.json         # Project metadata, scripts, and devDependencies
├── tsconfig.json        # Strict TypeScript compiler configuration
├── src/
│   ├── merge.ts         # Exported three-pointer merge() implementation
│   └── index.ts         # Runnable example demonstrating merge()
├── tests/
│   └── merge.test.ts    # Comprehensive Jest unit test suite
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- `npm`

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Example

```bash
npm start
```

### 3. Run Unit Tests

```bash
npm test
```

To run tests with a coverage report:

```bash
npm run test:coverage
```

### 4. Build TypeScript

```bash
npm run build
```

Compiled JavaScript output is emitted to `dist/`.
