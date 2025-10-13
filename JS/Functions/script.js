// Function Defination
// Agar Function k declare k time jo round bracket me h vo parameter hota h .
//  Or jo calling k time pass krte h vo argument hota h 

function show(name){
    // function body 
    console.log(`hello ${name || 'user'}`);
}

// function show(){
//     console.log("Demo");
//      show("harsh");
//     function show(){
//         console.log('child');
//     }  
// }

// By default function ka return type undefined hota h.
const value=show(); // By default argument undefined lega
console.log(value); // Output: undefined

// function calling
show('Harsh');


function add(a,b){
    console.log(typeof(a));
    return a+b;
}
// Function return value
const result=add(add(2+3,5), add(5,5)); 
console.log(result); // Output : 20

// Higher Order Function : Ase Function jo Function as Parameter le, return Function kre . 
//Higher Order Function with outer function as callback
function display(a){
    console.log(a);
    console.log("In Display function");
    console.log(a());
}

function b(){
   return "B Function";
}

display(b);

//Anonyms Function : Ase Function Jinka name nhi hota h
// Higher Order Function with anonyms Function as Callback
function Show(para){
    console.log('Calling Para function ')
    para();
}
Show(function(){console.log('Anonyms Function ')})
console.log(typeof(Show));
Show.age=12;


// Function with closure

// Closure Mtlb vo values jo function execute hone k baad b store rahe . Yeh Parent Function k variable ko inner function  me use krte h tb hota h.
function parent(){
    const a=10;
    const b=20;
    function child()
    {
        console.log(a,b);
    }
    return child;
}
const close=parent();
console.log(close);

