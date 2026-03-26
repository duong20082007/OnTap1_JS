let students = [  
    { id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
    { id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },
    { id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },
    { id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },
    { id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];

const table = document.getElementById("table");
const studentForm = document.getElementById("studentForm");
const editIdInp = document.getElementById("editId");
const nameInp = document.getElementById("nameInp");
const ageInp = document.getElementById("ageInp");
const classInp = document.getElementById("classInp");
const btnSubmit = document.getElementById("btnSubmit");
const btnCancel = document.getElementById("btnCancel");

const renderData = () => {
    table.innerHTML = `
    <tr>
        <th>STT</th>
        <th>Tên sinh viên</th>
        <th>Tuổi</th>
        <th>Lớp</th>
        <th>Hành động</th>
    </tr>`;
    students.forEach((student, index) => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.class}</td>
        `;
        let tdAction = document.createElement("td");

        let btnEdit = document.createElement("button");
        btnEdit.textContent = "Sửa";
        
        btnEdit.addEventListener("click", () => {
            editIdInp.value = student.id;
            nameInp.value = student.name;
            ageInp.value = student.age;
            classInp.value = student.class;
            
            btnSubmit.textContent = "Cập nhật";
            btnCancel.style.display = "inline-block";
        });

        tdAction.appendChild(btnEdit);
        row.appendChild(tdAction);
        table.appendChild(row);
    });
};
const resetForm = () => {
    studentForm.reset();
    editIdInp.value = "";
    btnSubmit.textContent = "Thêm sinh viên";
    btnCancel.style.display = "none"; 
};
const prepareEdit = (id) => {
    const student = students.find(s => s.id === id);
    if (student) {
        editIdInp.value = student.id;
        nameInp.value = student.name;
        ageInp.value = student.age;
        classInp.value = student.class;
        
        btnSubmit.textContent = "Cập nhật";
        btnCancel.style.display = "inline-block"; 
    }
};
btnCancel.addEventListener("click", () => {
    resetForm(); 
});
studentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = editIdInp.value;
    const name = nameInp.value.trim();
    const age = +ageInp.value;
    const cls = classInp.value.trim();

    if (id) {
        const index = students.findIndex(s => s.id == id);
        
        if (index !== -1) {
            students[index] = { 
                id: +id,     
                name: name,         
                age: age,           
                class: cls         
            };
        }
    } else {
        students.push({ 
            id: Date.now(), 
            name: name, 
            age: age, 
            class: cls 
        });
    }

    resetForm();
    renderData();
});
renderData();