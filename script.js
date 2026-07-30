/* ==========================================================
   EDIT THESE TO PERSONALIZE
   ========================================================== */
let dobText = "18th Feb";

/* ========================================================== */

let dobEl = document.getElementById("dob-text");

/* ==================================
   "FALLING FOR YOU SINCE..." LIVE COUNTER
   ================================== */
const loveStart = new Date(2019, 7, 20, 10, 45, 0); // 2019-08-20 10:45 AM (month is 0-indexed)

function pad(n) { return String(n).padStart(2, "0"); }

function tickLoveCountdown() {
    const now = new Date();
    let years = now.getFullYear() - loveStart.getFullYear();
    let months = now.getMonth() - loveStart.getMonth();
    let days = now.getDate() - loveStart.getDate();
    let hours = now.getHours() - loveStart.getHours();
    let mins = now.getMinutes() - loveStart.getMinutes();
    let secs = now.getSeconds() - loveStart.getSeconds();

    if (secs < 0) { secs += 60; mins--; }
    if (mins < 0) { mins += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
        const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        days += prevMonthLastDay;
        months--;
    }
    if (months < 0) { months += 12; years--; }

    const yEl = document.getElementById("cd-years");
    if (!yEl) return; // note not present on this page
    yEl.textContent = Math.max(years, 0);
    document.getElementById("cd-months").textContent = Math.max(months, 0);
    document.getElementById("cd-days").textContent = Math.max(days, 0);
    document.getElementById("cd-hours").textContent = pad(Math.max(hours, 0));
    document.getElementById("cd-mins").textContent = pad(Math.max(mins, 0));
    document.getElementById("cd-secs").textContent = pad(Math.max(secs, 0));
}
tickLoveCountdown();
setInterval(tickLoveCountdown, 1000);

/* ==================================
   PETALS
   ================================== */
(function spawnPetals() {
    const container = document.getElementById("petals");
    if (!container) return;
    const count = window.innerWidth < 600 ? 10 : 18;
    for (let i = 0; i < count; i++) {
        const p = document.createElement("div");
        p.className = "petal";
        p.style.left = Math.random() * 100 + "vw";
        p.style.background = i % 2 === 0 ? "var(--rose)" : "var(--gold)";
        p.style.animationDuration = (10 + Math.random() * 10) + "s";
        p.style.animationDelay = (Math.random() * 12) + "s";
        p.style.opacity = 0.35 + Math.random() * 0.35;
        p.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
        container.appendChild(p);
    }
})();

/* ==================================
   DATE TYPE-IN
   ================================== */
setTimeout(function () {
    let i = 0;
    let timer = setInterval(function () {
        if (i < dobText.length) {
            dobEl.textContent += dobText[i];
            i++;
        } else {
            clearInterval(timer);
        }
    }, 90);
}, 3200);

/* ==================================
   MUSIC TOGGLE
   ================================== */
const music = document.getElementById("bday-audio");
const musicBtn = document.getElementById("music-toggle");
musicBtn.addEventListener("click", function () {
    if (music.paused) {
        music.play().catch(() => {});
        musicBtn.classList.add("playing");
        musicBtn.querySelector("i").className = "fa-solid fa-music";
    } else {
        music.pause();
        musicBtn.classList.remove("playing");
    }
});

/* ==================================
   SCROLL CUE / MEMORIES SHORTCUT
   ================================== */
document.getElementById("scroll-cue").addEventListener("click", function () {
    document.getElementById("memories-section").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("btn__memories").addEventListener("click", function () {
    document.getElementById("memories-section").scrollIntoView({ behavior: "smooth" });
});

/* ==================================
   READING GATE — "do you have time?"
   ================================== */
$("#btn__letter").on("click", function () {
    $("#gate-modal").css("display", "flex").hide().fadeIn(300);
    setTimeout(() => $("#gate-modal .gate-card").addClass("active"), 60);
});

$("#gate-yes").on("click", function () {
    $("#gate-modal .gate-card").removeClass("active");
    setTimeout(() => {
        $("#gate-modal").fadeOut(300);
        openLetterModal();
    }, 350);
});

$("#gate-no").on("click", function () {
    $("#gate-modal .gate-card").removeClass("active");
    setTimeout(() => {
        $("#gate-modal").fadeOut(300);
        $("#comeback-modal").css("display", "flex").hide().fadeIn(400);
        setTimeout(() => $("#comeback-modal .comeback-card").addClass("active"), 60);
    }, 350);
});

$(".close-comeback").on("click", function () {
    $("#comeback-modal .comeback-card").removeClass("active");
    setTimeout(() => $("#comeback-modal").fadeOut(300), 350);
});

/* ==================================
   LOVE LETTER — ENVELOPE + FANNING NOTES
   ================================== */
function openLetterModal() {
    $(".box__letter").css("display", "flex").hide().fadeIn(400);
    setTimeout(() => $(".box__letter").addClass("show"), 100);
}

// Fan-out offsets for each note relative to screen center (desktop values; scaled down on small screens)
const fanOffsets = [
    { dx: -150, dy: -70, rot: -7 },
    { dx: 140, dy: -110, rot: 6 },
    { dx: -110, dy: 90, rot: -5 },
    { dx: 120, dy: 100, rot: 8 },
    { dx: 0, dy: -190, rot: -2 }
];

$("#wax-seal").on("click touchstart", function (e) {
    e.preventDefault();
    if ($("#envelope").hasClass("opened")) return;
    $("#envelope").addClass("opened");
    fireConfetti();

    setTimeout(function () {
        $("#envelope").css("display", "none");
        spawnNotes();
    }, 750);
});

function spawnNotes() {
    const scale = window.innerWidth < 560 ? 0.55 : 1;
    const notes = document.querySelectorAll(".draggable-note");
    notes.forEach((note, index) => {
        const offset = fanOffsets[index] || { dx: 0, dy: -100, rot: 0 };
        note.style.display = "block";
        setTimeout(() => {
            note.style.opacity = "1";
            note.style.transform = `translate(calc(-50% + ${offset.dx * scale}px), calc(-50% + ${offset.dy * scale}px)) scale(1) rotate(${offset.rot}deg)`;
            note.dataset.rotate = offset.rot;
            note.classList.add("spawned");
        }, 250 + index * 220);
    });
    setTimeout(() => $("#drag-hint").addClass("show"), 250 + notes.length * 220 + 300);
    setTimeout(() => $("#drag-hint").removeClass("show"), 6000);
}

function resetNotes() {
    document.querySelectorAll(".draggable-note").forEach((note) => {
        note.style.opacity = "0";
        note.style.transform = "translate(-50%, -50%) scale(0.1) translateY(120px)";
        note.style.display = "none";
        note.classList.remove("closed", "spawned");
    });
    $("#drag-hint").removeClass("show");
}

$(".close-letter").on("click", function () {
    $("#envelope").removeClass("opened").css("display", "block");
    $(".box__letter").removeClass("show");
    resetNotes();

    setTimeout(() => {
        $(".box__letter").fadeOut(400);
    }, 400);
});

/* Close an individual note */
$(document).on("click", ".closeNote", function (e) {
    e.stopPropagation();
    const note = e.target.closest(".draggable-note");
    if (note) {
        note.style.opacity = "0";
        note.style.transform = "translate(-50%, -50%) scale(0.1) translateY(100px)";
        setTimeout(() => { note.style.display = "none"; }, 400);
    }
});

/* Drag to scatter each note (mouse + touch) */
document.querySelectorAll(".draggable-note").forEach((item) => {
    let startX = 0, startY = 0, initialX = 0, initialY = 0, isDragging = false;

    function getTransformValues(el) {
        const style = window.getComputedStyle(el);
        const matrix = style.transform;
        if (!matrix || matrix === "none") return { x: 0, y: 0 };
        const values = matrix.split("(")[1].split(")")[0].split(",");
        return { x: parseFloat(values[4]) || 0, y: parseFloat(values[5]) || 0 };
    }

    function dragStart(e) {
        if (e.target.closest(".closeNote")) return;
        if (e.type === "mousedown") e.preventDefault();
        isDragging = true;
        item.classList.add("dragging");
        item.style.zIndex = 300 + Date.now() % 1000;
        $("#drag-hint").removeClass("show");
        const clientX = e.type === "touchstart" ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === "touchstart" ? e.touches[0].clientY : e.clientY;
        startX = clientX; startY = clientY;
        const t = getTransformValues(item);
        initialX = t.x; initialY = t.y;
        if (e.type === "mousedown") {
            document.addEventListener("mousemove", dragMove);
            document.addEventListener("mouseup", dragEnd);
        } else {
            document.addEventListener("touchmove", dragMove, { passive: false });
            document.addEventListener("touchend", dragEnd);
        }
    }

    function dragMove(e) {
        if (!isDragging) return;
        if (e.cancelable) e.preventDefault();
        const clientX = e.type === "touchmove" ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === "touchmove" ? e.touches[0].clientY : e.clientY;
        const dx = clientX - startX;
        const dy = clientY - startY;
        const rot = item.dataset.rotate || 0;
        item.style.transform = `translate(${initialX + dx}px, ${initialY + dy}px) scale(1.03) rotate(${rot}deg)`;
    }

    function dragEnd() {
        isDragging = false;
        item.classList.remove("dragging");
        const t = getTransformValues(item);
        const rot = item.dataset.rotate || 0;
        item.style.transform = `translate(${t.x}px, ${t.y}px) scale(1) rotate(${rot}deg)`;
        document.removeEventListener("mousemove", dragMove);
        document.removeEventListener("mouseup", dragEnd);
        document.removeEventListener("touchmove", dragMove);
        document.removeEventListener("touchend", dragEnd);
    }

    item.addEventListener("mousedown", dragStart);
    item.addEventListener("touchstart", dragStart, { passive: true });
    item.addEventListener("dragstart", (e) => e.preventDefault());
});

/* ==================================
   3D CAKE & CINEMATIC LIGHT LOGIC
   ================================== */
$("#btn__cake").on("click", function () {
    $("#cake-modal").css("display", "flex").hide().fadeIn(400);
    setTimeout(() => $("#cake-modal .letter__border").addClass("active"), 100);
    $("#flame").css("display", "block");
    $(".wish-text").addClass("hidden");
});

$("#flame").on("click touchstart", function (e) {
    e.preventDefault();
    $(this).fadeOut(300);

    $("#cake-modal").css("background", "#000000");
    $("#cake-modal .letter__border").css({
        "background": "#1a0d12",
        "box-shadow": "none",
        "border-color": "#241017"
    });
    $(".cake-3d").css("filter", "brightness(0.1)");
    $(".instruction, .cake-title").css("opacity", "0");

    setTimeout(() => {
        $("#cake-modal").css("background", "radial-gradient(circle, #3c0e22 0%, #000 100%)");
        $("#cake-modal .letter__border").addClass("party-mode");
        $(".cake-3d").css("filter", "brightness(1.1) drop-shadow(0 0 15px rgba(225,90,115,0.5))");
        $(".wish-text").removeClass("hidden").hide().fadeIn();
        fireConfetti();
    }, 1500);
});

$(".btn-close-cake").on("click", function () {
    $("#cake-modal .letter__border").removeClass("active party-mode");

    setTimeout(() => {
        $("#cake-modal").fadeOut(400);
        setTimeout(() => {
            $("#cake-modal").css("background", "");
            $("#cake-modal .letter__border").css({ "background": "", "box-shadow": "", "border-color": "" });
            $(".cake-3d").css("filter", "");
            $(".instruction, .cake-title").css("opacity", "1");
        }, 400);
    }, 100);
});

/* ==================================
   ADVANCED SCRATCH CARD LOGIC
   ================================== */
$("#btn__scratch").on("click", function () {
    $("#scratch-modal").css("display", "flex").hide().fadeIn(400);
    setTimeout(() => $("#scratch-modal .letter__border").addClass("active"), 100);

    $(".scratch-secret").removeClass("pop-gift");
    $("#scratch-canvas").show().css("opacity", "1");
    $(".scratch-instruction").text("Scratch the gold foil to reveal your gift!");
    initScratchCard();
});

$(".btn-close-scratch").on("click", function () {
    $("#scratch-modal .letter__border").removeClass("active");
    setTimeout(() => $("#scratch-modal").fadeOut(400), 400);
});

function initScratchCard() {
    const canvas = document.getElementById("scratch-canvas");
    const ctx = canvas.getContext("2d");
    const container = document.getElementById("scratch-container");

    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    let gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#D4AF37");
    gradient.addColorStop(0.5, "#FFDF73");
    gradient.addColorStop(1, "#AA7700");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
    ctx.font = "bold 22px Poppins";
    ctx.textAlign = "center";
    ctx.fillText("✨ SCRATCH ME ✨", canvas.width / 2, canvas.height / 2 + 8);

    let isDrawing = false;
    let isRevealed = false;

    function getBrushPos(e) {
        let rect = canvas.getBoundingClientRect();
        let x = (e.clientX || e.touches[0].clientX) - rect.left;
        let y = (e.clientY || e.touches[0].clientY) - rect.top;
        return { x, y };
    }

    function scratch(e) {
        if (!isDrawing || isRevealed) return;
        e.preventDefault();
        let pos = getBrushPos(e);
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 25, 0, 2 * Math.PI);
        ctx.fill();
    }

    function checkReveal() {
        if (isRevealed) return;
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let transparentPixels = 0;
        for (let i = 3; i < imageData.data.length; i += 4) {
            if (imageData.data[i] === 0) transparentPixels++;
        }
        const percentage = (transparentPixels / (canvas.width * canvas.height)) * 100;

        if (percentage > 45) {
            isRevealed = true;
            $(canvas).animate({ opacity: 0 }, 500, function () { $(this).hide(); });

            setTimeout(() => {
                $(".scratch-secret").addClass("pop-gift");
                $(".scratch-instruction").text("Yay! You found it! 🎉");
                confetti({ particleCount: 100, spread: 60, origin: { y: 0.7 }, zIndex: 1500 });
            }, 200);
        }
    }

    canvas.addEventListener("mousedown", () => isDrawing = true);
    canvas.addEventListener("touchstart", () => isDrawing = true);
    canvas.addEventListener("mouseup", () => { isDrawing = false; checkReveal(); });
    canvas.addEventListener("touchend", () => { isDrawing = false; checkReveal(); });
    canvas.addEventListener("mousemove", scratch);
    canvas.addEventListener("touchmove", scratch);
}

/* ==================================
   FLOATING LOVE NOTES
   ================================== */
$(".love-note").on("click touchstart", function (e) {
    e.preventDefault();
    let msg = $(this).attr("data-msg");
    let toast = $("#toast-note");
    toast.text(msg).fadeIn(300);
    setTimeout(() => toast.fadeOut(500), 3000);
});

/* Helper */
function fireConfetti() {
    confetti({
        particleCount: 180, spread: 90, origin: { y: 0.6 },
        colors: ['#E15A73', '#B23A54', '#fff', '#C79A4B'],
        disableForReducedMotion: true,
        zIndex: 2000
    });
}

/* Try to start music on first interaction (autoplay-safe) */
window.addEventListener('click', function () {
    if (music.paused) { music.play().then(() => musicBtn.classList.add("playing")).catch(() => {}); }
}, { once: true });
