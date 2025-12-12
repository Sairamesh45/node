const { log } = require('console');
const os=require('os')


//info about user
const user=os.userInfo();
console.log(user)

const time=os.uptime();
console.log(time)

const currOs={
    name:os.type(),
    release:os.release(),
    totalMem:os.totalmem(),
    freemem:os.freemem(),
}
console.log(currOs)