const fs=require('fs')
console.log("start")
fs.readFile('./content/first.txt','utf-8',(err,result)=>{
    if(err)
    {
        console.log(err);
        return;
    }
    const first=result;
    fs.readFile('./content/second.txt','utf-8',(err,result)=>{
        if(err)
        {
            console.log(err);
            return;
        }
        const second=result
        fs.writeFile('./content/third-async.txt','This is the third file',(err,result)=>{
            if(err)
            {
                console.log(err);
                return;
            }
            console.log('done with the task');
        })
    })
})

console.log('ready to start another task')