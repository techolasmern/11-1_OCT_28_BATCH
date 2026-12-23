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

