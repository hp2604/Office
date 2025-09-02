function fib(num)
{
    let first=0; let second =1;let result;let final='';
    if(num==1)
    {
        console.log(first);
        return ;
    }
    else if( num==2)
    {
        console.log(`${first}, ${second}`);
        return;
    }
    final=final+first+second;
    for(let i=3;i<=num;i++)
    {
        result=first+second;
        final=final+result;
        first=second;
        second=result;

    }
    console.log(final);
}
let n=parseInt(prompt("Enter the Number "));
fib(n);
