setTimeout(function () {
    console.log("After 5 seconds");
}, 5000); // --ms

console.log("1")
console.log("2")

for(let i=0;i<10;i++){
    console.log("Loop is running")
}

console.log("3")
console.log("4")

// 1,2,3,4, loop is running 10 times

function sum(a, b) {
    return a + b;
}

// function display() {
//     console.log("first")
// }

console.log(sum(1, 2))
// display();


// callback function

// -> A function that is passed as an argument to another function.

const displayValue = (callbackFunction) => {
    callbackFunction();
}

const sampleFunc = function () {
    console.log("Hello")
}

displayValue(sampleFunc);

// ----------------------------------------
const loopDisplay = (v) => {
    console.log(v);
}

const loop = (callback) => {
    for (let i = 0; i < 10; i++) {
        callback(i);
    }
}

loop(loopDisplay)

// -----------------------------------------


const arr = [100, 40, 29, 90, 60];

const forEach = (arr, callback) => {
    for (let i = 0; i < arr.length; i++) {
        callback(arr[i]);
    }
}

forEach(arr, function (item) {
    console.log(item);
});

// -----------------------------------------


const area = (l, b, volumeCB, displayCB) => {
    const area = l * b;
    volumeCB(area, 30, displayCB);
}

const volume = (area, h, displayCB) => {
    const v = area * h;
    displayCB(v);
}

const display = (vol) => {
    console.log(vol);
}

area(10, 5, volume, display);

// Callback With error

const doTask = (callback) => {
    setTimeout(() => {
        const error = false;
        if (error) {
            callback("Process has failed", null);
        } else {
            callback(null, "Task completed");
        }
    }, 5000);
}


doTask(function (error, result) {
    if (error) {
        console.log(error);
    } else {
        console.log(result);
    }
})

console.log("Last ")