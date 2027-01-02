let marks = [89, 67, 86, 57, 86]

//array convert into string
let b = marks.toString()
console.log(b)
console.log(typeof b)

//join method
let c = marks.join("___")
console.log(c)
console.log(typeof c)

//pop method
let d = marks.pop() //last element pop kre 
console.log(d)
console.log(marks)

//push method
let e = marks.push(34)  //enter new element at the end of the array
console.log(e)
console.log(marks)

let f = marks.shift() //first element pop kre
console.log(f)
console.log(marks)

let g = marks.unshift(12) //first element as a add kre
console.log(g)
console.log(marks)

let h = marks.delete[4] //delete the element at index 4
console.log(h)
console.log(marks)


