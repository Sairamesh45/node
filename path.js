const path=require('path')


console.log(path.sep)

//example like inside testFolder test1 is present and inside test1 test.txt is present
const newPath=path.join('content','subfolder','test.txt')
console.log(newPath)

//to get the final file like test.txt in above example
const base=path.basename(newPath)
console.log(base)

//to get absolute path i.e., one which include c:\users\(including the entire the path not just local) etc
const abs=path.resolve(__dirname,'content','subfolder','test.txt')
console.log(abs)