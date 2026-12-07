// function callData() {
//     const sum = 10 + 20;
//     console.log(sum);
// }

// callData();

// find sum;
function sum(n1, n2) { // parameter
    const s = n1 + n2;
    return s;
}

// sum(30, 40); // argument
// sum(60, 80); // argument

const res = sum(100, 200);
console.log(res); 

// arrow function;

// const getData = (n1, n2, n3) => n1 + n2 + n3;
const getData = n => n + 20;

const data = getData(10);
console.log(data);

// Anonymous Function
// IIFE -> Immediately Invoked Function Expression

(function (n) {
    console.log("Anonymous function invoked", n);
})(10);

// Function Expression

const func = function (n) {
    console.log("Function expression invoked", n);
}

func(100);

// calculator -> 2 number, operator (+, -, *, /);

function calc(n1, op, n2) {
    if (op == "+") {
        return n1 + n2;
    }
    if (op == "-") {
        return n1 - n2;
    }
    if (op == "*") {
        return n1 * n2;
    }
    if (op == "/") {
        return n1 / n2;
    }
    return "Invalid operator";
}

const response = calc(1, "%", 2);

console.log(response);