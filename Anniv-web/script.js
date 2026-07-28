// ======================
// OPENING SCREEN + MUSIC
// ======================

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

const openingScreen =
    document.getElementById("opening-screen");

const mainContent =
    document.querySelector(".container");

musicBtn.addEventListener("click", () => {

    bgMusic.play();

    openingScreen.classList.add("fade-out");

    setTimeout(() => {

        openingScreen.style.display = "none";

        mainContent.classList.remove("hidden");

        typeLetter();

    }, 800);

});


// ======================
// LOVE LETTER
// ======================

const letterText = `
Dear Sasan ❤️,

Thank you for being part of my life.
It feels amazing to look back at everything we've shared together.
Through every laugh, every story, every little moment, you've made my days brighter.
I hope this anniversary is only one of many more beautiful memories we'll create together.
Happy 1st Anniversary ❤️

Love,
Ray
`;

const letterElement =
    document.getElementById("letter");

let index = 0;

function typeLetter() {

    if (index < letterText.length) {

        letterElement.innerHTML +=
            letterText.charAt(index);

        index++;

        setTimeout(typeLetter, 40);

    }

}


// ======================
// COUNTDOWN
// ======================

// GANTI TANGGAL INI
const anniversaryDate =
    new Date("2025-09-22T21:42:00");

function updateCountdown() {

    const now = new Date();

    const difference =
        now - anniversaryDate;

    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            (difference %
            (1000 * 60 * 60 * 24))
            /
            (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            (difference %
            (1000 * 60 * 60))
            /
            (1000 * 60)
        );

    const seconds =
        Math.floor(
            (difference %
            (1000 * 60))
            /
            1000
        );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

updateCountdown();

setInterval(updateCountdown, 1000);


// ======================
// FLOATING HEARTS
// ======================

const heartsContainer =
    document.getElementById("hearts-container");

    function createHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💖";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 4 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(createHeart, 500);


// ======================
// RUNAWAY NO BUTTON
// ======================

const noBtn =
    document.getElementById("noBtn");

const noTexts = [
    "NO 🙄",
    "Really?",
    "Think Again 🥺",
    "Are You Sure >:",
    "Please Sayang...",
    "HARUS YES."
];

let textIndex = 0;

function moveNoButton() {

    const randomX =
        Math.random() * 150 - 75;

    const randomY =
        Math.random() * 100 - 50;

    noBtn.style.transform =
        `translate(${randomX}px, ${randomY}px)`;

    textIndex++;

    if (textIndex >= noTexts.length) {
        textIndex = 0;
    }

    noBtn.innerHTML =
        noTexts[textIndex];

}

noBtn.addEventListener(
    "mouseover",
    moveNoButton
);

noBtn.addEventListener(
    "touchstart",
    (event) => {

        event.preventDefault();

        moveNoButton();

    }
);


// ======================
// YES BUTTON
// ======================

const yesBtn =
    document.getElementById("yesBtn");

const activitiesSection =
    document.getElementById(
        "activities-section"
    );

yesBtn.addEventListener(
    "click",
    () => {

        launchConfetti();

        alert(
            "Yayyyyy ❤️\n\nI knew you'd say yes!"
        );

        activitiesSection.classList.remove(
            "hidden"
        );

        activitiesSection.scrollIntoView({
            behavior: "smooth"
        });

    }
);


// ======================
// SIMPLE CONFETTI
// ======================

function launchConfetti() {

    for (let i = 0; i < 30; i++) {

        createHeart();

    }

}

const whatsappBtn =
    document.getElementById("whatsappBtn");

whatsappBtn.addEventListener(
    "click",
    () => {

        const phone =
            "6281224015917";

        const message =
            "Hi Ray...\nI'm interested in our anniversary activities!\nCan't wait for our special day :3";

        const url =
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank");

    }
);