
let teams = [];
let currentInnings = 0;
let maxOvers = 0;
let target = null;
let matchFinished = false;
let history = [];

function startMatch() {
    const name1 = document.getElementById("team1").value.trim();
    const name2 = document.getElementById("team2").value.trim();
    maxOvers = Number(document.getElementById("overs").value);

    if (!name1 || !name2 || name1.toLowerCase() === name2.toLowerCase()) {
        alert("Enter two different team names!");
        return;
    }

    if (!Number.isInteger(maxOvers) || maxOvers < 1 || maxOvers > 50) {
        alert("Enter overs between 1 and 50!");
        return;
    }

    teams = [
        { name: name1, runs: 0, wickets: 0, balls: 0 },
        { name: name2, runs: 0, wickets: 0, balls: 0 }
    ];

    currentInnings = 0;
    target = null;
    history = [];
    matchFinished = false;

    document.getElementById("setup").classList.add("hidden");
    document.getElementById("scoreboard").classList.remove("hidden");

    updateScore();
}

function currentTeam() {
    return teams[currentInnings];
}

function addRuns(runs) {
    if (matchFinished || !canPlay()) return;

    const team = currentTeam();

    team.runs += runs;
    team.balls++;

    history.push(String(runs));

    checkMatch();
    updateScore();
}

function addWicket() {
    if (matchFinished || !canPlay()) return;

    const team = currentTeam();

    team.wickets++;
    team.balls++;

    history.push("W");

    checkMatch();
    updateScore();
}

function addExtra(type) {
    if (matchFinished || !canPlay()) return;

    const team = currentTeam();

    if (type === "wide") {
        team.runs += 1;
        history.push("WD");
    }

    else if (type === "noball") {
        team.runs += 1;
        history.push("NB");
    }

    else if (type === "bye") {
        team.runs += 1;
        team.balls++;
        history.push("B");
    }

    checkMatch();
    updateScore();
}

function canPlay() {
    const team = currentTeam();

    if (team.balls >= maxOvers * 6 || team.wickets >= 10) {
        alert("This innings is completed!");
        return false;
    }

    return true;
}

function checkMatch() {
    const team = currentTeam();

    if (currentInnings === 1 && team.runs >= target) {
        finishMatch();
        return;
    }

    if (team.wickets >= 10 || team.balls >= maxOvers * 6) {

        if (currentInnings === 0) {
            target = team.runs + 1;

            document.getElementById("nextInnings")
                .classList.remove("hidden");
        } else {
            finishMatch();
        }
    }
}

function startSecondInnings() {
    currentInnings = 1;
    history = [];

    document.getElementById("nextInnings")
        .classList.add("hidden");

    document.getElementById("result").innerText = "";

    updateScore();
}

function finishMatch() {
    matchFinished = true;

    const first = teams[0];
    const second = teams[1];

    let message;

    if (second.runs >= target) {
        const wicketsLeft = 10 - second.wickets;
        message = second.name + " won by " +
            wicketsLeft + " wickets!";
    }

    else if (first.runs > second.runs) {
        message = first.name + " won by " +
            (first.runs - second.runs) + " runs!";
    }

    else if (first.runs === second.runs) {
        message = "Match Tied!";
    }

    else {
        message = second.name + " won!";
    }

    document.getElementById("result").innerText =
        "🏆 " + message;

    document.getElementById("nextInnings")
        .classList.add("hidden");
}

function updateScore() {
    const team = currentTeam();

    const overs = Math.floor(team.balls / 6);
    const balls = team.balls % 6;

    const runRate = team.balls === 0
        ? "0.00"
        : (team.runs / (team.balls / 6)).toFixed(2);

    document.getElementById("matchName").innerText =
        team.name;

    document.getElementById("innings").innerText =
        currentInnings === 0 ? "1st INNINGS" : "2nd INNINGS";

    document.getElementById("runs").innerText =
        team.runs + "/" + team.wickets;

    document.getElementById("oversDisplay").innerText =
        "Overs: " + overs + "." + balls;

    document.getElementById("runRate").innerText = runRate;

    document.getElementById("target").innerText =
        target === null ? "-" : target;

    document.getElementById("history").innerText =
        history.length === 0 ? "No balls yet" :
        history.slice(-12).join(" | ");

    if (matchFinished) {
        document.getElementById("result").style.display = "block";
    }
}
