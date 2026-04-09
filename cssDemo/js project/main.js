const user={name:"",email:"",password:"",isAdmin:false,phone:""}

const email=document.getElementById("email")
const password=document.getElementById("pass")
const name=document.getElementById("uname")
const phone=document.getElementById("phone")
const isAdmin=document.getElementById("admin")
const resetButton=document.getElementById("reset")
const submitButton=document.getElementById("submit");

isAdmin.addEventListener("change",(e)=>{
    e.preventDefault();
})

resetButton.addEventListener("click",(e)=>{
    e.preventDefault();
    console.log("email",email)
    email.value="";
    password.value="";
})
submitButton.addEventListener("click",(e)=>{
    e.preventDefault();

    const userEmail=email.value;
    const userPassword=password.value;
    if(userEmail===""){
        alert("email is required")
    }else if(userPassword===""){
        alert("password is required")
    }
    console.log("submit button clciked",userEmail,userPassword);
})