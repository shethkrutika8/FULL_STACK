let a = prompt("Hey hi, what is your age?");

a = Number.parseInt(a);

if (a < 0) {
    alert("This is an invalid age");
}
else if (a < 9) {
    alert("You are a kid. You cannot even think of driving.");
}
else if (a < 18 && a >= 9) {
    alert("You are a kid and you can think of driving.");
}
else {
    alert("You can now drive as you are 18 or above.");
}

console.log("Done");


// console.log("You can", (a < 18 ? "not drive" : "drive"))