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
// reduce

// ternary operator

const isVerified = false;

// let value = (condition) ? true statement : false statement;
let value = isVerified ? 1 : 0;
console.log(value);