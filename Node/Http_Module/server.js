import http from 'http';
const server=http.createServer((req,res)=>{
    res.setHeader('Content-Type','text/html');

    switch(req.url)
    {
       case "/":  res.write('<h1>Welcome HomePage </h1>'); break;
       case "/about":  res.write('<h3> About Page </h3>') ; break;
       case "/contact":  res.write('<h1>Contact Page  </h1>'); break;
       case '/service': res.write('<h2> Service Page </h2>')
    }
   
    res.end();
})

server.listen(5000,()=>{
    console.log('Server Created ');
})