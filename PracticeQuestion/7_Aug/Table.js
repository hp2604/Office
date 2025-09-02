function table(num)
{
    for(let i=1;i<=10;i++)
    {
        console.log(`${num} x ${i} = ${num*i}`);
    }
}
let ch;
do{
    let n=parseInt(prompt("Enter the number : "));
    table(n);
    ch=prompt("Do you want continue? y/n : ");

}while(ch=='y');