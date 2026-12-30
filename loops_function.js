// for (let i = 0; i < 34; i++) {
//     console.log(i)
// }


// for (let i =0; i < 5; i++){
// //     console.log(i);
// // }


// // for (let i =5; i > 0; i--){
// //     console.log(i);
// // }


// //Naturnal number sum
// let sum = 0
// let n = prompt("Entre a number")
// n = Number.parseInt(n)
// for (let i = 0; i < n; i++){
//     sum += (i+1)
// }
// console.log(sum)



//factorial
fact = 1
let n = prompt("Entre number")
n = Number.parseInt(n)

for(let i =0; i<n; i++){
    fact = fact * (i+1)
}
console.log(fact)


let obj = {
    harry : 90,
    shubh : 45,
    shivika : 56,
    ritika : 57,
    shiv : 23
}
for (let a in obj){
    console.log("Marks of " + a + " are " + obj[a])
}
