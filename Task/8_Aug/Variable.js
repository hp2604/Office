var i=10;
console.log(i);
var i=11;
if (true) {
    var blockVar = "I am not block scoped";
}
console.log(blockVar); 
console.log(b);
var b=10;

// let - block level, not hoisting issue,no redeclared

/* Block Level */ 
if (true) {
    let x = 10;
    console.log(x);
}
console.log(x);


/* Hoisting  */
console.log(y); 
let y = 20;

//Redecleared
let c=10;
//let c=20;


// const - block level , no reassign  , value at declared.

// block level
if (true) {
    const x = 10;
    console.log(x); 
}
console.log(x); 

// No reassignm
const d=10;
d=19;

//vaule at declared.
//const e;

// global variable - kis function ya block me nhi hoga. in short  kisi {} me nhi hoga.
let g1=26;
var g2=14;
const g3=26;

function showGlobal()
{
    console.log(g1);
    console.log(g2);
    console.log(g3);
}
showGlobal();

// function scope 
function scope()
{
    let f1=10;
    var f2=11;
    const f3=12;
    console.log(f1);
    console.log(f2);
    console.log(f3);
}
scope();
// NOOTE : var, let and const tino function scope me same properties show krte h access k time .

// Block Level
{
    let f1=10;
    var f2=11;
    const f3=12;
    console.log(f1);
    console.log(f2);
    console.log(f3);
}
 console.log(f2);
 // let and const bhr use nhi kr sakte h isliye vo error defa.

 //function
 // function
function add(num1 ,num2)
{
    return num1+num2;
}
console.log(add(3,4));

// function expression
let sub=function(num1, num2)
{
    return num1-num2;
}
console.log(sub(10,3));

// Function without name 
let add2=function(num1,num2){
    return num2+num1;
}
console.log(add2(10,5));

// Arrow Function
let sub1=(num1,num2)=>{
    return num1 -num2;
}
 console.log(sub1(10,5));


// call back function 
function hey(name,callback)
{
    console.log('Hello '+ name);
    callback();
}
function sayBye()
{
    console.log(`Good Bye `);
}
hey("Harsh",sayBye);

//Immediately Invoked Function Expression (IIFE)
(function(){
    console.log("hello");
    
})();

// set Time Out 
/* ek global function h jo process ko stop krta h kuuch time k liye . Isk a parameter ek function hota h or millsecond me time . yeh js ko asy bnti h . */
function wish()
{
    setTimeout(hello,5000);
    console.log("end");
}
function hello(){
    console.log("Hello");
}
wish();