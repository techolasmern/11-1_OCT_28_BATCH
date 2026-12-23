// forEach

const arr = [2, 8, 4, 10, 12, 40, 100, 32, 75, 25, "sdfsdf"];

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


