function sum(num)
{
    let sum =0; 
    while(num>0)
    {
        let rem=num%10;
        sum=sum+rem;
        num=Math.floor(num/10);
    }
    return sum;
}

let n=parseInt(prompt('Enter the Number : '));
console.log(`Sum of Given number is ${sum(n)}`);