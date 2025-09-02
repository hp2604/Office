function avg(arr) {
  return (arr.reduce((ac, cur) =>ac+cur,0))/arr.length;
            
}

console.log(Math.floor(avg([7,3,8])));