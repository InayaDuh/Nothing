const music = document.querySelector("#backgroundMusic");
const playButton = document.querySelector("#play")
const pauseButton = document.querySelector("#pause")
playButton.addEventListener("click",() =>{
    music.play();
});
pauseButton.addEventListener("click",() =>{
    music.pause();
});
document.body.classList.add("intro-active");
let visits = Number(localStorage.getItem("visits")) || 0;
visits++;
localStorage.setItem("visits", visits);
const visitorCount = document.getElementById("visitorCount");
visitorCount.textContent = visits.toString().padStart(2, "0");

const loading = document.getElementById("loading");
setTimeout(() => {
    loading.textContent = "connection established?";
    setTimeout(() => {
        loading.classList.add("loaded");
        setTimeout(() => {
            loading.style.display = "none";
            typeWriter();
        }, 1000);
    },1500);
    }, 3000);
const icons = document.querySelector(".icons");
const header = document.querySelector("header");
const mainContent = document.querySelector("#mainContent");
const paragraph = document.querySelector(".subtitle p");
const paragraphText = paragraph.innerText;
paragraph.textContent = "";
let paragraphIndex = 0;
const nextText ="YOU REALLY CAME TRAVELING THROUGH THE INTERNET TO FIND THIS PAGE, DIDN'T YOU?";
let nextIndex = 0;
const title = document.querySelector(".title h1");
const text = "WELL WELL WELL,";
let index = 0;
title.textContent = "";

function typeWriter() {
    if (index < text.length) {
        title.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    } else {
        setTimeout(() => {
            title.textContent = "";
            typeNext();
           
        }, 2000);
    }
}


function typeNext() {
    if (nextIndex < nextText.length) {
        title.textContent += nextText.charAt(nextIndex);
        nextIndex++;
        setTimeout(typeNext, 100);
    } else {
        setTimeout(() => {
            title.textContent = "";
            typeParagraph();
        }, 2000);
    }
}
function typeParagraph() {
    if (paragraphIndex < paragraphText.length) {
        paragraph.textContent += paragraphText.charAt(paragraphIndex);
        paragraphIndex++;
        setTimeout(typeParagraph, 100);
    } else {
        setTimeout(() => {
            paragraph.textContent = "";
           paragraph.textContent = "";

document.querySelector(".title").classList.add("intro-exit");
document.querySelector(".subtitle").classList.add("intro-exit");
icons.style.opacity = "0";

setTimeout(() => {
    document.body.classList.remove("intro-active");

    mainContent.style.display = "block";
    mainContent.style.opacity = 1;

    header.style.display = "flex";

    setTimeout(() => {
        header.classList.add("visible");
    }, 100);

    setTimeout(() => {
        icons.style.display = "none";
    }, 1500);

}, 1000);
        }, 2000);
    }
}