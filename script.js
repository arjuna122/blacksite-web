const text = "Web Developer";
let i = 0;

function typing(){
    document.getElementById("typing").textContent = text.slice(0, i);
    i++;

if(i <= text.length){
    setTimeout(typing, 120);
}
}

typing();

window.addEventListener("scroll", function(){

const navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});