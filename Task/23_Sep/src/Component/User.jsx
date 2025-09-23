import { useMemo } from "react";

const User = ({name,slary}) => {
  const user = {
    name: `${name}`,
    baseSalary:slary,
    tax: 5000,
    bonus: 10000,
    homeAllowance: 15000,
    fuelAllowance: 5000,
  }

  const grossSalary = useMemo(()=>(user.baseSalary + user.bonus + user.homeAllowance + user.fuelAllowance) - user.tax,[user])

  return (
    <>
    {
        console.log('user render')
    }
      <div>
      <p>{`${user.name} has gross salary ${grossSalary}`}</p>
    </div>
    </>
  
  )
}

export default User;