const btn_load_products = document.getElementById("btn_load_products");
const btn_get_products = document.getElementById("btn_get_products");
const btn_clear_local = document.getElementById("btn_clear_local");

const response_message = document.getElementById("response_message");

btn_load_products.addEventListener("click", async () => {
    const products = await loadProducts();
    const toJsonString = JSON.stringify(products);
    localStorage.setItem("products", toJsonString);
    const responseObj = { message: "Products loaded and stored in local storage", total_loaded: products.length, products };
    console.log(responseObj);
    response_message.innerHTML = "Products loaded and stored in local storage";
    setTimeout(() => {
        response_message.innerHTML = "";
    }, 3000);
});

btn_get_products.addEventListener("click", () => {
    const products = localStorage.getItem("products");
    const productsArray = products ? JSON.parse(products) : [];
    const responseObj = { message: "Products retrieved from local storage", total_retrieved: productsArray.length, products: productsArray };
    console.log(responseObj);
    response_message.innerHTML = "Products retrieved from local storage";
    setTimeout(() => {
        response_message.innerHTML = "";
    }, 3000);
});

btn_clear_local.addEventListener("click", () => {
    localStorage.removeItem("products");
    const responseObj = { message: "Local storage cleared" };
    console.log(responseObj);
    response_message.innerHTML = "Local storage cleared";
    setTimeout(() => {
        response_message.innerHTML = "";
    }, 3000);
});
