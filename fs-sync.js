const fs=require('fs')
console.log('start')
const first=fs.readFileSync('./content/first.txt','utf8')
const second=fs.readFileSync('./content/second.txt','utf-8')

console.log(first,second)

//create a new file if file do not exist else replace
fs.writeFileSync('./content/third.txt','this is third file')
console.log("done with the task")
//to append
fs.writeFileSync('./content/third.txt',' this is appending text',{flag: 'a'})

console.log("starting next task")