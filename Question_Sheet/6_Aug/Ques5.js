let num1=parseInt(prompt("Enter the First Number "));
let num2=parseInt(prompt("Enter the Second Number "));
let num3=parseInt(prompt("Enter the Third Number "));
if(num1>num2 && num1>num3)
{
    console.log(`Largest number is ${num1}`);
}
else if(num2>num1 && num2>num3)
{
        console.log(`Largest number is ${num2}`);

}
else{       
     console.log(`Largest number is ${num3}`);

}
