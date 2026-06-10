export function login(email,password){

if(
email === "student@gmail.com"
&&
password === "123456"
){

sessionStorage.setItem(
"loggedIn",
"true"
);

return true;

}

return false;

}

export function logout(){

sessionStorage.removeItem(
"loggedIn"
);

}

export function isLoggedIn(){

return sessionStorage.getItem(
"loggedIn"
) === "true";

}