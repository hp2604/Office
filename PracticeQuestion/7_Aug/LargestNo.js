function greatest(arr)
{
    let great=arr[0];
    for(let i=1;i<arr.length;i++)
    {
        if(arr[i]>great)
        {
            great=arr[i];
        }

    }
    return great;
}

let size=parseInt(prompt("Enter size of array : "));
let a=[];

for(let i=0;i<size;i++)
{
    let element =parseInt(prompt(`Enter the ${i+1} element : `));
    a[i]=element;
}
let g=greatest(a);
console.log(`Greatest Element is ${g}`);
