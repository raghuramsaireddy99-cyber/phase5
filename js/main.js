import {
login,
logout,
isLoggedIn
}
from "./auth.js";

import {
addStudent,
updateStudent,
deleteStudent,
getAllStudents
}
from "./students.js";

import {
renderStudents
}
from "./ui.js";

import {
saveTheme,
getTheme
}
from "./storage.js";

let editIndex = -1;

// Login

document
.getElementById("loginBtn")
.addEventListener("click",() => {

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

if(login(email,password)){

document.getElementById(
"loginSection"
).style.display="none";

document.getElementById(
"dashboard"
).style.display="block";

renderStudents();

}
else{

document.getElementById(
"loginMessage"
).innerText =
"Invalid Credentials";

}

});

// Existing Session

if(isLoggedIn()){

document.getElementById(
"loginSection"
).style.display="none";

document.getElementById(
"dashboard"
).style.display="block";

renderStudents();

}

// Logout

document
.getElementById("logoutBtn")
.addEventListener("click",() => {

logout();

location.reload();

});

// Add / Edit Student

document
.getElementById("saveBtn")
.addEventListener("click",() => {

const name =
document.getElementById("name").value;

const course =
document.getElementById("course").value;

const student = {
name,
course
};

if(editIndex === -1){

addStudent(student);

}
else{

updateStudent(
editIndex,
student
);

editIndex = -1;

}

renderStudents();

document.getElementById(
"name"
).value="";

document.getElementById(
"course"
).value="";

});

// Delete

window.removeStudent =
index => {

deleteStudent(index);

renderStudents();

};

// Edit

window.editStudent =
index => {

const student =
getAllStudents()[index];

document.getElementById(
"name"
).value =
student.name;

document.getElementById(
"course"
).value =
student.course;

editIndex = index;

};

// Theme Storage

const theme = getTheme();

if(theme === "dark"){

document.body.classList.add(
"dark"
);

}

document
.getElementById("themeBtn")
.addEventListener("click",() => {

document.body.classList.toggle(
"dark"
);

const currentTheme =
document.body.classList.contains(
"dark"
)
? "dark"
: "light";

saveTheme(currentTheme);

});