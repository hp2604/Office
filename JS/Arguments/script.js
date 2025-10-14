// User defined Print function 
function print(agrs){
    console.log(agrs);
}

// Function with zero parameter
function add(){
    // type of Agruments  Output: object
    console.log(typeof(arguments));
    console.log('In add function');
    let sum=0;
    for(let i=0;i<arguments.length;i++){
        sum=sum+arguments[i];
    }
    return sum;
}

// Function call . Function Call Normally
const result=add(2,3,4,5,6,7,8);
console.log(result);

// Arguments with Anonyous Function 
const mult=function(){
    let mul=1;
    for(let i=0;i<arguments.length;i++){
        mul=mul*arguments[i];
    }
    return mul;
}
print(mult(2,3,4,5));


// Not work with Arrow Function
// const show=()=>{
//     console.log(arguments);
// }
// show() // Output : Arguments are not defined