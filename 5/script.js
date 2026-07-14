const btn = document.querySelector("button");

const table = document.querySelector("table");

let isTableShowed = false;

btn.addEventListener("click",function() {
    if (!isTableShowed) {
        isTableShowed = true;
        table.style.display = "table";
        
        const data = JSON.parse(jsonObject);

        data.users.forEach(obj =>{
            const dataArr = [
                obj["firstName"],obj["phone"],obj["email"]
            ];
            createDataRow(dataArr)
        });
    }
    
});

btn.addEventListener("dblclick",function() {
    console.log("dd");
    if (isTableShowed) {
        isTableShowed = false;
        table.style.display = "none";
    }
    
});


function createDataRow(dataArr) {
    const tr = document.createElement('tr');

    for (let i = 0; i < dataArr.length; i++) {
        const td = document.createElement('td');
        td.textContent = dataArr[i]; 
        tr.appendChild(td);
    }

    table.appendChild(tr);
}

