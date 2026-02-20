//simple if statement
let age = 20;

if(age >= 18){
    console.log("You are eligible to vote");
}

// if else statement
let number = 7;

if(number % 2 === 0){
    console.log("Even number");
}
else{
    console.log("Odd number");
}

//if else if statement
let marks = 75;

if(marks >= 90){
    console.log("Grade A");
}
else if(marks >= 75){
    console.log("Grade B");
}
else if(marks >= 50){
    console.log("Grade C");
}
else{
    console.log("Fail");
}

//nested if statement
let ages = 20;
let hasLicense = true;

if(ages >= 18){

    if(hasLicense){
        console.log("You can drive");
    }
    else{
        console.log("You need a license");
    }

}
else{
    console.log("You are too young");
}