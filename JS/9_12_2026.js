// global scope -> access anywhere
// block scope -> access only within the block where it is declared
// function scope -> access only within the function where it is declared

var a = 20;

function sample() {
    console.log(a);
}

sample();

// let, const -> block scope

let b = 100;

if(true){
    let b = 10;
    console.log(b);
}

console.log(b);

var n = 50;

if (true) {
    var n = 500;
}
console.log(n) // 500

function display() {
    var n = 1000;
    console.log(n)
}

console.log(n);

display()