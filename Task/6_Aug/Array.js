
let arr=[10,20,30,40,50,60];
console.log(arr);

//Update length 
arr[6]=70;
console.log(arr);
console.log(arr.length)

//undefine when fetch array un present element
console.log(arr[8])

// at method
console.log(arr.at(2));
console.log(arr.at(5))

//concat method
let arr2=[70,80,90,100]
let arr3=arr.concat(arr2);
console.log(arr3);

arr[7]=80;
console.log(arr3)

console.log(arr3.concat('1','2'))

const letters = ["a", "b", "c"];

const alphaNumeric = letters.concat(1,[2, 3]);

console.log(alphaNumeric);

//every method
let greater=(item)=>item>40;
console.log(arr3.every(greater));

//fill method
arr3.fill(70.1,7,8)
console.log(arr3)

let large=(item)=>{
    if(item %40 ==0)
    {
        return item;
    }
}

//filter function
let arr4=arr3.filter(large);
console.log(arr4)
arr3[7]=80;

//map method
let arr5=arr3.map(large);
console.log(arr5)

// Join function
let arr9=["Harsh","Prajapati"];
console.log(arr9.join('-'));

//pop function
console.log(arr3);
console.log(arr3.pop());
console.log(arr3);


//push function
arr3.push(80);
console.log(arr3)

//reverse function
console.log("Original Array");
console.log(arr);
console.log("After reverse");
console.log(arr.reverse());

// shift function 
console.log("Original array" )
console.log(arr);
console.log(arr.shift());
console.log('After shift ');
console.log(arr)

// Slice Function
console.log("Original Array")
console.log(arr);
console.log("After Slice")
console.log(arr.slice(1));

//sort function
const array = [1, 30, 4, 21, 100000];
console.log("Original Array")
console.log(array)
console.log("After sort ")
array.sort()
console.log(array)

//splice funtion
const months = ["Jan", "March", "April", "June"];
months.splice(0,2,"Feb");
console.log(months)

// Array Comp with other values
let a1=[];
let a2=[2];
console.log(a2=='2');
console.log(a2==2);

let a13=[2];
let a14=[2];

console.log(a1==a2)
//False because in a13 and a14 are object and of same type so in js object reference in js are compared.
