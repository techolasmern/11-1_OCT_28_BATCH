// promise -> Is a way to handle asynchronous operations.

const getDataAfter5Seconds = () => {
    let res;
    setTimeout(() => {
        res = 10;
    }, 5000);
    return res;
}

const res = getDataAfter5Seconds();
console.log(res);

// ---------------------------------------------

// 10 / 2 = 5
// 0 / 0 = Math Error

// states -> pending, fulfilled, rejected

const promiseObj = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve({ id: 1, name: "Techolas" });
    }, 5000);
});

// promiseObj.then((response) => {
//     console.log(response);
// })
// promiseObj.catch((error) => {
//     console.log(error);
// })
// promiseObj.finally(() => {
//     console.log("Process completed")
// })

promiseObj.then(response => {
    console.log("success", response);
}).catch(error => {
    console.log("error", error);
}).finally(() => {
    console.log("Process completed")
})

console.log("Hey")