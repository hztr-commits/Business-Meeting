// =========================
// STAGE 3 — JAPAN INVESTOR MEETING
// =========================

let wrongChoicesStage3 = [];
let selectedJapanIntro = 0;
let selectedJapanFeature = {};
let selectedJapanDetail = {};
let selectedJapanQA1 = "";
let selectedJapanQA2 = "";
let selectedJapanQA3 = "";

function startStage3() {

    currentScene = startStage3;
    SCORE = 0;
    wrongChoicesStage3 = [];
    selectedJapanIntro = 0;
    selectedJapanFeature = {};
    selectedJapanDetail = {};
    selectedJapanQA1 = "";
    selectedJapanQA2 = "";
    selectedJapanQA3 = "";

    clearScreen();

    background.style.background = "black";
    background.style.backgroundImage = "none";

    title.innerText = "Japan Investor Meeting";

    text.innerHTML = `
    Context:<br>
    - The investor is Japanese.<br>
    - The investor values politeness, trust, respect, and long-term stability.<br>
    - You enter the meeting room calmly and sit properly.
    `;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="japanGreeting()">Start Meeting</button>
            <button onclick="showStageSelection()">Back</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// 3.1 GREETING
// =========================

function japanGreeting() {

    currentScene = japanGreeting;
    clearScreen();

    setScene("assets/img/roomjp.jpg");

    text.innerHTML = t("The investor is waiting. What do you do?", "นักลงทุนกำลังรอคุณอยู่ คุณจะทำอย่างไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="japanGreetingAnswer('A')">${t("Bow respectfully", "โค้งคำนับอย่างสุภาพ")}</button>
            <button onclick="japanGreetingAnswer('B')">${t("Start talking without greeting", "เริ่มบทสนทนาเลยโดยไม่กล่าวทักทาย")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="startStage3()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function japanGreetingAnswer(choice) {

    if (choice === "A") {
        SCORE += 1;
        setScene("assets/img/Bowjp.jpg");
    } else if (choice === "B") {
        wrongChoicesStage3.push("Skipping a greeting appears disrespectful in Japanese business culture.");
    }

    setTimeout(() => {
        japanSelfIntro();
    }, 1000);
}


// =========================
// 3.2 INTRODUCTION
// =========================

function japanSelfIntro() {

    currentScene = japanSelfIntro;
    selectedJapanIntro = 0;
    clearScreen();

    setScene("assets/img/roomjp.jpg");

    title.innerText = "Introduction";

    text.innerHTML = t("Hello, my name is Alex Morgan. I represent a company specializing in innovative condominium development with a strong focus on quality, modern design, and long-term sustainability. It is an honor to meet you today.", "สวัสดีครับ ผมชื่ออเล็กซ์ มอร์แกน เป็นตัวแทนของบริษัทที่เชี่ยวชาญด้านการพัฒนาโครงการคอนโดมิเนียมเชิงนวัตกรรม โดยให้ความสำคัญกับคุณภาพ การออกแบบสมัยใหม่ และความยั่งยืนในระยะยาว รู้สึกเป็นเกียรติอย่างยิ่งที่ได้พบคุณในวันนี้");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectJapanIntro(1)">${t("We are highly interested in investing in your real estate project. We would like to submit our project documents for your consideration and present our proposal accordingly.", "พวกเรามีความสนใจอย่างยิ่งในการร่วมลงทุนในโครงการอสังหาริมทรัพย์ของท่านและขออนุญาตส่งเอกสารโครงการเพื่อให้ท่านพิจารณาพร้อมทั้งนำเสนอข้อเสนอของเราอย่างเป็นทางการ")}</button>
            <button onclick="selectJapanIntro(2)">${t("I'm very interested in joining your real estate project as an investor. We'd love to share our project documents with you and walk you through our proposal.", "ผมมีความสนใจอย่างมากในการเข้าร่วมลงทุนในโครงการอสังหาริมทรัพย์ของท่านและยินดีอย่างยิ่งที่จะนำเสนอเอกสารโครงการพร้อมอธิบายรายละเอียดข้อเสนอของเราให้ท่านพิจารณา")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmJapanIntro()">Continue</button>
            <button onclick="japanGreeting()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectJapanIntro(choice) {
    selectedJapanIntro = choice;
}

function confirmJapanIntro() {
    if (selectedJapanIntro === 1) {
        SCORE += 0.5;
    } else if (selectedJapanIntro === 2) {
        wrongChoicesStage3.push("Less formal wording reduces professionalism in Japanese business culture.");
    }
    japanProjectName();
}


// =========================
// 3.3 PROJECT NAME
// =========================

function japanProjectName() {

    currentScene = japanProjectName;
    clearScreen();

    setScene("assets/img/procon.jpg");

    title.innerText = "Project Introduction";

    text.innerHTML = t("Our project is called <b>the Condominium Investment Project.</b>", "โครงการของเรามีชื่อว่า <b>Condominium Investment Project.</b>");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="japanFeatures()">Continue</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// 3.4 FEATURES
// =========================

function japanFeatures() {

    currentScene = japanFeatures;
    selectedJapanFeature = {};
    clearScreen();

    setScene("assets/img/roomjp.jpg");

    title.innerText = "Project Features";

    text.innerHTML = `Select project features:`;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">

            <button onclick="selectJapanFeature(1,'fitness')">${t("Fitness center", "บริการฟิตเนตฟรี")}</button>
            <button onclick="selectJapanFeature(1,'paid')">${t("Paid fitness fee", "บริการฟิตเนตมีค่าใช้จ่าย")}</button>

            <button onclick="selectJapanFeature(2,'rooftop')">${t("Rooftop common area", "พื้นที่ส่วนกลางบนดาดฟ้า")}</button>

            <button onclick="selectJapanFeature(3,'location')">${t("Good location", "ทำเลที่ตั้งดี")}</button>
            <button onclick="selectJapanFeature(3,'factory')">${t("Next to a waste factory", "อยู่ถัดจากพื้นที่ทิ้งขยะ")}</button>

        </div>
        <div class="stage-buttons">
            <button onclick="confirmJapanFeatures()">Confirm</button>
            <button onclick="japanProjectName()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectJapanFeature(group, value) {
    selectedJapanFeature[group] = value;
}

function confirmJapanFeatures() {

    if (selectedJapanFeature[1] === "fitness") {
        SCORE += 0.5;
    } else if (selectedJapanFeature[1] === "paid") {
        wrongChoicesStage3.push("Charging extra for fitness reduces perceived value.");
    }

    if (selectedJapanFeature[3] === "location") {
        SCORE += 1;
    } else if (selectedJapanFeature[3] === "factory") {
        wrongChoicesStage3.push("Poor location significantly reduces property attractiveness.");
    }

    japanDetails();
}


// =========================
// 3.5 DETAILS
// =========================

function japanDetails() {

    currentScene = japanDetails;
    selectedJapanDetail = {};
    clearScreen();

    setScene("assets/img/detjp.jpg");

    title.innerText = "Project Details";

    text.innerHTML = t("This project is a residential condominium consisting of an 8-story building with 120 units, located near a university and public transportation. The total investment value is approximately 150 million THB.", "โครงการนี้เป็นคอนโดมิเนียมเพื่อการอยู่อาศัย ประกอบด้วยอาคารสูง 8 ชั้น จำนวน 120 ยูนิต ตั้งอยู่ใกล้มหาวิทยาลัยและระบบขนส่งสาธารณะ โดยมีมูลค่าการลงทุนรวมประมาณ 150 ล้านบาท");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">

            <button onclick="selectJapanDetail(1,'8')">${t("8 floors", "8 ชั้น")}</button>
            <button onclick="selectJapanDetail(1,'1')">${t("1 floor", "1 ชั้น")}</button>

            <button onclick="selectJapanDetail(2,'120')">${t("120 units", "120 ยูนิต")}</button>
            <button onclick="selectJapanDetail(2,'10')">${t("10 units", "10 ยูนิต")}</button>

            <button onclick="selectJapanDetail(3,'28')">${t("28–35 sq.m.", "28-35 ตารางเมตร")}</button>
            <button onclick="selectJapanDetail(3,'10')">${t("10–15 sq.m.", "10-15 ตารางเมตร")}</button>

        </div>
        <div class="stage-buttons">
            <button onclick="confirmJapanDetails()">Continue</button>
            <button onclick="japanFeatures()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectJapanDetail(group, value) {
    selectedJapanDetail[group] = value;
}

function confirmJapanDetails() {

    if (selectedJapanDetail[1] === "8") {
        SCORE += 0.5;
    } else if (selectedJapanDetail[1] === "1") {
        wrongChoicesStage3.push("Unrealistic building scale reduces investment potential.");
    }

    if (selectedJapanDetail[2] === "120") {
        SCORE += 0.5;
    } else if (selectedJapanDetail[2] === "10") {
        wrongChoicesStage3.push("Too few units reduce profitability.");
    }

    if (selectedJapanDetail[3] === "28") {
        SCORE += 0.5;
    } else if (selectedJapanDetail[3] === "10") {
        wrongChoicesStage3.push("Room size too small for target market.");
    }

    japanQA1();
}


// =========================
// 3.6 Q&A
// =========================

function japanQA1() {

    currentScene = japanQA1;
    selectedJapanQA1 = "";
    clearScreen();

    setScene("assets/img/Q1jp.jpg");

    text.innerHTML = t("What is your sales and marketing strategy?", "กลยุทธ์ด้านการขายและการตลาดของคุณคืออะไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectJapanQA1('A')">${t("Promotions for investors who purchase multiple units.", "โปรโมชั่นส่วนลดสำหรับนักลงทุนที่ซื้อหลายยูนิต")}</button>
            <button onclick="selectJapanQA1('B')">${t("Customers who buy fewer units will be charged double price.", "ลูกค้าที่ซื้อจำนวนยูนิตน้อยคิดราคาคูณสอง")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmJapanQA1()">Continue</button>
            <button onclick="japanDetails()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectJapanQA1(choice) {
    selectedJapanQA1 = choice;
}

function confirmJapanQA1() {
    if (selectedJapanQA1 === "A") {
        SCORE += 1;
    } else if (selectedJapanQA1 === "B") {
        wrongChoicesStage3.push("Unfair pricing strategy damages trust.");
    }
    japanQA2();
}


function japanQA2() {

    currentScene = japanQA2;
    selectedJapanQA2 = "";
    clearScreen();

    setScene("assets/img/Q2jp.jpg");

    text.innerHTML = t("How will you manage project risks?", "คุณจะบริหารจัดการความเสี่ยงของโครงการอย่างไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectJapanQA2('A')">${t("Adjust marketing plans and pricing.", "ปรับแผนการตลาดและโครงสร้างราคา")}</button>
            <button onclick="selectJapanQA2('B')">${t("No plan yet.", "ยังไม่มีแผนในตอนนี้")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmJapanQA2()">Continue</button>
            <button onclick="japanQA1()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectJapanQA2(choice) {
    selectedJapanQA2 = choice;
}

function confirmJapanQA2() {
    if (selectedJapanQA2 === "A") {
        SCORE += 2;
    } else if (selectedJapanQA2 === "B") {
        wrongChoicesStage3.push("Lack of risk planning reduces investor confidence.");
    }
    japanQA3();
}


function japanQA3() {

    currentScene = japanQA3;
    selectedJapanQA3 = "";
    clearScreen();

    setScene("assets/img/Q3jp.jpg");

    text.innerHTML = t("Can you forecast sales and returns? How much?", "คุณสามารถคาดการณ์ยอดขายและผลตอบแทนได้หรือไม่? และคาดการณ์ไว้ที่เท่าไหร่");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectJapanQA3('A')">${t("The average selling price per unit is expected to be 1.8–2.2 million THB. Total revenue is estimated at 210–240 million THB. Net profit is expected to be around 30–40 million THB. Return on investment is approximately 20–25%.", "คาดว่าราคาขายเฉลี่ยต่อยูนิตจะอยู่ที่ประมาณ 1.8–2.2 ล้านบาท รายได้รวมประมาณการอยู่ที่ 210–240 ล้านบาท กำไรสุทธิคาดว่าจะอยู่ที่ประมาณ 30–40 ล้านบาท อัตราผลตอบแทนจากการลงทุนอยู่ที่ประมาณ 20–25%.")}</button>
            <button onclick="selectJapanQA3('B')">${t("Are you expecting me to be a fortune teller?", "คุณคาดหวังให้ผมเป็นหมอดูหรืออย่างไร?")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmJapanQA3()">Continue</button>
            <button onclick="japanQA2()">Back</button>
            <button onclick="toggleLanguage()">🌐Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectJapanQA3(choice) {
    selectedJapanQA3 = choice;
}

function confirmJapanQA3() {
    if (selectedJapanQA3 === "A") {
        SCORE += 2.5;
    } else if (selectedJapanQA3 === "B") {
        wrongChoicesStage3.push("Unprofessional response damages credibility.");
    }
    japanResult();
}


// =========================
// RESULT
// =========================

function japanResult() {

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

    if (wrongChoicesStage3.length === 0) {
        feedbackHTML += "Excellent professional conduct throughout the meeting.";
    } else {
        wrongChoicesStage3.forEach(item => {
            feedbackHTML += "- " + item + "<br>";
        });
    }

    text.innerHTML = `
        ${resultText}<br><br>
        Final Score: ${SCORE}
        ${feedbackHTML}
    `;

    progress.stage3 = true;
    saveProgress();

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="showStageSelection()">Back to Stage Selection</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}
