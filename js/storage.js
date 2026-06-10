export const saveStudents = students => {

localStorage.setItem(
"students",
JSON.stringify(students)
);

};

export const getStudents = () => {

return JSON.parse(
localStorage.getItem("students")
) || [];

};

export const saveTheme = theme => {

localStorage.setItem(
"theme",
theme
);

};

export const getTheme = () => {

return localStorage.getItem("theme");

};