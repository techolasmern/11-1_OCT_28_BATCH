// ID 
// 
const element = document.getElementById("span_1");

// console.log(element.innerText)

// element.innerText = "<u>Updated Text</u>"

// console.log(element.innerHTML);

element.innerHTML = "<u>Updated Text</u>"

element.style.backgroundColor = "#0e12dc";
element.style.display = "block"
element.style.color = "#ffffff";
element.style.padding = "20px";

// CLASS & TAG

const elements = document.getElementsByClassName("demo");

console.log(elements);

console.log(elements[1].innerText);

// elements[1].style.backgroundColor = "#222";

for (let i = 0; i < elements.length; i++){
    elements[i].innerHTML = "Updated Text - " + i + " div"
    elements[i].style.backgroundColor = "#222";
    elements[i].style.color = "#ffffff";
}

// TAG

const elements_tag = document.getElementsByTagName("span");

console.log(elements_tag)

// querySelector

const element_qr = document.querySelector("#demo"); // first element
// same as getElementById operations

// querySelectorAll
const elements_qr = document.querySelectorAll(".demo");
console.log(elements_qr);
// returns a NodeList -> same as getElementsByClassName operations