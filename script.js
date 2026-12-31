let slideBtn = document.querySelector("#dayNightToggle");
let sky = document.querySelector("#sky");
let stars = document.querySelector("#stars");
let clouds = document.querySelector("clouds");
let ground = document.querySelector("#ground");
let scenetitle = document.querySelector("#sceneTitle");
let seceneDiscription = document.querySelector("#sceneDescription");
let moon = document.querySelector("#moon");
let sun = document.querySelector("#sun");
let grass = document.querySelector("#grass");


slideBtn.addEventListener("change", () => {
    console.log("Event working");
    console.log(slideBtn.checked);
    if(slideBtn.checked){
        scenetitle.innerHTML = "Good Morning";
        scenetitle.style.color = "black";
        seceneDiscription.innerHTML = "Enjoy the peace full Day";
        seceneDiscription.style.color = "black";
        moon.style.opacity = "0";
        sun.style.color = "orange";
        stars.style.opacity = "0";
        sun.style.opacity = "1";
        sky.style.background = "linear-gradient(to bottom, #38bdf8, #bae6fd, #ffffff)";
        ground.style.background = "khaki";
        clouds.style.backgroundColor = "#222222";

    }
    else{
        scenetitle.innerHTML = "Good Night";
         scenetitle.style.color = "white";
        seceneDiscription.innerHTML = "Enjoy the peaceful night sky";
        seceneDiscription.style.color = "white";
        stars.style.opacity = "1";
        sun.style.opacity = "0"
        moon.style.opacity = "1";
        sky.style.background = "linear-gradient(to bottom, #020617, #172554, #334155)";
        ground.style.background = "#052e16";
        clouds.style.backgroundColor = "white";
    }
})
