// 1. getElementById

let heading = document.getElementById("main-heading");

// Log innerText
console.log(heading.innerText);

// Change innerHTML
heading.innerHTML = 'Welcome <span>Student</span>';


// 2. getElementsByClassName

let para = document.getElementsByClassName("description")[0];

para.textContent = "DOM is powerful";
para.style.color = "blue";


// 3. querySelectorAll

let buttons = document.querySelectorAll("button");

buttons[1].innerText = "Clicked!"; heading.innerHTML