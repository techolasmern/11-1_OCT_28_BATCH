// createElement

// create a new element

// <div>
//     <b>Created using createElement()</b>
// </div>
const div = document.createElement("div");
const b = document.createElement("b");

b.innerHTML = "Created using createElement()";

div.appendChild(b);

document.body.appendChild(div);

//

const btn = document.getElementById("btn");

btn.addEventListener("click", function () {
    // const isContain = document.body.classList.contains("dark");
    // if (isContain) {
    //     document.body.classList.remove("dark");
    // } else {
    //     document.body.classList.add("dark");
    // }
    document.body.classList.toggle("dark");
})

const yearContainer = document.createElement("select");

const startYear = 1900;
const endYear = new Date().getFullYear();

for (let i = startYear; i <= endYear; i++){
    const option = document.createElement("option");
    option.value = i;
    option.text = i;
    yearContainer.appendChild(option);
}

document.body.appendChild(yearContainer);



for (let i = 100; i < 120; i++){
    const button = document.createElement("button");
    button.innerHTML = i;
    button.onclick = function () {
        button.remove();
    }
    document.body.appendChild(button)
}