
function linearSearch(arr, target) {
 
  for (let i = 0; i < arr.length; i++) {

    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}


const numbers = [3, 1, 4, 1, 5, 9, 2, 6];
const target1 = 5;
const target2 = 7;

const index1 = linearSearch(numbers, target1);
console.log(`Index of ${target1}: ${index1}`); 
