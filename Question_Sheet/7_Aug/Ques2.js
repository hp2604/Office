function fact(num)
{
    if(num==1 || num<=2)
    { return num;
    }
    let f=2;
    for(let i=3;i<=num;i++ )
    {
        f=f*i;
    }
    return f;
}
let n=parseInt(prompt("Enter the Number "));
console.log(fact(n));
