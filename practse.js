//write a program to print the amrks of a student in an object using for loop
// obj = { harry : 98, rohan : 70, aakash : 7 }



let marks = {
    harry: 6,
    krutika: 90,
    milan: 34
}
for (let i = 0; i < Object.keys(marks).length; i++) {
    console.log("The marks of " + Object.keys(marks)[i] + " are " + marks[Object.keys(marks)[i]])
}


// //write the program in q1 using for in loop

for (let key in marks) {
    console.log("The marks of " + key + " are " + marks[key])
}

// ..write a program to print "try again until the uses enter the correct number"
let cn = 4
let i
while (i != cn) {
    console.log("try again")
    i = prompt("Entre a number")

}

console.log("You have enterd correct number")

// write a function to find mean of 5 numbers
const mean = (a, b, c, d) => {
    return (a + b + c + d) / 4
}
console.log(mean)