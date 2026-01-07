console.log("Jai Shree RAm")

let modelBtn = document.querySelector(".model-btn")

let section = document.querySelector("#section")

let Decline = document.querySelector("#Decline")

let Accept = document.querySelector("#Accept")

let cancelBtn = document.querySelector("#cancel-btn")

let body = document.querySelector("body")

Decline.addEventListener("click",()=>{
    alert("Are You Sure")
    section.classList.add("none")
    body.classList.remove("body")
})

Accept.addEventListener("click",()=>{
    alert("Are You Sure")
    section.classList.add("none")
    body.classList.remove("body")
})

cancelBtn.addEventListener("click",()=>{
    alert("Are You Sure")
    section.classList.add("none")  
    body.classList.remove("body")
})


modelBtn.addEventListener("click", () =>{
    console.log("created");
    section.classList.remove("none")
    body.classList.add("body")

})



