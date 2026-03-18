function showResultUSA() {
    clearScreen();

    if (SCORE >= 0) {
        text.innerHTML = "Investor: Excellent presentation. We will invest.";
    } else {
        text.innerHTML = "Investor: We need to review this further.";
    }

    buttons.innerHTML = `
        <button onclick="showStageSelection()">Back to Stage Selection</button>
    `;
}