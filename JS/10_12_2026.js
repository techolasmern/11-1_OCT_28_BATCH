// function outerFunction() {
//     let c = 0;
//     function innerFunction() {
//         c++;
//         console.log("This is inner function!", c);
//     }
//     return innerFunction;
// }

// const inner = outerFunction();

// inner();
// inner();
// inner();
// inner();

// // counter

// const counterFun = () => {
//     let count = 0;
//     const increment = () => {
//         count++;
//         console.log(count);
//     }
//     return increment;
// }

// const inc = counterFun();

// inc();
// inc();
// inc();
// inc();
// inc();
// inc();
// inc();
// inc();
// inc();
// inc();

// string and array methods

const arr = [10, 20, 30, 40, 50, 60, 70, 80, 90];

console.log(arr.length);
console.log(arr);

// stack
arr.push(100, 110, 120);
arr.pop();

// queue
arr.unshift(-10, 0);
arr.shift();

console.log(arr);

const isExist = arr.includes(800);
console.log(isExist)

const idx = arr.indexOf(10);
console.log(idx);

const str = arr.join(", ");
console.log(str);

const sliced = arr.slice(1, 3); // from 1 to 2
console.log(sliced);
const sliced2 = arr.slice(1); // from 1 to max
console.log(sliced2);
const sliced3 = arr.slice(-2); // last 2 elements or last n elements
console.log(sliced3);
const sliced4 = arr.slice(1, -2); // from 1 to (max - 2)
console.log(sliced4);

const spliced = arr.splice(1, 2, 1000, 2000);
console.log(spliced);
console.log(arr);
