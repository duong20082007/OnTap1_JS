let students = [  
    { id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
    { id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },  
    { id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },  
    { id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },  
    { id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];
const tbody = document.getElementById("studentTableBody");
const btn = document.getElementById("addBtn");

const render = () => {
    tbody.innerHTML = ""; 
    students.forEach((s, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${s.name}</td>
                <td>${s.age}</td>
                <td>${s.class}</td>
                <td></td> 
            </tr>
        `;
    });
};

const addStudent = (e) => {
    e.preventDefault(); 

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const cls = document.getElementById("class").value;

    if (name && age && cls) {
        students.push({
            id: Date.now(),
            name: name,
            age: age,
            class: cls
        });

        document.getElementById("name").value = "";
        document.getElementById("age").value = "";
        document.getElementById("class").value = "";

        render(); 
    }
};

btn.addEventListener("click", addStudent);
render();