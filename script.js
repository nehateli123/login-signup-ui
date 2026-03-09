// Show Signup Form
function showSignup(){
document.getElementById("loginForm").style.display="none";
document.getElementById("signupForm").style.display="block";
document.getElementById("formTitle").innerText="Signup";
}

// Show Login Form
function showLogin(){
document.getElementById("signupForm").style.display="none";
document.getElementById("loginForm").style.display="block";
document.getElementById("formTitle").innerText="Login";
}


// Login Validation
document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("loginEmail").value;
let password=document.getElementById("loginPassword").value;

if(email=="" || password==""){
alert("Please fill all fields");
}
else{
alert("Login Successful");
}

});


// Signup Validation
document.getElementById("signupForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

if(name=="" || email=="" || password==""){
alert("All fields are required");
}
else{
alert("Signup Successful");
}

});