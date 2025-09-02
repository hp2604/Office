function decimalToBinary(decimalNumber) {
  return decimalNumber.toString(2); 
}

let num1 = 10;
let binary1 = decimalToBinary(num1);
console.log(`The binary representation of ${num1} is: ${binary1}`); 

let num2 = 58;
let binary2 = decimalToBinary(num2);
console.log(`The binary representation of ${num2} is: ${binary2}`); 

let num3 = 0;
let binary3 = decimalToBinary(num3);
console.log(`The binary representation of ${num3} is: ${binary3}`); 