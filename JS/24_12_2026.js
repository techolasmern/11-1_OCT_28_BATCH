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

// promise methods -> all, any, race, allSettled, resolve, reject

const promiseFunc = (fn, sn) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isNaN(fn) || isNaN(sn)) {
                reject({ ok: false, message: "Invalid input" });
            }
            if (fn == 0 && sn == 0) {
                reject({ k: false, message: "Math Error" });
            } else {
                resolve({ ok: true, message: "Operation successful", result: fn / sn });
            }
        }, 3000);
    });
}

promiseFunc(30).then(result => {
    console.log(result);
}).catch(error => {
    console.log(error);
}).finally(() => {
    console.log("Process completed")
});
