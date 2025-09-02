const item=document.getElementsByClassName('class1');

// console.log(`Inner IHTM ` + item[0].innerHTML);
// console.log(item[0].innerText);
// console.log(item[0].textContent);

item[0].style.color="red";
item[0].style.fontSize='20px';


// id dom
const idItem=document.getElementById('id1');
idItem.style.color='Blue';
idItem.style.fontSize='20px'

//tag dom
const tagItem=document.getElementsByTagName('p');
tagItem[0].classList.add('classLists');
const c1=document.getElementsByClassName('classLists');
c1[0].style.color='green';
c1[0].style.fontSize='20px';


function changes(){
    alert('element change');

}
function ChangeColor()
{
    
    item[0].style.color='black';

}
function changeInput()
{
    alert('input changes');
}

function changeMouse(){
    alert('MouseDown Function Occur');
}

const element=document.createElement("button");
element.innerText='submit';
element.classList.add("newElement");
element.style.color='white';
element.style.backgroundColor='green';
element.style.borderRadius='50px';
document.body.appendChild(element);

const btn=document.getElementById('int');
btn.setAttribute('placeholder','Enter');
console.log(btn.getAttribute('placeholder'));


console.log(document.getElementById('vl').parentElement);

