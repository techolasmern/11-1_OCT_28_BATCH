

document.addEventListener("click", function (event) {
    console.log(event.pageX, event.pageY);
});

const handleBtnClick = () => {
    console.log('Button clicked')
}

const btn = document.getElementById("btn");
console.log(btn);

btn.addEventListener("click", function () {
    console.log("Clicked")
});

const title = document.title;

console.log(title);

window.addEventListener("blur", function () {
    document.title = "Come back";
})

window.addEventListener("focus", function () {
    document.title = title;
})

const handleSubmit = () => {
    return false;
}

const form = document.getElementById("submit-form");

console.log(form);

form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("Form submitted");
    const username = document.getElementById("username");
    console.log(username.value)
});

const input = document.getElementById("username");

input.addEventListener("input", function (event) {
    console.log(event.target.value);
})