//memory exceution phase 
console.log(userName);

//global Scope
var userName='Harsh' 
let age=23
const year=2003;

console.log(userName);
console.log(age);
console.log(year);

function Parent(){
    // detail local Scope
    const details=12;
    console.log('UserName' ,userName);
    console.log('Age',age);
    console.log('Year',year);

    // block Level
    let parentName='ParentName';
    var parentClass=1;
    function child(){
        //local Scope for ChildName
        const childName='Child';
        console.log(childName);
        console.log(parentName);
        console.log(parentClass);
    }
}
//  Error in access
//  console.log(parentClass);
