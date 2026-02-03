const menu = document.querySelector(".menu-nav")
const btn = document.querySelector(".btn_ver")

btn.addEventListener("click", ()=>{
    menu.classList.toggle("nav_active")
})
