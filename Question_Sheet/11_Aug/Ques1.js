
function anagram(s1,s2){
if(s1.length != s2.length)
{
    return false;
}
else
{
    for( let ch of s1)
    {
        if(!s2.includes(ch))
        {
            return false;
        }
    }
    return true;
}
}
if(anagram("harsh",'hsaah'))
{
    console.log("Anagram");
}
else
{
    console.log("Not Anagram");
}