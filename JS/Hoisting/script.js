// Hoisitng of Variable 

//vaiavble using var
console.log(userName);  
// Output : undefined
// Reason : kyo ki memory Execution me Memory me var ko undefined milta h. 
var userName='Harsh';  


// variable using Let
console.log(age);
// Output : Error cant use before initialise.
// Reason : memory exceution phase me Let ko Temporal Zone me rehta h . Or yeh zone ensure krta h ki agr let ya const isme h or use ho rhe h to error show krna h.  
 let age=21;


 // variable using const 
console.log(year);
// Output : Error cant use before initialise.
// Reason : memory exceution phase me const ko Temporal Zone me rehta h . Or yeh zone ensure krta h ki agr let ya const isme h or use ho rhe h to error show krna h.  
 let year=2003;


 // Hoisting of Function 

 show();
 function show(){
    console.log(userName,year,age);
 }
 //Output :Function call normally hoga . Kyo ki function ka pura code memory excution me hi alot ho jata h.

show1();
 const show1=function(){
    console.log(userName);
 }
 // Output: Error show1 is not function
 // Reason : Kyo ki during memory exceution show ko vo ek nomral const mane ga or usme undefine rahega . Code Exceution phase me vo function bnne ga.

