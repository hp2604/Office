function prime(num)
{
    for(let i=2;i<num-1;i++)
    {
        if(num%i==0)
        {
            return false;
        }
    }
    return true;
}
let n=parseInt(prompt('Enter the Number  : '));
if(prime(n))
{
    console.log('Prime Number ');
}
else
{
    console.log("Not Prime Number");
}