import React from "react";
import Swal from "sweetalert2";
function Alert(icon,message)
{

    Swal.fire({
            icon : icon,
            title: message,
          })
  ;



      

        
    
}

export default Alert;