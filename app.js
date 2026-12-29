const ageInput = window.prompt("Hey hi");
const age = Number.parseInt(ageInput, 10);

const heading = document.createElement("h1");
heading.textContent =
    Number.isFinite(age) && age > 0
        ? "This is a valid age"
        : "Please enter a valid age";
document.body.appendChild(heading);
