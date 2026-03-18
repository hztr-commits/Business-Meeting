// =========================
// GLOBAL STATE
// =========================

let wrongChoicesflow = [];
let selectedMarketing = {};
let selectedTech = {};
let selectedIntro = 0;
let selectedQA1 = 0;
let selectedQA2 = 0;
let selectedQA3 = 0;

// =========================
// SCENE HELPER
// =========================

function setScene(image) {
    background.style.backgroundImage = `url('${image}')`;
    background.style.backgroundSize = "cover";
    background.style.backgroundPosition = "center";
}


// =========================
// STAGE 1 START — CONTEXT
// =========================

function startStage1() {

    currentScene = startStage1;
    SCORE = 0;
    wrongChoicesflow = [];
    selectedMarketing = {};
    selectedTech = {};
    selectedIntro = 0;
    selectedQA1 = 0;
    selectedQA2 = 0;
    selectedQA3 = 0;

    background.style.background = "black";
    background.style.backgroundImage = "none";

    title.innerText = "USA Investor Meeting";

    clearScreen();

    text.innerHTML = `
    Context:<br><br>

    - The player is a startup CEO.<br>
    - The investor is from the USA and prefers numbers, confidence, and clarity.<br><br>

    You walk into the meeting room and sit at the investor table.
    `;

    choices.innerHTML = `
    <div class="stage-ui">
        <div class="stage-buttons">
            <button onclick="greetingUSA()">Start Meeting</button>
            <button onclick="showStageSelection()">Back</button>
        </div>
    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// 3.1 GREETING
// =========================

function greetingUSA() {

    currentScene = greetingUSA;
    clearScreen();

    setScene("assets/img/usa-room.jpg");

    text.innerHTML = t("How do you greet the investor?", "คุณจะทักทายนักลงทุนอย่างไร?");

    choices.innerHTML = `
    <div class="stage-ui">

        <div class="stage-choices">
            <button onclick="selectGreeting('shake')">${t("Shake hands", "จับมือ")}</button>
            <button onclick="selectGreeting('business')">${t("Go straight to business", "เข้าสู่ธุรกิจโดยตรง")}</button>
        </div>

        <div class="stage-buttons">
            <button onclick="startStage1()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>

    </div>
    `;

    buttons.innerHTML = "";
}

function selectGreeting(choice) {

    if (choice === "shake") {
        SCORE += 1;
        setScene("assets/img/handshakeusa.jpg");
    } else if (choice === "business") {
        setScene("assets/img/business-start.jpg");
        wrongChoicesflow.push("In American business culture, skipping a handshake signals a lack of social awareness and comes across as overly rushed. A handshake establishes trust and respect before any conversation begins.");
    }

    setTimeout(() => {
        selfIntroUSA();
    }, 1000);
}


// =========================
// 3.2 SELF INTRO
// =========================

function selfIntroUSA() {

    currentScene = selfIntroUSA;
    clearScreen();

    setScene("assets/img/usa-room.jpg");

    text.innerHTML = t("I am the CEO and founder of a pharmaceutical startup focused on science-driven health innovation.", "ฉันเป็นผู้บริหารและผู้ก่อตั้งบริษัทสตาร์ทอัพด้านยาแผนป้องกันโรคที่เน้นนวัตกรรมทางวิทยาศาสตร์");

    choices.innerHTML = `
    <div class="stage-ui">

        <div class="stage-choices">
            <button onclick="selectIntro(1)">${t("We are honored to present our project and explore collaboration opportunities.", "เรารู้สึกเป็นเกียรติที่ได้นำเสนอโปรเจกต์ของเราและสำรวจโอกาสในการร่วมมือกัน")}</button>

            <button onclick="selectIntro(2)">${t("This is our first project and we hope it will work well.", "นี่เป็นโปรเจกต์แรกของเราและเราหวังว่ามันจะประสบความสำเร็จ")}</button>
        </div>

        <div class="stage-buttons">
            <button onclick="confirmIntro()">Continue</button>
            <button onclick="greetingUSA()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>

    </div>
    `;

    buttons.innerHTML = "";
}

function selectIntro(choice) {
    selectedIntro = choice;
}

function confirmIntro() {
    if (selectedIntro === 1) {
        SCORE += 0.5;
    } else if (selectedIntro === 2) {
        wrongChoicesflow.push("Saying 'I hope it will work' shows uncertainty. American investors value confidence and a clear vision. Admitting it is your first project without backing it up with conviction makes you appear unprepared.");
    }
    projectNameUSA();
}


// =========================
// 3.3 PROJECT NAME
// =========================

function projectNameUSA() {

    currentScene = projectNameUSA;
    clearScreen();

    setScene("assets/img/Z0.jpg");

    text.innerHTML = t("Our project is called <b>Project Z0</b>.", "โปรเจกต์ของเราชื่อ <b>Project Z0</b>");

    choices.innerHTML = `
    <div class="stage-ui">

        <div class="stage-buttons">
            <button onclick="marketingUSA()">Continue</button>
        </div>

    </div>
    `;

    buttons.innerHTML = "";
}


// =========================
// 3.4 MARKETING MESSAGE
// =========================

function marketingUSA() {

    currentScene = marketingUSA;
    clearScreen();

    selectedMarketing = {};

    setScene("assets/img/usa-room.jpg");

    text.innerHTML = `
    Select marketing keywords (choose one from each group):
    `;

    choices.innerHTML = `
    <div class="stage-ui">

        <div class="stage-choices">

            <p>Group 1</p>
            <button onclick="pickMarketing('g1','good')">${t("Youthful", "หนุ่มสาว")}</button>
            <button onclick="pickMarketing('g1','bad')">${t("Aging", "สูงอายุ")}</button>

            <p>Group 2</p>
            <button onclick="pickMarketing('g2','good')">${t("Healthy from inside", "สุขภาพดีจากภายใน")}</button>
            <button onclick="pickMarketing('g2','bad')">${t("Toxic", "เป็นพิษ")}</button>

        </div>

        <div class="stage-buttons">
            <button onclick="techUSA()">Confirm</button>
            <button onclick="projectNameUSA()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>

    </div>
    `;

    buttons.innerHTML = "";
}

function pickMarketing(group, value) {
    selectedMarketing[group] = value;
}

function confirmMarketing() {
    techUSA();
}


// =========================
// 3.5 TECHNOLOGY
// =========================

function techUSA() {

    // นับ score marketing ตรงนี้เลย เพราะมาจากกด Confirm
    if (selectedMarketing.g1 === "good") {
        SCORE += 1;
    } else {
        wrongChoicesflow.push("'Aging' is a negative word that immediately creates a bad impression. Every word in a pitch should communicate benefit and positivity.");
    }

    if (selectedMarketing.g2 === "good") {
        SCORE += 0.5;
    } else {
        wrongChoicesflow.push("'Toxic' is a harmful word that undermines your product's message. Use words that communicate health and benefit instead.");
    }

    currentScene = techUSA;
    clearScreen();

    selectedTech = {};

    setScene("assets/img/Cellular.jpg");

    text.innerHTML = t("We use a Cellular Energy Activator designed to enhance energy at the cellular level.", "เราใช้ Cellular Energy Activator ซึ่งออกแบบมาเพื่อเพิ่มพลังงานในระดับเซลล์");

    choices.innerHTML = `
    <div class="stage-ui">

        <div class="stage-choices">

            <p>Group 1</p>
            <button onclick="pickTech('g1','good')">${t("Active", "เป็นพลังงาน")}</button>
            <button onclick="pickTech('g1','bad')">${t("Inactive", "ไม่มีพลังงาน")}</button>

            <p>Group 2</p>
            <button onclick="pickTech('g2','good')">${t("Refreshed", "สดชื่น")}</button>
            <button onclick="pickTech('g2','bad')">${t("Fatigued", "หมดแรง")}</button>

            <p>Group 3</p>
            <button onclick="pickTech('g3','good')">${t("Youthful", "หนุ่มสาว")}</button>
            <button onclick="pickTech('g3','bad')">${t("Mature", "สูงอายุ")}</button>

        </div>

        <div class="stage-buttons">
            <button onclick="qa1USA()">Continue</button>
            <button onclick="marketingUSA()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>

    </div>
    `;

    buttons.innerHTML = "";
}

function pickTech(group, value) {
    selectedTech[group] = value;
}

function confirmTech() {
    qa1USA();
}


// =========================
// 3.6 INVESTOR Q&A
// =========================

function qa1USA() {

    // นับ score tech ตรงนี้เลย เพราะมาจากกด Continue
    if (selectedTech.g1 === "good") {
        SCORE += 1;
    } else {
        wrongChoicesflow.push("'Inactive' contradicts your product's core value. If your technology boosts energy, never describe it with words that suggest the opposite.");
    }

    if (selectedTech.g2 === "good") {
        SCORE += 1;
    } else {
        wrongChoicesflow.push("'Fatigued' signals weakness in a product meant to energize. Investors will question whether you understand what you are selling.");
    }

    if (selectedTech.g3 === "good") {
        SCORE += 0.5;
    } else {
        wrongChoicesflow.push("'Mature' in this context implies decline rather than strength. Use positive, energetic language when describing your technology.");
    }

    currentScene = qa1USA;
    clearScreen();

    setScene("assets/img/howlongusa.jpg");

    text.innerHTML = t(`
    Investor: How long will it take you to develop this project?
    `, `
    นักลงทุน: คุณคาดว่าจะใช้เวลานานเท่าไรในการพัฒนาโครงการนี้?
    `);

    choices.innerHTML = `
    <div class="stage-ui">

        <div class="stage-choices">

            <button onclick="qa1Answer(1)">${t("We plan to complete development within one year.", "เราวางแผนที่จะพัฒนาโครงการนี้ให้เสร็จภายในหนึ่งปี")}</button>

            <button onclick="qa1Answer(2)">${t("I am not sure yet because this is my first time.", "ฉันยังไม่แน่ใจเพราะนี่เป็นครั้งแรกของฉัน")}</button>

        </div>

        <div class="stage-buttons">
            <button onclick="confirmQA1()">Continue</button>
            <button onclick="marketingUSA()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
        
    </div>
    `;

    buttons.innerHTML = "";
}

function qa1Answer(choice) {
    selectedQA1 = choice;
}

function confirmQA1() {
    if (selectedQA1 === 1) {
        SCORE += 1;
    } else if (selectedQA1 === 2) {
        wrongChoicesflow.push("Investors ask about timelines to assess your planning ability. Saying you are unsure signals that you have not done the groundwork, and raises serious doubts about whether their money will be managed responsibly.");
    }
    qa2USA();
}


// =========================

function qa2USA() {

    currentScene = qa2USA;
    clearScreen();

    setScene("assets/img/15mili.jpg");

    text.innerHTML = t(`
    Investor: I am considering 15 million dollars. What revenue do you expect?
    `, `
    นักลงทุน: ฉันกำลังพิจารณาลงทุน 15 ล้านดอลลาร์ คุณคาดว่าจะได้รับรายได้เท่าไร?
    `);

    choices.innerHTML = `
    <div class="stage-ui">

        <div class="stage-choices">

            <button onclick="qa2Answer(1)">${t("We estimate annual sales of 3.5 million dollars.", "เราประเมินยอดขายประจำปีที่ 3.5 ล้านดอลลาร์")}</button>

            <button onclick="qa2Answer(2)">${t("I'm not sure how much revenue it will generate.", "ฉันไม่แน่ใจว่าจะได้รับรายได้เท่าไร")}</button>

        </div>

        <div class="stage-buttons">
            <button onclick="confirmQA2()">Continue</button>
            <button onclick="marketingUSA()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>
        
    </div>
    `;

    buttons.innerHTML = "";
}

function qa2Answer(choice) {
    selectedQA2 = choice;
}

function confirmQA2() {
    if (selectedQA2 === 1) {
        SCORE += 3;
    } else if (selectedQA2 === 2) {
        wrongChoicesflow.push("An investor considering 15 million dollars needs concrete numbers. Failing to provide a revenue estimate means you came without a financial projection, which is a fundamental mistake in any pitch.");
    }
    qa3USA();
}


// =========================

function qa3USA() {

    currentScene = qa3USA;
    clearScreen();

    setScene("assets/img/whatdiff.jpg");

    text.innerHTML = t(`
    Investor: What makes your product different?
    `, `
    นักลงทุน: สิ่งที่ทำให้ผลิตภัณฑ์ของคุณแตกต่างจากสินค้าอื่น?
    `);

    choices.innerHTML = `
    <div class="stage-ui">

        <div class="stage-choices">

            <button onclick="qa3Answer(1)">${t("Our research team has 10+ years experience with strong manufacturing capability.", "ทีมวิจัยของเราประสบการณ์ 10+ ปี และมีความสามารถในการผลิตที่แข็งแกร่ง")}</button>

            <button onclick="qa3Answer(2)">${t("We will focus on social media promotions and discounts.", "เราจะเน้นการโปรโมตผ่านโซเชียลมีเดียและส่วนลด")}</button>

        </div>

        <div class="stage-buttons">
            <button onclick="confirmQA3()">Continue</button>
            <button onclick="marketingUSA()">Back</button>
            <button onclick="toggleLanguage()">🌐 Translate</button>
        </div>

    </div>
    `;

    buttons.innerHTML = "";
}

function qa3Answer(choice) {
    selectedQA3 = choice;
}

function confirmQA3() {
    if (selectedQA3 === 1) {
        SCORE += 0.5;
    } else if (selectedQA3 === 2) {
        wrongChoicesflow.push("Social media and discounts are generic tactics anyone can copy. Investors want to hear about research expertise or capabilities that competitors cannot easily replicate.");
    }
    finishStage1();
}

// =========================
// 3.7 FINAL RESULT
// =========================

function finishStage1() {

    clearScreen();

    title.innerText = "Meeting Result";

    let resultText = "";

    if (SCORE >= 7) {

        resultText = `
        Congratulations.<br>
        Your presentation was excellent.<br>
        We are ready to move forward and invest in your company.
        `;

    } else if (SCORE >= 4) {

        resultText = `
        Your idea is interesting,<br>
        but we recommend further preparation.<br>
        We are still interested in working with you.
        `;

    } else if (SCORE >= 3) {

        resultText = `
        We will contact you again<br>
        after reviewing your presentation.
        `;

    } else {

        resultText = `
        The investor stands up and leaves the room silently.
        `;
    }

    let feedbackHTML = "<br><br><b>Feedback:</b><br>";

    if (wrongChoicesflow.length === 0) {
        feedbackHTML += "Excellent decisions throughout the meeting.";
    } else {
        wrongChoicesflow.forEach(item => {
            feedbackHTML += "- " + item + "<br>";
        });
    }

    text.innerHTML = `
        ${resultText}
        <br><br>
        <b>Final Score: ${SCORE}</b>
        ${feedbackHTML}
    `;

    progress.stage1 = true;
    saveProgress();

    choices.innerHTML = `
    <div class="stage-ui">

        <div class="stage-buttons">
            <button onclick="showStageSelection()">Back to Stage Select</button>
        </div>

    </div>
    `;

    buttons.innerHTML = "";
}
