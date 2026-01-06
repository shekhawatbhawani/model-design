console.log("Jai Shree RAm")

let modelBtn = document.querySelector(".model-btn")

let section = document.querySelector("#section")

let Decline = document.querySelector("#Decline")

let Accept = document.querySelector("#Accept")

let cancelBtn = document.querySelector("#cancel-btn")

Decline.addEventListener("click",()=>{
    alert("Are You Sure")
    section.classList.add("none")
})

Accept.addEventListener("click",()=>{
    alert("Are You Sure")
    section.classList.add("none")
})

cancelBtn.addEventListener("click",()=>{
   alert("Are You Sure")
    section.classList.add("none")  
})


modelBtn.addEventListener("click", () =>{
    console.log("created");
    section.classList.remove("none")
})



