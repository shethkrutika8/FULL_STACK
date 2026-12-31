
//double quote string
let name = "krutika"
console.log(name)

//find the length of the string
console.log(name.length)

//charactes fatch
console.log(name[0])
console.log(name[1])
console.log(name[3])

//single quote string
let nam = 'krutika'
console.log(nam)


//template in the literals in the javascript

let girl1 = "krutika"
let girl2 = "Kuku"
let sentence = `${girl1} is a friend of ${girl2}`
console.log(sentence)


//string Manipulation
let text = "Krutika"
console.log(name.length)
console.log(name.toUpperCase())
console.log(name.toLowerCase())
console.log(text.slice(2, 4))
console.log(text.slice(4))
console.log(text.replace("ka", "or"))

let friend = "Milan"
console.log(text.concat(" is a friend of ", friend, " ok"))

let friend2 = "    Milan    "
console.log(friend2.trim())

//string is immutable

let name1 = "Krutika"
console.log(name[0])

//QuickQuiz : use a for loop to print a String
for (let i =0; i<name1.length; i++){
    console.log(name1[i])
}