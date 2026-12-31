const api = `https://dummyjson.com/products`

const request = async (url) => {
    try {
        const res = await fetch(url);
        return await res.json();
    } catch (err) {
        return null;
    }
}

const loadProducts = async () => {
    const response = await request(api);
    return response ? response.products : [];
}