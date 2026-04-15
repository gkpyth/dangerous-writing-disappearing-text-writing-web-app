// Dangerous Writing App - Logic


let timer = null;
let warningTimer = null;
let dangerTimer = null;

const themeBtn = document.getElementById("theme-btn");
const textArea = document.getElementById("text-area");
const wordCount = document.getElementById("word-count");
const vignette = document.getElementById("vignette");
const failScreen = document.getElementById("fail-screen");
const tryAgainBtn = document.getElementById("try-again-btn");
const failWordCount = document.getElementById("fail-word-count");

textArea.addEventListener("keydown", function(e) {
    // e.key is a single character for regular typing keys like "a", "5", "!"
    // Non-typing keys are words like "Backspace", "Shift", "Control", "Enter"
    // Space is just " " (single character but I want to exclude it)
    if (e.key.length ===1 && e.key !== " ") {
        // This is a real typing key - reset the timer
        // Clear all timers
        clearTimeout(timer);
        clearTimeout(warningTimer);
        clearTimeout(dangerTimer);

        // Reset visual effects
        vignette.classList.remove("warning", "danger");
        textArea.style.filter = "none";

        // Stage 1: Light warning at 1 second
        warningTimer = setTimeout(function() {
            vignette.classList.add("warning");
        }, 1000);

        // Stage 2: Danger + blur at 3 seconds
        dangerTimer = setTimeout(function() {
            vignette.classList.add("danger");
            textArea.style.filter = "blur(3px)";
        }, 3000);

        // Stage 3: Fail at 5 seconds
        timer = setTimeout(function() {
            failWordCount.textContent = wordCount.textContent;
            failScreen.classList.add("visible");
            textArea.value = "";
            wordCount.textContent = "0 words";
        }, 5000);
    }
});


tryAgainBtn.addEventListener("click", function() {
    // Basically, the reverse of timeout logic
    failScreen.classList.remove("visible");
    clearTimeout(timer);
    clearTimeout(warningTimer);
    clearTimeout(dangerTimer);
    vignette.classList.remove("warning", "danger");
    textArea.style.filter = "none";
    timer = null;
    warningTimer = null;
    dangerTimer = null;
    textArea.focus();
});


// Word Counter Logic
textArea.addEventListener("input", function() {
    const text = textArea.value.trim();
    const words = text === "" ? 0 : text.split(/\s+/).length;
    wordCount.textContent = words + " words";
});


// Theme Toggle Mechanism
themeBtn.addEventListener("click", function() {
    const html = document.documentElement;
    const current = html.getAttribute("data-theme");
    html.setAttribute("data-theme", current === "light" ? "dark" : "light");
});
