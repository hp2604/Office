function maxProduct(arr) {
    let n = arr.length;
    
    arr.sort((a, b) => a - b);

    return Math.max(arr[0] * arr[1] * arr[n - 1],
                    arr[n - 1] * arr[n - 2] * arr[n - 3]);
}

let arr = [-10, -3, 5, 6, -20]; 
let max = maxProduct(arr);
console.log(max);