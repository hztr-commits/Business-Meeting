// =========================
// STAGE 5 — KOREAN INVESTOR MEETING
// =========================

let wrongChoicesStage5 = [];
let selectedKoreaIntro = "";
let selectedKoreaMarketing = {};
let selectedKoreaTarget = {};
let selectedKoreaQA1 = "";
let selectedKoreaQA2 = "";
let selectedKoreaQA3 = "";

function startStage5() {

    currentScene = startStage5;
    SCORE = 0;
    wrongChoicesStage5 = [];
    selectedKoreaIntro = "";
    selectedKoreaMarketing = {};
    selectedKoreaTarget = {};
    selectedKoreaQA1 = "";
    selectedKoreaQA2 = "";
    selectedKoreaQA3 = "";

    clearScreen();

    background.style.background = "black";
    background.style.backgroundImage = "none";

    title.innerText = "Stage 5 — Korean Investor Meeting";

    text.innerHTML = `
    Context:<br><br>
    
    - The player is a startup CEO.<br>
    - The investor values professionalism, brand image, and scalability.<br><br>
    
    You enter a modern meeting room confidently.
    `;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="koreaGreeting()">Start Meeting</button>
            <button onclick="showStageSelection()">Back</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// GREETING
// =========================

function koreaGreeting() {

    currentScene = koreaGreeting;
    clearScreen();

    setScene("assets/img/greet5.jpg");

    title.innerText = "Greeting";

    text.innerHTML = t("The investor greets you. What do you do?", "นักลงทุนทักทายคุณ คุณจะทำอย่างไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="koreaGreetingAnswer('A')">${t("Bow politely", "โค้งคำนับอย่างสุภาพ")}</button>
            <button onclick="koreaGreetingAnswer('B')">${t("Go straight to business", "เข้าสู่ธุรกิจโดยตรง")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="startStage5()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function koreaGreetingAnswer(choice) {

    if (choice === "A") {
        SCORE += 1;
        setScene("assets/img/bowpolitely.jpg");
    } else if (choice === "B") {
        setScene("assets/img/business5-start.jpg");
        wrongChoicesStage5.push("Professional greetings are important in Korean business culture.");
    }

    setTimeout(() => {
        koreaSelfIntro();
    }, 1000);
}


// =========================
// INTRODUCTION
// =========================

function koreaSelfIntro() {

    currentScene = koreaSelfIntro;
    selectedKoreaIntro = "";
    clearScreen();

    setScene("assets/img/korea-room.jpg");

    title.innerText = "Introduction";

    text.innerHTML = t("My name is Alex Morgan. I represent a company focused on premium medical and aesthetic services with international standards.", "ผมอเล็กซ์ มอร์แกน ผมเป็นตัวแทนของบริษัทที่มุ่งเน้นการให้บริการทางการแพทย์และความงามระดับพรีเมียมตามมาตรฐานสากล");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectKoreaIntro('formal')">${t("Hello, we are very interested in your project. I would be delighted to have the opportunity to participate in this project. We would appreciate it if you would kindly allow us to present and share the project concept we have developed.", "สวัสดีครับ พวกเราสนใจโครงการของคุณเป็นอย่างมากผมยินดีเป็นอย่างยิ่งหากได้รับโอกาสเข้าร่วมโครงการนี้ พวกเราจะรู้สึกซาบซึ้งเป็นอย่างมาก หากคุณกรุณาอนุญาตให้เรานำเสนอและแบ่งปันแนวคิดของโครงการที่เราได้พัฒนาขึ้น")}</button>
            <button onclick="selectKoreaIntro('friendly')">${t("We are very interested in your project and would love the opportunity to work together. I'd be happy to share a project idea I've developed and present it for your consideration.", "พวกเราสนใจโครงการของคุณเป็นอย่างมาก และอยากมีโอกาสได้ร่วมงานกัน ผมยินดีที่จะแบ่งปันแนวคิดโครงการที่ได้พัฒนาขึ้น และนำเสนอให้คุณพิจารณา")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmKoreaIntro()">Continue</button>
            <button onclick="koreaGreeting()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectKoreaIntro(type) {
    selectedKoreaIntro = type;
}

function confirmKoreaIntro() {
    if (selectedKoreaIntro === "formal") {
        SCORE += 1;
    } else if (selectedKoreaIntro === "friendly") {
        wrongChoicesStage5.push("Formal tone is preferred in high-level Korean business meetings.");
    }
    koreaProjectName();
}


// =========================
// PROJECT NAME
// =========================

function koreaProjectName() {

    currentScene = koreaProjectName;
    clearScreen();

    setScene("assets/img/aesthe-project.jpg");

    title.innerText = "Project Introduction";

    text.innerHTML = t("Our project is called <b>PROJECT AESTHE</b>.", "โปรเจกต์ของเราชื่อ <b>PROJECT AESTHE</b>");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="koreaMarketing()">Continue</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// MARKETING
// =========================

function koreaMarketing() {

    currentScene = koreaMarketing;
    selectedKoreaMarketing = {};
    clearScreen();

    setScene("assets/img/korea-room.jpg");

    title.innerText = "Marketing Message";

    text.innerHTML = `Select appropriate marketing keywords (choose one from each group):`;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">

            <p>Group 1</p>
            <button onclick="selectKoreaMarketing('g1','good')">${t("High safety standards and post-operative care", "มาตรฐานความปลอดภัยระดับสูงและการดูแลหลังการผ่าตัด")}</button>
            <button onclick="selectKoreaMarketing('g1','bad')">${t("Low safety standards and lack of follow-up care", "มาตรฐานความปลอดภัยต่ำ และขาดการดูแลติดตามผลหลังการรักษา/ผ่าตัด")}</button>

            <p>Group 2</p>
            <button onclick="selectKoreaMarketing('g2','good')">${t("Beautiful results", "ผลลัพธ์ที่สวยงาม")}</button>
            <button onclick="selectKoreaMarketing('g2','bad')">${t("Plain results", "ผลลัพธ์ธรรมดา")}</button>

            <p>Group 3</p>
            <button onclick="selectKoreaMarketing('g3','good')">${t("Standard pricing", "ราคามาตรฐาน")}</button>
            <button onclick="selectKoreaMarketing('g3','bad')">${t("Overpriced", "ราคาแพงเกินไป")}</button>

        </div>
        <div class="stage-buttons">
            <button onclick="confirmKoreaMarketing()">Confirm</button>
            <button onclick="koreaProjectName()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectKoreaMarketing(group, value) {
    selectedKoreaMarketing[group] = value;
}

function confirmKoreaMarketing() {

    if (selectedKoreaMarketing.g1 === "good") SCORE += 1;
    if (selectedKoreaMarketing.g2 === "good") SCORE += 0.5;
    if (selectedKoreaMarketing.g3 === "good") SCORE += 0.5;

    koreaTarget();
}


// =========================
// TARGET MARKET
// =========================

function koreaTarget() {

    currentScene = koreaTarget;
    selectedKoreaTarget = {};
    clearScreen();

    setScene("assets/img/korea-room.jpg");

    title.innerText = "Target Market";

    text.innerHTML = t("Select your main customers.", "เลือกกลุ่มลูกค้าหลักของคุณ");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">

            <p>Group 1</p>
            <button onclick="selectKoreaTarget('g1','teen')">${t("Late teenagers", "วัยรุ่นตอนปลาย")}</button>
            <button onclick="selectKoreaTarget('g1','work')">${t("Working-age adults", "ผู้ใหญ่วัยทำงาน")}</button>

            <p>Group 2</p>
            <button onclick="selectKoreaTarget('g2','women')">${t("Women", "ผู้หญิง")}</button>
            <button onclick="selectKoreaTarget('g2','elder')">${t("Elderly consumers", "ลูกค้าสูงวัย")}</button>

        </div>
        <div class="stage-buttons">
            <button onclick="confirmKoreaTarget()">Continue</button>
            <button onclick="koreaMarketing()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectKoreaTarget(group, value) {
    selectedKoreaTarget[group] = value;
}

function confirmKoreaTarget() {

    if (selectedKoreaTarget.g1 === "teen") SCORE += 0.5;
    if (selectedKoreaTarget.g2 === "women") SCORE += 0.5;

    koreaExplanation();
}


// =========================
// EXPLANATION
// =========================

function koreaExplanation() {

    currentScene = koreaExplanation;
    clearScreen();

    title.innerText = "Project Explanation";

    text.innerHTML = t("PROJECT AESTHE is a full-service aesthetic surgery center aiming to set a new standard for beauty services in Asia. With expert medical teams, advanced technology, and premium customer experience, the project benefits from strong medical tourism growth.", "PROJECT AESTHE เป็นศูนย์ศัลยกรรมความงามแบบครบวงจรที่มุ่งสร้างมาตรฐานใหม่ให้กับบริการด้านความงามในเอเชีย ด้วยทีมแพทย์ผู้เชี่ยวชาญ เทคโนโลยีที่ทันสมัย และประสบการณ์การบริการระดับพรีเมียม โครงการนี้ได้รับประโยชน์จากการเติบโตอย่างแข็งแกร่งของการท่องเที่ยวเชิงการแพทย์");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="koreaQA1()">Continue</button>
            <button onclick="koreaTarget()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// Q&A
// =========================

function koreaQA1() {

    currentScene = koreaQA1;
    selectedKoreaQA1 = "";
    clearScreen();

    setScene("assets/img/explainkorea.jpg");

    text.innerHTML = t("Can you explain your operational plan at this stage?", "คุณสามารถอธิบายแผนการดำเนินงานของคุณในขั้นตอนนี้ได้หรือไม่?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectKoreaQA1('A')">${t("The XYZ Aesthetic Center project is a full-service aesthetic surgery clinic targeting middle- to upper-income clients who prioritize safety, advanced technology, and specialized medical professionals. The project plans to expand its branches and build a strong brand presence over the next five years, with projected average annual revenue growth of XX% per year.", "โครงการ XYZ Aesthetic Center เป็นคลินิกศัลยกรรมความงามครบวงจร มุ่งเน้นกลุ่มลูกค้าระดับกลาง–บน ที่ให้ความสำคัญกับความปลอดภัย เทคโนโลยี และแพทย์เฉพาะทาง โดยมีแผนขยายสาขาและสร้างแบรนด์ในระยะ 5 ปี คาดการณ์รายได้เติบโตเฉลี่ย XX% ต่อปี")}</button>
            <button onclick="selectKoreaQA1('B')">${t("Not the right time.", "ในตอนนี้ยังไม่ถึงเวลาครับ")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmKoreaQA1()">Continue</button>
            <button onclick="koreaExplanation()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectKoreaQA1(choice) {
    selectedKoreaQA1 = choice;
}

function confirmKoreaQA1() {
    if (selectedKoreaQA1 === "A") {
        SCORE += 1;
    } else if (selectedKoreaQA1 === "B") {
        wrongChoicesStage5.push("Investors expect operational clarity before investing.");
    }
    koreaQA2();
}


function koreaQA2() {

    currentScene = koreaQA2;
    selectedKoreaQA2 = "";
    clearScreen();

    setScene("assets/img/howattract.jpg");

    text.innerHTML = t("How will you attract customers and build your brand?", "คุณจะดึงดูดลูกค้าและสร้างแบรนด์ของคุณอย่างไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectKoreaQA2('A')">${t("Online Marketing, building doctors personal brands, and customer retention strategies.", "Online Marketing การสร้าง Personal Brand ของแพทย์ กลยุทธ์ลูกค้าซ้ำ")}</button>
            <button onclick="selectKoreaQA2('B')">${t("Not the main focus.", "ยังไม่ใช่ประเด็นหลักครับ")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmKoreaQA2()">Continue</button>
            <button onclick="koreaQA1()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectKoreaQA2(choice) {
    selectedKoreaQA2 = choice;
}

function confirmKoreaQA2() {
    if (selectedKoreaQA2 === "A") {
        SCORE += 2;
    } else if (selectedKoreaQA2 === "B") {
        wrongChoicesStage5.push("Brand strategy is critical in Korean investment culture.");
    }
    koreaQA3();
}


function koreaQA3() {

    currentScene = koreaQA3;
    selectedKoreaQA3 = "";
    clearScreen();

    setScene("assets/img/advantage.jpg");

    text.innerHTML = t("What is your competitive advantage?", "จุดได้เปรียบทางการแข่งขันของคุณคืออะไร?");

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-choices">
            <button onclick="selectKoreaQA3('A')">${t("Experienced doctors and certified equipment.", "แพทย์ผู้มีประสบการณ์และอุปกรณ์ที่ได้รับการรับรองมาตรฐาน")}</button>
            <button onclick="selectKoreaQA3('B')">${t("We do not need to compete.", "เราไม่จำเป็นต้องแข่งขัน")}</button>
        </div>
        <div class="stage-buttons">
            <button onclick="confirmKoreaQA3()">Continue</button>
            <button onclick="koreaQA2()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}

function selectKoreaQA3(choice) {
    selectedKoreaQA3 = choice;
}

function confirmKoreaQA3() {
    if (selectedKoreaQA3 === "A") {
        SCORE += 2;
    } else if (selectedKoreaQA3 === "B") {
        wrongChoicesStage5.push("Overconfidence without evidence reduces credibility.");
    }
    koreaResult();
}


// =========================
// FINAL RESULT
// =========================

function koreaResult() {

    clearScreen();

    title.innerText = "Final Investment Result";

    let resultText = "";

    if (SCORE >= 8) resultText = "Investors are impressed. Partnership confirmed.";
    else if (SCORE >= 5) resultText = "Investors are interested with conditions.";
    else if (SCORE >= 2) resultText = "Investors will review further.";
    else resultText = "The investor declines the proposal.";

    let feedbackHTML = "<br><br><b>Feedback:</b><br>";

    if (wrongChoicesStage5.length === 0) {
        feedbackHTML += "Excellent negotiation strategy.";
    } else {
        wrongChoicesStage5.forEach(item => {
            feedbackHTML += "- " + item + "<br>";
        });
    }

    text.innerHTML = `
        ${resultText}<br><br>
        Final Score: ${SCORE}
        ${feedbackHTML}
        <br><br>
        <b>🎉 Congratulations — You Completed All Global Investment Stages 🎉</b>
    `;

    progress.stage5 = true;
    saveProgress();

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="showStageSelection()">Back to Stage Selection</button>
            <button onclick="showStartScreen()">Main Menu</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}
