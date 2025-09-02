function swap(num1,num2)
{
    num1=num1+num2;
    num2=num1-num2;
    num1=num1-num2;
    console.log(`swap number are ${num1} ${num2}`)
}

let n1=parseInt(prompt("Enter the First Number"));
let n2=parseInt(prompt('Enter the Second Number'));
swap(n1,n2);