// forEach

const arr = [2, 8, 4, 10, 12, 40, 100, 32, 75, 25];

// const handleLoop = function (element, index, array) {
//     console.log(element, index, array);
// }

arr.forEach((element, index, array) => console.log(element, index, array));

// find & findIndex

const val = arr.find((element) => element % 10 == 100);

console.log(val);

const valIdx = arr.findIndex((element) => element % 10 == 100);

console.log(valIdx);

// filter & map

const filteredArray = arr.filter(element => element > 25);

console.log(filteredArray);

const mappedArray = arr.map(element => element % 2 == 0 ? element * 10 : element);

console.log(arr);
console.log(mappedArray);

// ternary operator

const isVerified = false;

// let value = (condition) ? true statement : false statement;
let value = isVerified ? 1 : 0;
console.log(value);

// reduce

const sv = arr.reduce((prev, element) => {
    return element + prev; // 308
}, 0);

console.log(sv);

const string = ["I", "am", "a", "student"];

const str = string.reduce((prevStr, currentStr) => prevStr + " " + currentStr, "");
console.log(str);

// sum;

let sum = 0;
for (let i = 0; i < arr.length; i++) {
    const elem = arr[i]; // 2,8,4,10,12,40,100,32,75,25
    sum = sum + elem;  // 2
}
console.log(sum);

// questions

const fruits = ["apple", "orange", "banana", "peach"];

const res = fruits.map(fruit => fruit.toUpperCase());

console.log(res);

const res2 = fruits.filter(fruit => fruit.length > 5);

console.log(res2)

const users = [
    { name: "Alice", age: 25, email: "alice@example.com", is_verified: true, city: "New York", salary: 50000 },
    { name: "Bob", age: 30, email: "bob@example.com", is_verified: false, city: "Los Angeles", salary: 20000 },
    { name: "Charlie", age: 28, email: "charlie@example.com", is_verified: true, city: "Chicago", salary: 75000 },
    { name: "David", age: 32, email: "david@example.com", is_verified: false, city: "San Francisco", salary: 30000 },
    { name: "Eve", age: 29, email: "eve@example.com", is_verified: true, city: "Dallas", salary: 90000 },
    { name: "Frank", age: 35, email: "frank@example.com", is_verified: false, city: "Houston", salary: 160000 },
    { name: "Grace", age: 27, email: "grace@example.com", is_verified: true, city: "San Jose", salary: 100000 },
    { name: "Hannah", age: 31, email: "hannah@example.com", is_verified: false, city: "San Francisco", salary: 120000 },
]

const userResponse = users.map(user => {
    if (user.salary > 100000) {
        return { ...user, is_verified: true };
    }
    return user;
})

console.log(userResponse);

const res3 = users.filter(user => user.salary > 100000).map(user => user.name.toUpperCase());
console.log(res3)

const avg = users.reduce((prev, user) => prev + user.salary, 0);

console.log(avg / users.length);