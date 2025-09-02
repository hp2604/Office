let str = "abbcccdd";
let res = null;
for (let char of str) {
    if (
        str.indexOf(char)===str.lastIndexOf(char)
    ) {
        res = char;
        break;
    }
}
console.log("Input: " + str);
console.log("Non-repeating character: " + res);