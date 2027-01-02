//what will the following print in the javascript
console.log("har\".length")

//explore the includes , strat with, endswith function of a string
const sentence = 'The quick brown fox jumps over the lazy dog. ';
const word = 'fox';
console.log(`the word "${word}" ${sentence.includes(word) ? 'is' : 'is not' } in the sentence`)
console.log(sentence.includes(word))

//write a program in the lowercase
let name ="Krutika"
console.log(name.toLowerCase())

//extract the amount out of the string "please give Rs 1000"

let str = "Please give rs 1000"
let amount = str.slice("Please give Rs".length)
console.log(amount)

//try to change 4th character of a given string where you able to do it ?
let friend = "Deepeka"
friend[3] = "R"
console.log(friend)