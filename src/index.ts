import { merge } from './merge';

const collection_1: number[] = [1, 4, 7, 10];
const collection_2: number[] = [2, 5, 8, 11];
const collection_3: number[] = [12, 9, 6, 3, 0];

const merged: number[] = merge(collection_1, collection_2, collection_3);

console.log('collection_1 (asc) :', collection_1);
console.log('collection_2 (asc) :', collection_2);
console.log('collection_3 (desc):', collection_3);
console.log('merged       (asc) :', merged);
