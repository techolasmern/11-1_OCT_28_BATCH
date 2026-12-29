// fetch(); // api call

// api = application programming interface

// frontend -> html, css, js, tailwindcss, react
// backend -> python, django, flask
// database -> mysql, postgresql, mongodb

// json

const jsonString = '{ "name": "Techolas", "age": 20 }';
const obj = JSON.parse(jsonString);
console.log((obj.age));

console.log(JSON.stringify(obj))

const fetchResponse = fetch("https://randomuser.me/api");

// fetchResponse.then(response => {
//     return response.json();
// }).then(data => {
//     const n = data.results[0].name;
//     console.log(`${n.title}. ${n.first} ${n.last}`)
// }).catch(error => {
//     console.log("Error", error.message);
// });

// async, await -> promise

// async function sampleAsync() {
//     return "10"
// }

const sampleAsync = async () => {
    try {
        const res = await fetch("https://randomuser.me/api");
        const response = await res.json();
        console.log(response)
        const res2 = await fetch("https://randomuser.me/api");
        const response2 = await res2.json();
        console.log(response2)
    } catch (error) {
        console.log("Error", error.message);
    }
}

console.log(sampleAsync());
