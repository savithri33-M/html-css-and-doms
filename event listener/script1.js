let darkmode=document.getElementById("dark")
darkmode.addEventListener("click",() =>{
    let body=document.querySelector("body")
    body.style.backgroundColor="black"
    let heading = document.querySelector("h1")
    body.style.color="white"

})

let lightmode=document.getElementById("light")
lightmode.addEventListener("click",()=>{
    let body = document.querySelector("body")
    body.style.backgroundColor = "white"
    let heading = document.querySelector("h1")
    body.style.color = "black"
    
})

let bluetheme = document.getElementById("blue")
bluetheme.addEventListener("click", () => {
    let body = document.querySelector("body")
    body.style.backgroundColor = "blue"
    let heading = document.querySelector("h1")
    body.style.color = "black"

})