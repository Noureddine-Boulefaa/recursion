/**
 * Helper function to merge two sorted arrays into a single sorted array.
 * 
 * @param {number[]} left - Left sorted array.
 * @param {number[]} right - Right sorted array.
 * @returns {number[]} Combined sorted array.
 */
function merge(left, right) {
  const result = [];
  let leftIndex = 0;
  let rightIndex = 0;

  // Compare elements from both halves and push the smaller one
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] < right[rightIndex]) {
      result.push(left[leftIndex]);
      leftIndex++;
    } else {
      result.push(right[rightIndex]);
      rightIndex++;
    }
  }

  // Concatenate any remaining elements from both arrays
  return result
    .concat(left.slice(leftIndex))
    .concat(right.slice(rightIndex));
}

/**
 * Sorts an array using the recursive Merge Sort algorithm.
 * 
 * @param {number[]} array - Unsorted array of numbers.
 * @returns {number[]} Sorted array.
 */
export function mergeSort(array) {
  // Base Case: Arrays with 0 or 1 element are already sorted
  if (array.length <= 1) {
    return array;
  }

  // Divide Step: Find the middle index and split the array
  const mid = Math.floor(array.length / 2);
  const leftHalf = array.slice(0, mid);
  const rightHalf = array.slice(mid);

  // Conquer & Combine Step: Recursively sort both halves and merge them
  return merge(mergeSort(leftHalf), mergeSort(rightHalf));
}

// --- Driver / Test Code (The Odin Project Assignment Examples) ---
console.log("=== Testing Merge Sort ===");
console.log("mergeSort([])                     =>", mergeSort([])); 
// Expected: []

console.log("mergeSort([73])                   =>", mergeSort([73])); 
// Expected: [73]

console.log("mergeSort([1, 2, 3, 4, 5])        =>", mergeSort([1, 2, 3, 4, 5])); 
// Expected: [1, 2, 3, 4, 5]

console.log("mergeSort([3, 2, 1, 13, 8, 5, 0, 1]) =>", mergeSort([3, 2, 1, 13, 8, 5, 0, 1])); 
// Expected: [0, 1, 1, 2, 3, 5, 8, 13]

console.log("mergeSort([105, 79, 100, 110])    =>", mergeSort([105, 79, 100, 110])); 
// Expected: [79, 100, 105, 110]