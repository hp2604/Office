interface User {
  name: string;
  email:string;
}
 const Home=({name,email} :User)=>{
    return(<>Name {name} <br /> Email {email}</>)

}

export default Home;
