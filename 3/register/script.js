const form = document.querySelector("form");
const btn = document.querySelector("button");

form.addEventListener("submit",function(){
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    for (const key of Object.keys(data)) 
        localStorage.setItem(key,data[key]);    
});

