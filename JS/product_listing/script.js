const userContainer = document.getElementById("user-list-container");

getUsers(0).then(response => {
    response.forEach(user => {
        const card = document.createElement("div");

        const bGroup = document.createElement("span")
        bGroup.innerHTML = user.bloodGroup;
        bGroup.classList.add("blood-group");

        card.appendChild(bGroup);

        card.onclick = function () {
            console.log(`You've clicked on the card of ${user.firstName} ${user.lastName}`);
        }

        card.classList.add("card");

        const imgContainer = document.createElement("div");

        const img = document.createElement("img");
        img.src = user.image;
        imgContainer.appendChild(img);

        const infoContainer = document.createElement("div");
        infoContainer.classList.add("info-container");

        const title = document.createElement("p");
        title.textContent = user.firstName + " " + user.lastName;
        infoContainer.appendChild(title);
        
        const email = document.createElement("p");
        email.textContent = user.email;
        infoContainer.appendChild(email);

        const gender = document.createElement("p");
        gender.textContent = user.gender;
        infoContainer.appendChild(gender);

        card.appendChild(imgContainer);
        card.appendChild(infoContainer);
        infoContainer.appendChild(email);
        infoContainer.appendChild(gender);

        userContainer.appendChild(card);
    })
})