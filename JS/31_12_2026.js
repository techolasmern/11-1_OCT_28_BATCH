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
