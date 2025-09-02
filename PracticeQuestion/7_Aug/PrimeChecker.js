function divide(num)
{
    for(let i=2;i<=num-1;i++)
    {
        if(num%i==0)
        {
            return false;
        }

    }
    return true;
}

let no=parseInt(prompt("Enter the Number "));
let i=4;
while(i<no)
{
    if(divide(i))
   { 

    console.log(i);
   }
    i++;
}
