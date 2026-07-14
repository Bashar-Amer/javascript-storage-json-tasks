
const email = document.querySelector("#email");
const pass = document.querySelector("#password");

email.value = localStorage.getItem("email");
pass.value = localStorage.getItem("password");

const form = document.querySelector("form");

form.addEventListener("submit",function(event){
    event.preventDefault();
    alert("Submitted successfully");
});

