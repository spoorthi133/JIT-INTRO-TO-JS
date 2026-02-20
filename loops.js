let a = 34;

console.log("using for loop")
for(let i=1;i<=10;i++){
    console.log(a*i);
}

console.log("using while loop") 
let j =1;
while(j<=10){
    console.log(a*j);
    j++;
}

console.log("using do while loop")
j=1;
do{
    console.log(a*j);
    j++;
}while(j<=10);