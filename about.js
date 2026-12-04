const music = document.querySelector("#backgroundMusic");
const playButton = document.querySelector("#play")
const pauseButton = document.querySelector("#pause")
playButton.addEventListener("click",() =>{
    music.play();
});
pauseButton.addEventListener("click",() =>{
    music.pause();
});