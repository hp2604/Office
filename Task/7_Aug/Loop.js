//for loop with let 
for(let i=0;i<5;i++)
{
    console.log(i);
}

//for loop with var . global access if loop not in function
for(let i=0;i<5;i++)
{
    console.log(i);
}

// declaration outside loop
let i=0;
for(;i<5;i++)

{
    console.log(j)
    
}

// without condition
for(;;i++)
{
    if(i==5)
    {
        break;
    }
    console.log(i);
}

// without after
for(;;)
{
    if(i==5)
    {
        break;
    }
    console.log(i);
    i++;
}

/* difference b/w while and for
  for =fixed number of steps chalta h
  while = fixed number pr nhi chalta h*/
  
  //while loop start
  i=0;
  while(i<5)
  {
    console.log(i);
    i++;
  }

//Agar afterout nhi hoga to for and while loop infinity me atak jay ga.

//do while loop
/* yeh loop soecial loop h kyo ki yeh bar to chalta hi h agar condition false hi kyo na ho.*/


let j = 0;
do {
  console.log(j);
  j++;
} while (j < 1);


// for in loop
/* yeh loop object ki string property ko fetch krta h . or object pr hi lgta h .*/
//in operator h jo true ya false deta h property check r k object me
let person={
    name : "harsh",
    age: 20
}
for (let p in person)
{
    console.log(p);
}

// Agar hum array me for in lgte h toh index dega element nhi . array me index uski property hoti h.
let arr=[10,20,30,40,50];
for(let element in arr)
{
    console.log(element);
}

// Modify array using for in loop
for(let element in arr)
{
    arr[element]="Dev";
    
}
console.log(arr);

//Access element of Array using for in loop
for(let element in arr)
{
    console.log(arr[element]);
    
}

// for of loop
/* yeh loop sequence of value of  iterator object  pr lgta h.
itertor object means instance of bulit in array , string,Map, set and NodelIST */

let arr1=[10,20,30,40,50,60];
for(let element of arr1)
{
    console.log(element);
    
}

// Note har bar new varibale bnne ga so loop me reassign se kuch change nhi hoga.

const iterable = [10, 20, 30];

for (let value of iterable) {
  value += 1;
  console.log(value);
}
/* output 11 21  31 */

// String iterator using for of
let user ='Harsh Prajapati';
for(let word of user )
{
    console.log(word);
}
/* Error undefined
for(let word of names )
{
    console.log(word);
}
*/

// Control Statement 
// break : Curent statement ko break kr dega or label statement pr jump krne me use hota h.
for(let i=0;i<5;i++)
{
    console.log(`value of i is ${i}`);
    for(let j=1;j<5;j++)
    {
        if(j==3)
        {
            break;
        }
        console.log(`Value of j is ${j}`);
    }
}
// break jis loop me hoga vhi wala loop terminate kre ga.

