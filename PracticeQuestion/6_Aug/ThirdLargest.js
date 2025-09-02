let arr=[10,35,32,36,34,8,9];
let firstlar=arr[0];
let secondlar=arr[0];
let thirdlar=arr[0];

for(let i=1;i<arr.length;i++)
{
    if(arr[i]>firstlar)
    {
        secondlar=firstlar;
        firstlar=arr[i];
    }
    else if(secondlar>arr[i] && arr[i]>thirdlar)
    {
        thirdlar=arr[i];
    }


}
console.log(thirdlar);