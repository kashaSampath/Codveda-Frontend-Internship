document.getElementById("form").addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let phone=document.getElementById("phone").value;
let password=document.getElementById("password").value;

let valid=true;

document.getElementById("nameError").innerText="";
document.getElementById("emailError").innerText="";
document.getElementById("phoneError").innerText="";
document.getElementById("passwordError").innerText="";
document.getElementById("successMsg").innerText="";

if(name.length<3){
document.getElementById("nameError").innerText="Name must be at least 3 characters";
valid=false;
}

if(!email.includes("@")){
document.getElementById("emailError").innerText="Enter valid email";
valid=false;
}

if(phone.length!=10){
document.getElementById("phoneError").innerText="Enter 10 digit phone number";
valid=false;
}

if(password.length<6){
document.getElementById("passwordError").innerText="Password must be 6 characters";
valid=false;
}

if(valid){
document.getElementById("successMsg").innerText="Form Submitted Successfully";
document.getElementById("successMsg").style.color="green";
}

});