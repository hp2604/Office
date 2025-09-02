function leap(year)
{
    if(year%100==0 )
    {
        if(year%400==0)
        {return true;}
        else
        {
            return false;
        }

    }
    else if(year%400==0)
    {
        return true;

    }
    return false;
}
if(leap(2003))
{
    console.log("Leap Year");
}
else
{
    console.log("Not leap Year");
}