// =========================
// STAGE 2 — GERMANY INVESTOR MEETING
// =========================

let wrongChoicesStage2 = [];
let selectedGermanyIntro = 0;
let selectedGermanyMarketing = {};
let selectedGermanyTarget = {};
let selectedGermanyQA1 = "";
let selectedGermanyQA2 = "";
let selectedGermanyQA3 = "";

// =========================
// START STAGE
// =========================

function startStage2() {

    currentScene = startStage2;
    SCORE = 0;
    wrongChoicesStage2 = [];
    selectedGermanyIntro = 0;
    selectedGermanyMarketing = {};
    selectedGermanyTarget = {};
    selectedGermanyQA1 = "";
    selectedGermanyQA2 = "";
    selectedGermanyQA3 = "";

    clearScreen();

    background.style.background = "black";
    background.style.backgroundImage = "none";

    title.innerText = "German Investor Meeting";

    text.innerHTML = `
    Context:<br><br>

    - You are a startup CEO.<br>
    - The investor is from Germany.<br>
    - The investor values precision, structure, efficiency, and long-term planning.<br><br>

    You walk into a formal meeting room and sit at the investor's table.
    `;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="germanyGreeting()">Start Meeting</button>
            <button onclick="showStageSelection()">Back</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}


// =========================
// 2.1 GREETING
// =========================

function germanyGreeting() {

    currentScene = germanyGreeting;
    clearScreen();

    setScene("assets/img/roomgm.jpg");

    title.innerText = "Greeting";

    text.innerHTML = t("The investor stands up as you approach the table. What do you do?", "นักลงทุนลุกขึ้นยืนเมื่อคุณเดินเข้าไปใกล้โต๊ะ คุณจะทำอย่างไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="germanyGreetingAnswer('A')">${t("Shake hands", "จับมือ")}</button>
            <button onclick="germanyGreetingAnswer('B')">${t("Go straight to business", "เริ่มการคุยธุรกิจเลย")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="startStage2()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}

function germanyGreetingAnswer(choice) {

    if (choice === "A") {
        SCORE += 1;
        setScene("assets/img/shakegm.jpg");
    } else if (choice === "B") {
        setScene("assets/img/startgm.jpg");
        wrongChoicesStage2.push("Going straight to business appears rude in German professional culture.");
    }

    setTimeout(() => {
        germanySelfIntro();
    }, 1000);
}


// =========================
// 2.2 SELF INTRO
// =========================

function germanySelfIntro() {

    currentScene = germanySelfIntro;
    selectedGermanyIntro = 0;
    clearScreen();

    setScene("assets/img/roomgm.jpg");

    title.innerText = "Introduction";

    text.innerHTML = t("My name is Alex Morgan. I am the CEO and founder of an automotive development company focused on engineering excellence, performance, and long-term innovation.", "ผมชื่ออเล็กซ์ มอร์แกน เป็นประธานเจ้าหน้าที่บริหาร (CEO) และผู้ก่อตั้งบริษัทพัฒนายานยนต์ ที่มุ่งเน้นความเป็นเลิศด้านวิศวกรรม สมรรถนะ และนวัตกรรมระยะยาว");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectGermanyIntro(1)">${t("We would like to express our interest in jointly investing in a vehicle development project with your company.", "พวกเราขอแสดงความสนใจในการร่วมลงทุนกับบริษัทของท่านในโครงการพัฒนายานยนต์")}</button>
            <button onclick="selectGermanyIntro(2)">${t("We're really interested in working with you and putting some investment into this car project.", "พวกเราสนใจอย่างมากที่จะได้ร่วมงานกับคุณ และต้องการนำเงินลงทุนบางส่วนมาลงในโครงการรถยนต์นี้")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmGermanyIntro()">Continue</button>
            <button onclick="germanyGreeting()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}

function selectGermanyIntro(choice) {
    selectedGermanyIntro = choice;
}

function confirmGermanyIntro() {
    if (selectedGermanyIntro === 1) {
        SCORE += 0.5;
    } else if (selectedGermanyIntro === 2) {
        wrongChoicesStage2.push("Informal language reduces professionalism for German investors.");
    }
    germanyProjectName();
}


// =========================
// 2.3 PROJECT NAME
// =========================

function germanyProjectName() {

    currentScene = germanyProjectName;
    clearScreen();

    setScene("assets/img/procall.jpg");

    title.innerText = "Project Introduction";

    text.innerHTML = t("Our project is called <b>PHANTOM BLADE</b>.", "โครงการของเรามีชื่อว่า <b>PHANTOM BLADE</b>");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="germanyMarketing()">Continue</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}


// =========================
// 2.4 MARKETING MESSAGE
// =========================

function germanyMarketing() {

    currentScene = germanyMarketing;
    selectedGermanyMarketing = {};
    clearScreen();

    setScene("assets/img/roomgm.jpg");

    title.innerText = "Marketing Message";

    text.innerHTML = `Select the most appropriate keywords:`;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">

            <p>Group 1</p>
            <button onclick="selectGermanyMarketing(1,'Luxury')">${t("Luxury", "หรูหรา")}</button>
            <button onclick="selectGermanyMarketing(1,'Simple')">${t("Simple", "ธรรมดา")}</button>

            <p>Group 2</p>
            <button onclick="selectGermanyMarketing(2,'Fast')">${t("Fast", "รวดเร็ว")}</button>
            <button onclick="selectGermanyMarketing(2,'Sluggish')">${t("Sluggish", "เชื่องช้า")}</button>

            <p>Group 3</p>
            <button onclick="selectGermanyMarketing(3,'futuristic')">${t("Futuristic", "ล้ำสมัย")}</button>
            <button onclick="selectGermanyMarketing(3,'Behind')">${t("Behind the times", "ล้าสมัย")}</button>

        </div>
        <div class="stage-buttons">
            <button onclick="confirmGermanyMarketing()">Confirm</button>
            <button onclick="germanyProjectName()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}

function selectGermanyMarketing(group, value) {
    selectedGermanyMarketing[group] = value;
}

function confirmGermanyMarketing() {

    if (selectedGermanyMarketing[1] === "Luxury") {
        SCORE += 0.5;
    } else if (selectedGermanyMarketing[1] === "Simple") {
        wrongChoicesStage2.push("Simple does not match luxury automotive branding.");
    }

    if (selectedGermanyMarketing[2] === "Fast") {
        SCORE += 0.5;
    } else if (selectedGermanyMarketing[2] === "Sluggish") {
        wrongChoicesStage2.push("Negative performance wording reduces confidence.");
    }

    if (selectedGermanyMarketing[3] === "futuristic") {
        SCORE += 1;
    } else if (selectedGermanyMarketing[3] === "Behind") {
        wrongChoicesStage2.push("Behind the times suggests weak innovation.");
    }

    germanyTarget();
}


// =========================
// 2.5 TARGET MARKET
// =========================

function germanyTarget() {

    currentScene = germanyTarget;
    selectedGermanyTarget = {};
    clearScreen();

    setScene("assets/img/roomgm.jpg");

    title.innerText = "Target Market";

    text.innerHTML = `Select target groups:`;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">

            <p>Group 1</p>
            <button onclick="selectGermanyTarget(1,'male')">${t("Male", "ผู้ชาย")}</button>
            <button onclick="selectGermanyTarget(1,'female')">${t("Female", "ผู้หญิง")}</button>

            <p>Group 2</p>
            <button onclick="selectGermanyTarget(2,'collector')">${t("Collectors", "นักสะสม")}</button>
            <button onclick="selectGermanyTarget(2,'destroyer')">${t("Destroyers", "นักทำลาย")}</button>

        </div>
        <div class="stage-buttons">
            <button onclick="confirmGermanyTarget()">Continue</button>
            <button onclick="germanyMarketing()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}

function selectGermanyTarget(group, value) {
    selectedGermanyTarget[group] = value;
}

function confirmGermanyTarget() {

    if (selectedGermanyTarget[1] === "male") {
        SCORE += 0.5;
    } else if (selectedGermanyTarget[1] === "female") {
        wrongChoicesStage2.push("Target segmentation should be based on behavior rather than gender assumptions.");
    }

    if (selectedGermanyTarget[2] === "collector") {
        SCORE += 1;
    } else if (selectedGermanyTarget[2] === "destroyer") {
        wrongChoicesStage2.push("Destroyers is unrealistic market positioning.");
    }

    germanyQA1();
}


// =========================
// 2.6 Q&A
// =========================

function germanyQA1() {

    currentScene = germanyQA1;
    selectedGermanyQA1 = "";
    clearScreen();

    setScene("assets/img/Q1gm.jpg");

    title.innerText = "Investor Question";

    text.innerHTML = t("How will you compete with existing automotive brands?", "คุณจะแข่งขันกับแบรนด์รถยนต์ที่มีอยู่ในตลาดได้อย่างไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectGermanyQA1('A')">${t("Our vehicle is fuel-efficient, luxurious, powerful, and suitable for everyday use.", "รถยนต์ของเราประหยัดน้ำมัน หรูหรา ทรงพลัง และเหมาะสำหรับการใช้งานในชีวิตประจำวัน")}</button>
            <button onclick="selectGermanyQA1('B')">${t("Do I really need to compete with those brands?", "ผมจำเป็นต้องแข่งกับพวกนั้นจริงๆหรอ")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmGermanyQA1()">Continue</button>
            <button onclick="germanyTarget()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}

function selectGermanyQA1(choice) {
    selectedGermanyQA1 = choice;
}

function confirmGermanyQA1() {
    if (selectedGermanyQA1 === "A") {
        SCORE += 0.5;
    } else if (selectedGermanyQA1 === "B") {
        wrongChoicesStage2.push("Dismissive attitude reduces investor trust.");
    }
    germanyQA2();
}


function germanyQA2() {

    currentScene = germanyQA2;
    selectedGermanyQA2 = "";
    clearScreen();

    setScene("assets/img/Q2gm.jpg");

    title.innerText = "Investor Question";

    text.innerHTML = t("Can you realistically deliver what you have proposed?", "คุณสามารถทำสิ่งที่คุณเสนอไว้ได้สำเร็จริงหรือไม่?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectGermanyQA2('A')">${t("Yes. I am confident in my team, our organization, and our technical capabilities.", "ใช่ ผมมีความมั่นใจในทีมงาน องค์กรของเรา และศักยภาพทางเทคนิคของเรา")}</button>
            <button onclick="selectGermanyQA2('B')">${t("Many people say it should be possible.", "ทุกคนก็บอกว่าทำได้นะครับ")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmGermanyQA2()">Continue</button>
            <button onclick="germanyQA1()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}

function selectGermanyQA2(choice) {
    selectedGermanyQA2 = choice;
}

function confirmGermanyQA2() {
    if (selectedGermanyQA2 === "A") {
        SCORE += 2;
    } else if (selectedGermanyQA2 === "B") {
        wrongChoicesStage2.push("Uncertain language signals weak leadership.");
    }
    germanyQA3();
}


function germanyQA3() {

    currentScene = germanyQA3;
    selectedGermanyQA3 = "";
    clearScreen();

    setScene("assets/img/Q3gm.jpg");

    title.innerText = "Investor Question";

    text.innerHTML = t("How much funding do you require for this project?", "คุณต้องการเงินทุนเท่าไหร่สำหรับโครงการนี้?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectGermanyQA3('A')">${t("We estimate an investment requirement of approximately 3.5 billion THB.", "ทางเราประเมินว่าต้องใช้เงินลงทุนประมาณ 3.5 พันล้านบาท")}</button>
            <button onclick="selectGermanyQA3('B')">${t("Any amount you believe in is fine.", "ตามกำลังศรัทธาเลยครับ")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmGermanyQA3()">Continue</button>
            <button onclick="germanyQA2()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}

function selectGermanyQA3(choice) {
    selectedGermanyQA3 = choice;
}

function confirmGermanyQA3() {
    if (selectedGermanyQA3 === "A") {
        SCORE += 2.5;
    } else if (selectedGermanyQA3 === "B") {
        wrongChoicesStage2.push("Lack of financial clarity is a major red flag for investors.");
    }
    germanyResult();
}


// =========================
// RESULT
// =========================

function germanyResult() {

    clearScreen();

    title.innerText = "Final Result";

    let resultText = "";

    if (SCORE >= 7) {
        resultText = "Investors are impressed and ready to proceed.";
    } else if (SCORE >= 4) {
        resultText = "Investors are interested but expect improvements.";
    } else if (SCORE >= 3) {
        resultText = "Investors will review before deciding.";
    } else {
        resultText = "The investor leaves the room silently.";
    }

    let feedbackHTML = "<br><br><b>Feedback:</b><br>";

    if (wrongChoicesStage2.length === 0) {
        feedbackHTML += "Excellent decisions throughout the meeting.";
    } else {
        wrongChoicesStage2.forEach(item => {
            feedbackHTML += "- " + item + "<br>";
        });
    }

    text.innerHTML = `
        ${resultText}<br><br>
        Final Score: ${SCORE}
        ${feedbackHTML}
    `;

    progress.stage2 = true;
    saveProgress();

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="showStageSelection()">Back to Stage Selection</button>
        </div>
    </div>
    `;

    buttons.innerHTML = ``;
}
