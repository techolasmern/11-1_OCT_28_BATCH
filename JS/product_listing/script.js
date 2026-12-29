const userContainer = document.getElementById("user-list");

getUsers(0).then(response => {
    response.forEach(user => {
        const h2 = document.createElement("h2");
        h2.innerHTML = user.firstName;
        userContainer.appendChild(h2);
    })
})