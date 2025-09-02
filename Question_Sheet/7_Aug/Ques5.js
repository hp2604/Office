let s1='Madan';
function check(s){
    let i=0;
let j=s.length-1;
while(i<j)
{
    if(s.charAt(i)!=s.charAt(j))
    {
        console.log("Not Palindroam");
        return false;
    }
    i++;
    j--;
}
return true;

}

if(check(s1))
{
    console.log('Palindrom');
}