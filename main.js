let SCORE = 0;
let currentStage = 0;

let progress = {
    stage1: false,
    stage2: false,
    stage3: false,
    stage4: false,
    stage5: false
};
// =========================
// LANGUAGE SYSTEM
// =========================

let currentLang = localStorage.getItem("lang") || "en";
let currentScene = null;

function toggleLanguage() {

    currentLang = currentLang === "en" ? "th" : "en";
    localStorage.setItem("lang", currentLang);

    if (currentScene) {
        currentScene(); // รีโหลดฉากปัจจุบัน
    }
}

function t(en, th) {
    return currentLang === "th" ? th : en;
}

// โหลด progress
function loadProgress() {
    const save = localStorage.getItem("gameProgress");
    if (save) {
        progress = JSON.parse(save);
    }
}

// เซฟ progress
function saveProgress() {
    localStorage.setItem("gameProgress", JSON.stringify(progress));
}

const background = document.getElementById("background");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const text = document.getElementById("text");
const choices = document.getElementById("choices");
const buttons = document.getElementById("buttons");

function clearScreen() {
    text.innerHTML = "";
    choices.innerHTML = "";
    buttons.innerHTML = "";
}

// START SCREEN (MAIN MENU)

function showStartScreen() {

    background.style.backgroundImage = "url('assets/img/start.png')";
    background.style.backgroundSize = "cover";
    background.style.backgroundPosition = "center";

    title.innerText = "Business Meeting Simulation";
    subtitle.innerText = "The Future of Leadership Begins Here";
    subtitle.style.display = "block";

    text.innerText = "Welcome to the executive negotiation experience.";

    clearScreen();

    buttons.innerHTML = `
        <div class="main-menu">

            <button class="play-btn" onclick="startCutscene()">Play</button>
    `;
}

// CUTSCENE

function startCutscene() {

    clearScreen();

    const cutscene = document.createElement("div");
    cutscene.id = "cutscene";

    const skipBtn = document.createElement("button");
    skipBtn.id = "skip-btn";
    skipBtn.innerText = "⏭ Skip";

    skipBtn.onclick = () => {

        if (cutsceneTimer) clearTimeout(cutsceneTimer);

        cutscene.style.opacity = "0";

        setTimeout(() => {
            cutscene.remove();
            showStageSelection();
        }, 400);
    };

    cutscene.appendChild(skipBtn);
    document.body.appendChild(cutscene);

    const scenes = [
        { img: "assets/img/idea.jpg", text: "Every empire begins with an idea." },
        { img: "assets/img/innovation.jpg", text: "Innovation demands courage." },
        { img: "assets/img/potential.jpg", text: "Science reshapes human potential." },
        { img: "assets/img/vision.jpg", text: "Investors seek vision." },
        { img: "assets/img/faster.jpg", text: "Markets move faster than ever." },
        { img: "assets/img/visible.jpg", text: "Success becomes visible." },
        { img: "assets/img/power.jpg", text: "Power builds influence." },
        { img: "assets/img/city_night.jpg", text: "Your empire begins now." }
    ];

    let i = 0;

    function nextScene() {

        if (i >= scenes.length) {

            if (cutsceneTimer) clearTimeout(cutsceneTimer);

            cutscene.style.opacity = "0";

            setTimeout(() => {
                cutscene.remove();
                showStageSelection();
            }, 400);

            return;
        }

        const oldScene = cutscene.querySelector(".scene");
        if (oldScene) oldScene.remove();

        const sceneDiv = document.createElement("div");
        sceneDiv.className = "scene";
        sceneDiv.style.backgroundImage = `url('${scenes[i].img}')`;

        const sceneText = document.createElement("div");
        sceneText.className = "scene-text";
        sceneText.innerText = scenes[i].text;

        sceneDiv.appendChild(sceneText);
        cutscene.appendChild(sceneDiv);

        i++;

        cutsceneTimer = setTimeout(nextScene, 3000);
    }

    nextScene();
}


// =========================
// STAGE SELECTION
// =========================
function showStageSelection() {

    clearScreen();

    subtitle.style.display = "none";
    
    background.style.backgroundImage =
    "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('assets/img/stage-select.jpg')";

    background.style.backgroundSize = "cover";
    background.style.backgroundPosition = "center";

    title.innerText = "Choose Your Market";
    text.innerText = "Select a country to begin your business expansion.";

  choices.innerHTML = `
<div class="stage-grid">

    <div class="stage-card"
         style="background-image:url('assets/img/usa.jpg')"
         onclick="startStage(1)">
        <div class="stage-label">Stage 1</div>
        <div class="stage-name">USA Investor Meeting</div>
    </div>

    <div class="stage-card ${progress.stage1 ? "" : "locked"}"
         style="background-image:url('assets/img/germany.jpg')"
         onclick="${progress.stage1 ? "startStage(2)" : ""}">
        <div class="stage-label">Stage 2</div>
        <div class="stage-name">Germany Investor Meeting</div>
    </div>

    <div class="stage-card ${progress.stage2 ? "" : "locked"}"
         style="background-image:url('assets/img/japan.jpg')"
         onclick="${progress.stage2 ? "startStage(3)" : ""}">
        <div class="stage-label">Stage 3</div>
        <div class="stage-name">Japan Investor Meeting</div>
    </div>

    <div class="stage-card ${progress.stage3 ? "" : "locked"}"
         style="background-image:url('assets/img/china.png')"
         onclick="${progress.stage3 ? "startStage(4)" : ""}">
        <div class="stage-label">Stage 4</div>
        <div class="stage-name">China Investor Meeting</div>
    </div>

    <div class="stage-card ${progress.stage4 ? "" : "locked"}"
         style="background-image:url('assets/img/korea.png')"
         onclick="${progress.stage4 ? "startStage(5)" : ""}">
        <div class="stage-label">Stage 5</div>
        <div class="stage-name">Korea Investor Meeting</div>
    </div>

</div>
`;

    buttons.innerHTML = `
         <button class="back-btn" onclick="showStartScreen()">Back</button>
    `;
}



// =========================
// START STAGE
// =========================
function startStage(stageNumber) {

    currentStage = stageNumber;

    if (stageNumber === 1) {
        currentScene = startStage1;
        startStage1();
    }
    else if (stageNumber === 2) {
        currentScene = startStage2;
        startStage2();
    }
    else if (stageNumber === 3) {
        currentScene = startStage3;
        startStage3();
    }
    else if (stageNumber === 4) {
        currentScene = startStage4;
        startStage4();
    }
    else if (stageNumber === 5) {
        currentScene = startStage5;
        startStage5();
    }
}




window.onload = function () {
    loadProgress();
    showStartScreen();
};
