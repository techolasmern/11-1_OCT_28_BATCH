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
console.log("Loop completed")