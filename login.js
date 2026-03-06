function login(){

let user=document.getElementById("user").value
let pass=document.getElementById("pass").value

localStorage.setItem("user",user)
localStorage.setItem("password",pass)

window.location.href="home.html"

}