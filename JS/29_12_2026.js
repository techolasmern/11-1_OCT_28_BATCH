// fetch(); // api call

// api = application programming interface

// fontend -> html, css, js, tailwindcss, react
// backend -> python, django, flask
// database -> mysql, postgresql, mongodb

// json

const jsonString = '{ "name": "Techolas", "age": 20 }';
const obj = JSON.parse(jsonString);
console.log((obj.age));

console.log(JSON.stringify(obj))

const fetchResponse = fetch("https://randomuser.me/api");

fetchResponse.then(response => {
    return response.text();
}).then(data => {
    const n = data.results[0].name;
    console.log(`${n.title}. ${n.first} ${n.last}`)
}).catch(error => {
    console.log("Error", error.message);
})