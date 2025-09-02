function countWords(str) {
  const trimmedStr = str.trim();

  if (trimmedStr === "") {
    return 0;
  }
  const wordsArray = trimmedStr.split(/\s+/);
  return wordsArray.length;
}

const text1 = "Hello, this is a sample string.";
console.log(`"${text1}" has ${countWords(text1)} words.`); 