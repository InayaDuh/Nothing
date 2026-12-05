
const mysteryButton = document.querySelector("#sup")
const music = document.querySelector("#backgroundMusic");
const playButton = document.querySelector("#play")
const pauseButton = document.querySelector("#pause")
playButton.addEventListener("click",() =>{
    music.play();
});
pauseButton.addEventListener("click",() =>{
    music.pause();
});
mysteryButton.addEventListener("click",() => {
   window.location.href ="deep.html";
});
const returnChoices = document.querySelector(".return-choices");
if (sessionStorage.getItem("returnedFromDeep") === "yes"){
   document.querySelector("#sup").style.display ="none";
    document.querySelector(".back-link").style.display ="none";
    returnChoices.style.display = "block";
    sessionStorage.removeItem("returnedFromDeep");
}