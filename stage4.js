// =========================
// STAGE 4 — CHINA INVESTOR MEETING
// =========================

let wrongChoicesStage4 = [];
let selectedChinaIntro = 0;
let selectedChinaMarketing = {};
let selectedChinaTarget = {};
let selectedChinaQA1 = "";
let selectedChinaQA2 = "";
let selectedChinaQA3 = "";

function startStage4() {

    currentScene = startStage4;
    SCORE = 0;
    wrongChoicesStage4 = [];
    selectedChinaIntro = 0;
    selectedChinaMarketing = {};
    selectedChinaTarget = {};
    selectedChinaQA1 = "";
    selectedChinaQA2 = "";
    selectedChinaQA3 = "";

    clearScreen();

    background.style.background = "black";
    background.style.backgroundImage = "none";

    title.innerText = "Stage 4 — Chinese Investor Meeting";

    text.innerHTML = `
    Context:<br><br>

    - The player is a startup CEO.<br>
    - The investor values relationships, mutual respect, and long-term trust.

    You enter the meeting room and greet politely.<br><br>
    `;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="chinaGreeting()">Start Meeting</button>
            <button onclick="showStageSelection()">Back</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// GREETING
// =========================

function chinaGreeting() {

    currentScene = chinaGreeting;
    clearScreen();

    setScene("assets/img/greet4.jpg");

    title.innerText = "Greeting";

    text.innerHTML = t("The investor greets you. What do you do?", "นักลงทุนทักทายคุณ คุณจะทำอย่างไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="chinaGreetingAnswer('A')">${t("Nod and shake hands using both hands", "พยักหน้าและจับมือโดยใช้สองมือ")}</button>
            <button onclick="chinaGreetingAnswer('B')">${t("Go straight to business", "เข้าสู่ธุรกิจโดยตรง")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="startStage4()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function chinaGreetingAnswer(choice) {

    if (choice === "A") {
        SCORE += 1;
        setScene("assets/img/shakehand.jpg");
    } else if (choice === "B") {
        setScene("assets/img/business4-start.jpg");
        wrongChoicesStage4.push("Skipping relationship-building can reduce trust in Chinese business culture.");
    }

    setTimeout(() => {
        chinaSelfIntro();
    }, 1000);
}


// =========================
// INTRODUCTION
// =========================

function chinaSelfIntro() {

    currentScene = chinaSelfIntro;
    selectedChinaIntro = 0;
    clearScreen();

    setScene("assets/img/china-room.jpg");

    title.innerText = "Introduction";

    text.innerHTML = t("My name is Alex Morgan. I represent an infrastructure company focused on sustainable innovation.", "ผมอเล็กซ์ มอร์แกน ผมเป็นตัวแทนของบริษัทโครงสร้างพื้นฐานที่มุ่งเน้นนวัตกรรมอย่างยั่งยืน");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectChinaIntro(1)">${t("We are interested in establishing a strategic partnership with you.", "เรามีความสนใจในการสร้างความร่วมมือเชิงกลยุทธ์กับคุณ")}</button>
            <button onclick="selectChinaIntro(2)">${t("We're looking to partner with you and talk about investment.", "เราต้องการเป็นพันธมิตรกับคุณและหารือเกี่ยวกับการลงทุน")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmChinaIntro()">Continue</button>
            <button onclick="chinaGreeting()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectChinaIntro(choice) {
    selectedChinaIntro = choice;
}

function confirmChinaIntro() {
    if (selectedChinaIntro === 1) {
        SCORE += 1;
    } else if (selectedChinaIntro === 2) {
        wrongChoicesStage4.push("Less formal language may reduce perceived professionalism.");
    }
    chinaProjectName();
}


// =========================
// PROJECT NAME
// =========================

function chinaProjectName() {

    currentScene = chinaProjectName;
    clearScreen();

    setScene("assets/img/nmri-project.jpg");

    title.innerText = "Project Introduction";

    text.innerHTML = t("Our project is called the <b>NATION MAGNETIC RAIL INITIATIVE (NMRI)</b>.", "โปรเจกต์ของเราชื่อ <b>NATION MAGNETIC RAIL INITIATIVE (NMRI)</b>");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="chinaMarketing()">Continue</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// MARKETING
// =========================

function chinaMarketing() {

    currentScene = chinaMarketing;
    selectedChinaMarketing = {};
    clearScreen();

    setScene("assets/img/china-room.jpg");

    title.innerText = "Marketing Message";

    text.innerHTML = `Select the most appropriate keywords (choose one from each group):`;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">

            <p>Group 1</p>
            <button onclick="selectChinaMarketing('g1','good')">${t("Energy-efficient", "ประหยัดพลังงาน")}</button>
            <button onclick="selectChinaMarketing('g1','bad')">${t("Energy-intensive", "ใช้พลังงานสูง")}</button>

            <p>Group 2</p>
            <button onclick="selectChinaMarketing('g2','good')">${t("Fast", "เร็ว")}</button>
            <button onclick="selectChinaMarketing('g2','bad')">${t("Slow", "ช้า")}</button>

            <p>Group 3</p>
            <button onclick="selectChinaMarketing('g3','good')">${t("Convenient", "สะดวก")}</button>
            <button onclick="selectChinaMarketing('g3','bad')">${t("Outside the city", "อยู่นอกเมือง")}</button>

        </div>
        <div class="stage-buttons">
            <button onclick="confirmChinaMarketing()">Confirm</button>
            <button onclick="chinaProjectName()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectChinaMarketing(group, value) {
    selectedChinaMarketing[group] = value;
}

function confirmChinaMarketing() {

    if (selectedChinaMarketing.g1 === "good") SCORE += 1;
    if (selectedChinaMarketing.g2 === "good") SCORE += 0.5;
    if (selectedChinaMarketing.g3 === "good") SCORE += 0.5;

    chinaTarget();
}


// =========================
// TARGET MARKET
// =========================

function chinaTarget() {

    currentScene = chinaTarget;
    selectedChinaTarget = {};
    clearScreen();

    setScene("assets/img/china-room.jpg");

    title.innerText = "Target Market";

    text.innerHTML = t("Select the target market", "เลือกกลุ่มตลาดเป้าหมาย");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">

            <p>Group 1</p>
            <button onclick="selectChinaTarget('g1','public')">${t("Public transportation users", "ผู้ใช้บริการขนส่งสาธารณะ")}</button>
            <button onclick="selectChinaTarget('g1','car')">${t("Car owners", "เจ้าของรถยนต์")}</button>

            <p>Group 2</p>
            <button onclick="selectChinaTarget('g2','office')">${t("Office workers", "พนักงานออฟฟิศ")}</button>
            <button onclick="selectChinaTarget('g2','exec')">${t("Senior executives", "ผู้บริหารระดับสูง")}</button>

        </div>
        <div class="stage-buttons">
            <button onclick="confirmChinaTarget()">Continue</button>
            <button onclick="chinaMarketing()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectChinaTarget(group, value) {
    selectedChinaTarget[group] = value;
}

function confirmChinaTarget() {

    if (selectedChinaTarget.g1 === "public") SCORE += 0.5;
    if (selectedChinaTarget.g2 === "office") SCORE += 0.5;

    chinaExplanation();
}


// =========================
// EXPLANATION
// =========================

function chinaExplanation() {

    currentScene = chinaExplanation;
    clearScreen();

    title.innerText = "Project Explanation";

    text.innerHTML = t("This project develops a high-speed mass transit system using magnetic electric technology. It reduces friction, improves energy efficiency, and lowers emissions.", "โครงการนี้พัฒนาระบบขนส่งมวลชนความเร็วสูงโดยใช้เทคโนโลยีแม่เหล็กไฟฟ้า ซึ่งช่วยลดแรงเสียดทาน เพิ่มประสิทธิภาพการใช้พลังงาน และลดการปล่อยมลพิษ");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="chinaQA1()">Continue</button>
            <button onclick="chinaTarget()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// Q&A
// =========================

function chinaQA1() {

    currentScene = chinaQA1;
    selectedChinaQA1 = "";
    clearScreen();

    setScene("assets/img/outlinechina.jpg");

    text.innerHTML = t("Can you outline an investment and budget plan?", "คุณสามารถสรุปแผนการลงทุนและงบประมาณได้หรือไม่?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectChinaQA1('A')">${t("Estimated investment allocation: Civil works and infrastructure: 55% / Rail system and technology: 25% / Electrical and control systems: 10% / Design, research, and regulatory approvals: 5% / Contingency fund and project management: 5%", "งบลงทุนโดยประมาณ งานโยธาและโครงสร้างพื้นฐาน: 55% ระบบรางและเทคโนโลยี: 25% ระบบไฟฟ้าและควบคุม: 10% ค่าออกแบบ วิจัย และขออนุญาต: 5% เงินสำรองและบริหารโครงการ: 5%")}</button>
            <button onclick="selectChinaQA1('B')">${t("Only concept prepared.", "จัดทำเพียงแนวคิดเบื้องต้นเท่านั้น")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmChinaQA1()">Continue</button>
            <button onclick="chinaExplanation()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectChinaQA1(choice) {
    selectedChinaQA1 = choice;
}

function confirmChinaQA1() {
    if (selectedChinaQA1 === "A") {
        SCORE += 1;
    } else if (selectedChinaQA1 === "B") {
        wrongChoicesStage4.push("Investors expect structured planning.");
    }
    chinaQA2();
}


function chinaQA2() {

    currentScene = chinaQA2;
    selectedChinaQA2 = "";
    clearScreen();

    setScene("assets/img/strengths.jpg");

    text.innerHTML = t("What are the key technological strengths?", "จุดแข็งด้านเทคโนโลยีที่สำคัญคืออะไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectChinaQA2('A')">${t("Smart city integration and AI systems.", "เหมาะกับ Smart City รองรับระบบอัตโนมัติและ AI Control")}</button>
            <button onclick="selectChinaQA2('B')">${t("Read the document.", "ถ้าอ่านเอกสารจะรู้นะครับมีระบุไว้")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmChinaQA2()">Continue</button>
            <button onclick="chinaQA1()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectChinaQA2(choice) {
    selectedChinaQA2 = choice;
}

function confirmChinaQA2() {
    if (selectedChinaQA2 === "A") {
        SCORE += 2;
    } else if (selectedChinaQA2 === "B") {
        wrongChoicesStage4.push("Avoid dismissive responses.");
    }
    chinaQA3();
}


function chinaQA3() {

    currentScene = chinaQA3;
    selectedChinaQA3 = "";
    clearScreen();

    setScene("assets/img/outlook.jpg");

    text.innerHTML = t("What is your market outlook?", "มุมมองแนวโน้มตลาดของคุณเป็นอย่างไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectChinaQA3('A')">${t("Clean transportation investment is increasing.", "การลงทุนในระบบขนส่งที่เป็นมิตรต่อสิ่งแวดล้อมกำลังเพิ่มขึ้น")}</button>
            <button onclick="selectChinaQA3('B')">${t("It may grow slowly.", "อาจเติบโตอย่างช้าๆ")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmChinaQA3()">Continue</button>
            <button onclick="chinaQA2()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectChinaQA3(choice) {
    selectedChinaQA3 = choice;
}

function confirmChinaQA3() {
    if (selectedChinaQA3 === "A") {
        SCORE += 2;
    } else if (selectedChinaQA3 === "B") {
        wrongChoicesStage4.push("Uncertain outlook reduces confidence.");
    }
    chinaResult();
}


// =========================
// RESULT
// =========================

function chinaResult() {

    clearScreen();

    title.innerText = "Final Result";

    let resultText = "";

    if (SCORE >= 8) resultText = "Investors are impressed.";
    else if (SCORE >= 5) resultText = "Investors are interested.";
    else if (SCORE >= 2) resultText = "Investors will review.";
    else resultText = "The investor leaves the room.";

    let feedbackHTML = "<br><br><b>Feedback:</b><br>";

    if (wrongChoicesStage4.length === 0) {
        feedbackHTML += "Excellent communication and preparation.";
    } else {
        wrongChoicesStage4.forEach(item => {
            feedbackHTML += "- " + item + "<br>";
        });
    }

    text.innerHTML = `
        ${resultText}<br><br>
        Final Score: ${SCORE}
        ${feedbackHTML}
    `;

    progress.stage4 = true;
    saveProgress();

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="showStageSelection()">Back to Menu</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}
