const form = document.querySelector("form");

form.addEventListener("submit",function(event){
    const formData = new FormData(form);
    const data = {};

    for (const [key, value] of formData.entries()) {
        if (data[key]) {
            if (!Array.isArray(data[key])) {
                data[key] = [data[key]];
            }
            data[key].push(value);
        } else {
            data[key] = value;
        }
    }
    localStorage.setItem("user",JSON.stringify(data));
});


