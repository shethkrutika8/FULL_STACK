//use logical operator to find wherete the age of a person lies between 10 and 20.
//demostrate the use of switch case statement in javascript.
// // write a java script program to find whether a number is divisble by 2 and 3.
// write a javascript program to find whether a number is divisible by either 2 or 3
// // print "you can drive " or "you can not drive " based on ages using ternary operator

// let age = prompt("Entre your age")
// if (age < 10 && age > 20){
//     console.log("Age is under 10 and above 20")
// }
// else{
//     console.log("Age is doesnt lies between 10 and 20")
// }


let age = prompt("What is your age ?")
age = Number.parseInt(age)
switch(age){
    case 12:
        console.log("Your age is 12")
        break
    case 13:
        console.log("Your age is 13")
        break
    case 14:
        console.log("Your age is 14")
        break
    case 15:
        console.log("Your age is 15")
        break
    default:
        console.log("Your age is not special")
}