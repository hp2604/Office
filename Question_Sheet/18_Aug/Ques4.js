function findMissingNumber(arr, n) {
  const totalSum = (n * (n + 1)) / 2; 
  const arraySum = arr.reduce((sum, num) => sum + num, 0); 
  return totalSum - arraySum; 
}

const arr = [1, 2, 4, 5]; 
const n = 5; 
console.log(findMissingNumber(arr, n)); 
