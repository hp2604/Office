
function valid(name,pass){
    if(name=="Harsh"|| pass=="abc"){
        return 200;;
    }
    return 401;
   
} 

function login(){
    const details =document.getElementsByClassName('inputs');
    const username=details[0].value;
    const password=details[1].value;
    let status=valid(username,password);
    if(status==200)
    {
        localStorage.setItem('token','logged');
        alert("Login Successfull")  
    
    }
    else{
        alert('Invalid Password');
     }
}