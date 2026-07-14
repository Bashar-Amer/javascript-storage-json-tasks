const data = localStorage.getItem("user");



if (data !== null) {
    const user = JSON.parse(data);

    const name = document.querySelector(".name");
    name.textContent = user.name;

    const gender_age = document.querySelector(".gender-age");
    gender_age.textContent = `${user.gender} • ${user.age} Years Old`;

    const description = document.querySelector(".description");
    description.textContent = user.description;

    const major = document.querySelector(".major > p");
    major.textContent = user.major;

    const progLangs = document.querySelector(".prog");

    for (const lang of user.languages) {
        const langElement = document.createElement("li");
        langElement.textContent = lang;
        progLangs.appendChild(langElement);
    }
    
}
