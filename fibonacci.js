/**
 * Generates an array of Fibonacci numbers iteratively.
 * 
 * @param {number} n - The length of the Fibonacci sequence to generate.
 * @returns {number[]} Array containing 'n' Fibonacci numbers.
 */
export function fibs(n) {
  // Handle edge cases
  if (n <= 0) return [];
  if (n === 1) return [0];

  // Base starting sequence for n >= 2
  const result = [0, 1];

  // Iteratively compute and push the next Fibonacci numbers
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result;
}

/**
 * Generates an array of Fibonacci numbers recursively.
 * 
 * @param {number} n - The length of the Fibonacci sequence to generate.
 * @returns {number[]} Array containing 'n' Fibonacci numbers.
 */
export function fibsRec(n) {
  // Required log to show the recursive execution count
  console.log("This was printed recursively");

  // Base Cases
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  // Recursive Step: Get the sequence for (n - 1)
  const array = fibsRec(n - 1);

  // Compute the next Fibonacci number and push it to the array
  const nextFib = array[array.length - 1] + array[array.length - 2];
  array.push(nextFib);

  return array;
}

// --- Driver / Test Code ---
console.log("=== Testing Iterative Fibonacci (fibs) ===");
console.log("fibs(8):", fibs(8)); // Expected: [0, 1, 1, 2, 3, 5, 8, 13]
console.log("fibs(1):", fibs(1)); // Expected: [0]
console.log("fibs(0):", fibs(0)); // Expected: []

console.log("\n=== Testing Recursive Fibonacci (fibsRec) ===");
console.log("fibsRec(8):", fibsRec(8)); 
// Prints "This was printed recursively" 7 times
// Expected output: [0, 1, 1, 2, 3, 5, 8, 13]