function getStringLengthWhile(str) {
  let count = 0;
  while (str[count] !== undefined) {
    count++;
  }
  return count;
}

const myStringWhile = "Hello World!";
const lengthWhile = getStringLengthWhile(myStringWhile);
console.log(lengthWhile); 