// localStorage.setItem("product", "iPhone");

const product = localStorage.getItem("product");

const p = document.createElement("p")
p.innerHTML = product;

document.body.appendChild(p);

// session storage

// sessionStorage.setItem("p1", "Motorola");
const p1 = sessionStorage.getItem("p1");

const p2 = document.createElement("p");
p2.innerHTML = p1;

document.body.appendChild(p2);

// object and array

const arr = { arr: [1, 2, 3, 4] };

localStorage.setItem("array", JSON.stringify(arr));

const val = localStorage.getItem("array")

console.log(JSON.parse(val));




