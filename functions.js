//function decalaration
function greet(){
    console.log("welcome to JIT");
}

//function call
greet();



//function with parameters
function greetPerson(name){
    console.log("welcome to DSCE "+ name );
}
//function call with arguments
greetPerson("Sahana");
greetPerson("pratham");

//function with return type
function multiply(a,b,c){
    return a*b*c;
}

//function call with arguments and storing the return value in a variable
let result = multiply(2,4,5);
console.log(result);
