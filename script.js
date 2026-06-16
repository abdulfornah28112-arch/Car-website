const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

const loginPopup = document.getElementById("loginPopup");
const registerPopup = document.getElementById("registerPopup");

const closeLogin = document.querySelector(".close");
const closeRegister = document.querySelector(".close2");

loginBtn.addEventListener("click", () => {
    loginPopup.style.display = "flex";
});

registerBtn.addEventListener("click", () => {
    registerPopup.style.display = "flex";
});

closeLogin.addEventListener("click", () => {
    loginPopup.style.display = "none";
});

closeRegister.addEventListener("click", () => {
    registerPopup.style.display = "none";
});

window.addEventListener("click", (e) => {

if(e.target == loginPopup){
loginPopup.style.display = "none";
}

if(e.target == registerPopup){
registerPopup.style.display = "none";
}

});
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});