const messageone = document.querySelector(".the-end")
const messagetwo = document.querySelector(".end");
setTimeout(() => {
    messageone.style.display = "block";
}, 5000);
setTimeout(() => {
    messagetwo.style.display = "block";
     messageone.style.display = "none";
}, 9000);
setTimeout(() => {
    sessionStorage.setItem("returnedFromDeep","yes");
   window.location.href = "about.html";
}, 17000);
