import {
getStudents,
saveStudents
}
from "./storage.js";

let students =
getStudents();

export function getAllStudents(){

return students;

}

export function addStudent(student){

students.push(student);

saveStudents(students);

}

export function updateStudent(index,student){

students[index] = student;

saveStudents(students);

}

export function deleteStudent(index){

students.splice(index,1);

saveStudents(students);

}