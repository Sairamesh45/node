
//Modules
//module is like a function in a separate file which can be accessed throughout the entire project
//every file in node is a module

//importing names and functions from modules

const names=require('./names');
const sayHi=require('./sayHi');

sayHi(names.ram)