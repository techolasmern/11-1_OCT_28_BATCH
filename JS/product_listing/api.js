const api = `https://dummyjson.com/users`;

const getUsers = async (skip) => {
    try{
        const response = await fetch(api);
        const result = await response.json();
        return result.users;
    } catch (err) {
        return [];
    }
}