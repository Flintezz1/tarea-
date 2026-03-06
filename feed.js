function like(button){

let likes=button.parentElement.querySelector(".likes")

let count=parseInt(likes.innerText)

count++

likes.innerText=count

}


function share(){

const url=window.location.href

navigator.clipboard.writeText(url)

alert("Enlace copiado para compartir")

}


let user = localStorage.getItem("user")

document.getElementById("username").innerText = user



