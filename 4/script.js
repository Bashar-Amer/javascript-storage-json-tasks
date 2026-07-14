const btn = document.querySelector("button");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const mobileInput = document.querySelector("#mobile");

const nameElements = document.querySelectorAll(".name");
const emailElements = document.querySelectorAll(".email");
const mobileElements = document.querySelectorAll(".mobile");

btn.addEventListener("click",function() {
    nameElements.forEach(element => element.textContent = nameInput.value);
    emailElements.forEach(element => element.textContent = emailInput.value);
    mobileElements.forEach(element => element.textContent = mobileInput.value);
});

