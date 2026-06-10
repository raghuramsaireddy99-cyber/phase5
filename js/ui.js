import {
getAllStudents,
deleteStudent
}
from "./students.js";

export function renderStudents(){

const table =
document.getElementById(
"studentTable"
);

table.innerHTML = "";

getAllStudents().forEach(
(student,index) => {

table.innerHTML += `

<tr>

<td>${student.name}</td>

<td>${student.course}</td>

<td>

<button
onclick="window.editStudent(${index})">
Edit
</button>

<button
onclick="window.removeStudent(${index})">
Delete
</button>

</td>

</tr>

`;

});

}