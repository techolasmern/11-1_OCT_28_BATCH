for (let i = 1; i <= 10; i++){
    console.log(i);
}

console.log("Loop exited")
// i == 1; 1 <= 10; i++ -> console.log(1);
// i == 2; 2<= 10; i++ -> console.log(2);
// i == 3; 3<= 10; i++ -> console.log(3);
// i == 4; 4<= 10; i++ -> console.log(4);
// i == 5; 5<= 10; i++ -> console.log(5);
// i == 6; 6<= 10; i++ -> console.log(6);
// i == 7; 7<= 10; i++ -> console.log(7);
// i == 8; 8<= 10; i++ -> console.log(8);
// i == 9; 9<= 10; i++ -> console.log(9);
// i == 10; 10<= 10; i++ -> console.log(10);
// 1 == 11; 11<= 10; loop break;

// Event numbers

// for (let i = 1; i <= 10; i++){ // 10 times
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }


for (let i = 2; i <= 10; i = i + 2){ // 5 times
    console.log(i);
}

// DSA - Data Structure and Algorithm

// Entry controlled loop - While - 0
// Exit controlled loop - Do-While - 1

let k = 1; // init

while (k <= 20) {
    console.log(k);
    k++; // update
}

// do while loop

let j = 0; // init

do {
    console.log("j", j);
    j++; // update
} while (j <= -1);

// continue, break;

// for (let i = 1; i <= 20; i++){ // continue
//     if (i == 10 || i == 20) {
//         continue;
//     }
//     console.log(i);
// }

for (let i = 1; i <= 20; i++) { // break;
    if (i == 15) {
        break;
    }
    console.log(i);
}
console.log("Loop completed");

// 153 -> 1^3 + 5^3 + 3^3 = 153;
// 121 -> 121
// 2 factors
// factorial -> 5! = 5 * 4 * 3 * 2 * 1 = 120
// 10! = 10 * 9 * 8 * 7 * 6 * 5 * 4 * 3 * 2 * 1 = 3628800



const num = 10;

if (num % 5 == 0) {
    console.log("num is divisible by 5");
}

let sum = 0;
for (let i = 2; i <= 100; i = i + 2){
    sum = sum + i; // 12
}
console.log(sum);

// Count the number of digits in a given number.


// while () {

// }

// 1234 -> 1234 % 10; 4 -> 1234 / 10 = parseInt(123.4) -> 123
// 1234 ->
// while(n > 0)
// -> count++ // 4
// parseInt(1 / 10) = parseInt(0.1) -> 0

let n = 1234567890;
let count = 0;

while (n > 0) {
    count++;
    n = parseInt(n / 10);
}
console.log(count);

// Check whether the given number is a prime number or not.

const number = 10;
7 / 1 - 2
7 / 6

8 / 8 - 1
8 / 4 - 2
2,3,4

let isPrime = true;
for (let i = 2; i <= number / 2; i++){
    if (number % i == 0) {
        isPrime = false;
        break;
    } 
}
if (isPrime) {
    console.log("number is a prime number");
} else {
    console.log("number is not a prime number");
}