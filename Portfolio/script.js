// ===============================
// Smooth Active Navbar
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 150;

const sectionHeight = section.clientHeight;

if (pageYOffset >= sectionTop) {

current = section.getAttribute("id");

}

});

navLinks.forEach(link => {

link.classList.remove("active");

if (link.getAttribute("href") === "#" + current) {

link.classList.add("active");

}

});

});

// ===============================
// Navbar Background
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

if (window.scrollY > 80) {

header.style.background = "#08111f";

header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

}

else{

header.style.background = "rgba(8,17,31,.85)";

header.style.boxShadow = "none";

}

});

// ===============================
// Typing Animation
// ===============================

const words = [

"SEO Executive",

"Technical SEO",

"Digital Marketer",

"Local SEO Expert",

"Content Strategist"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

const title = document.querySelector(".hero h2");

function typeEffect(){

const currentWord = words[wordIndex];

if(!deleting){

title.textContent = currentWord.substring(0,charIndex++);

if(charIndex > currentWord.length){

deleting = true;

setTimeout(typeEffect,1200);

return;

}

}

else{

title.textContent = currentWord.substring(0,charIndex--);

if(charIndex < 0){

deleting = false;

wordIndex++;

if(wordIndex >= words.length){

wordIndex = 0;

}

}

}

setTimeout(typeEffect,deleting ? 50 : 120);

}

typeEffect();

// ===============================
// Scroll Reveal
// ===============================

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".skill-card,.project-card,.timeline-box,.about").forEach(el=>{

observer.observe(el);

});

// ===============================
// Scroll To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.onclick = ()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

// ===============================
// Current Year Footer
// ===============================

const footer = document.querySelector("footer p");

footer.innerHTML =

`© ${new Date().getFullYear()} Akanksha Singh • All Rights Reserved`;