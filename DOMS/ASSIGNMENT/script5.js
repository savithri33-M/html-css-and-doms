let table = document.getElementById("multiplicationTable");


let headerRow = document.createElement("tr");

let th1 = document.createElement("th");
th1.innerText = "Number";

let th2 = document.createElement("th");
th2.innerText = "x5 Result";

headerRow.appendChild(th1);
headerRow.appendChild(th2);

table.appendChild(headerRow);

for (let i = 1; i <= 10; i++) {

    let row = document.createElement("tr");

    let cell1 = document.createElement("td");
    cell1.innerText = i;

    let cell2 = document.createElement("td");
    cell2.innerText = i * 5;

    row.appendChild(cell1);
    row.appendChild(cell2);

    table.appendChild(row);
}

