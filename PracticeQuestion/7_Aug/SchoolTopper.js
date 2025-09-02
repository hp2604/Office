// student object
function student(names,grades,cl ){
    this.names=names;
    this.grades=grades;
    this.cl=cl; 
}
// array of total student 
let ts=[];

//total number of students
let total=parseInt(prompt("Enter the total number of student : "));
for(let i=0;i<total;i++)
{
    let names =prompt("Enter the name : ");
    let grades=parseInt(prompt('Enter the Number : '));
    let cl=prompt("Enter the class : ");
    let st=new student(names,grades,cl);
    ts[i]=st;
}

// fetching all student
let topper=ts[0];
for(let curr of ts)
{
    if(curr.grades>topper.grades)
    {
        topper=curr;
    }
}
console.log(`School Topper is\n Name : ${topper.names} \n Class : ${topper.cl} \n Grades : ${topper.grades}`);
