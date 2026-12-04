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


typeWriter();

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
            mainContent.style.display = "block";
            mainContent.style.opacity = 1;
            header.style.display = "block";
            header.style.display = "flex";
        }, 2000);
    }
}