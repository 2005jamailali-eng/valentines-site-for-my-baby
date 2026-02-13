// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");

const letterParagraphs = document.querySelectorAll(".letter-paragraph");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");
const navButtons = document.getElementById("nav-buttons");

const flowersBtn = document.getElementById("flowers-btn");
const flowersImg = document.getElementById("flowers-img");

let currentParagraph = 0;

// ---------------- Envelope click ----------------
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// ---------------- Move NO button ----------------
noBtn.addEventListener("mouseover", () => {
    const distance = 200;
    const angle = Math.random() * Math.PI * 2;
    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;
    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// ---------------- YES click ----------------
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";
    catImg.src = "cat_dance.gif";
    buttons.style.display = "none";

    currentParagraph = 0;
    letterParagraphs[currentParagraph].style.display = "block";

    navButtons.style.display = "inline-block";
    backBtn.style.display = "none"; // hide back at first
});

// ---------------- Next click ----------------
nextBtn.addEventListener("click", () => {
    letterParagraphs[currentParagraph].style.display = "none";
    currentParagraph++;

    if (currentParagraph < letterParagraphs.length) {
        letterParagraphs[currentParagraph].style.display = "block";
        backBtn.style.display = "inline-block"; // always show back now
    } else {
        // end of letter
        navButtons.style.display = "none";
        flowersBtn.style.display = "inline-block";
    }
});

// ---------------- Back click ----------------
backBtn.addEventListener("click", () => {
    letterParagraphs[currentParagraph].style.display = "none";
    currentParagraph--;

    if (currentParagraph >= 0) {
        letterParagraphs[currentParagraph].style.display = "block";
        if (currentParagraph === 0) backBtn.style.display = "none"; // hide back on first
    }
});

// ---------------- Flowers click ----------------
flowersBtn.addEventListener("click", () => {
    letterParagraphs.forEach(p => p.style.display = "none");
    flowersBtn.style.display = "none";
    navButtons.style.display = "none";
    catImg.style.display = "none";

    title.textContent = "🌸 Surprise! 🌸";

    flowersImg.src = "flowers.png"; // make sure file is in same folder
    flowersImg.style.display = "block";
    flowersImg.style.width = "600px";
});
