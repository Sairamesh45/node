const http=require('http')

const server=http.createServer((req,res)=>{
    if(req.url === '/')
    {
        res.end("welcome to our page");
        return;
    }
    if(req.url === '/about')
    {
        res.end("this is our about page");
        return;
    }
    res.end(`<h1>Error cant find the page</h1>
            <a href='./'>Go back</a>`)
})

server.listen(5000)