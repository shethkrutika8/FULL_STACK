let marks_class_12 = [89, 76, 89, 67]
console.log(marks_class_12)
console.log(marks_class_12[0])
console.log(marks_class_12[1])
console.log(marks_class_12[2])
console.log(marks_class_12[3])
console.log(marks_class_12[4]) //undefined if no value is assigned to the index
console.log("The length of the marks array is: " + marks_class_12.length)

marks_class_12[4] = 90 //now the index 4 has a value assigned to it
console.log(marks_class_12)
console.log("The length of the marks array is: " + marks_class_12.length)

//Quiz question: What will be the output of the following code snippet?
for (let i = 0; i < marks_class_12.length; i++) {
    console.log(marks_class_12[i])
}