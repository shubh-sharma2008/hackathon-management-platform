/* ==================== 1. TEAM SCORES LIST (ARRAY OF OBJECTS) ==================== */
// Stores initial teams and their marks so JavaScript can sort and display them
var teamsList = [
    { name: "ByteBuilders", track: "PS-101", inno: 28, tech: 33, ui: 18, demo: 14 },
    { name: "SyntaxSquad", track: "PS-103", inno: 27, tech: 31, ui: 19, demo: 13 },
    { name: "CodeCrafters", track: "PS-102", inno: 26, tech: 30, ui: 17, demo: 14 },
    { name: "WebWizards", track: "PS-104", inno: 24, tech: 28, ui: 16, demo: 12 },
    { name: "PixelPioneers", track: "PS-101", inno: 22, tech: 26, ui: 17, demo: 11 }
];

// Simple function to add all 4 marks and return total out of 100
function calculateTotal(team) {
    return team.inno + team.tech + team.ui + team.demo;
}

/* ==================== 2. DISPLAY & SORT LEADERBOARD ==================== */
function showLeaderboard(searchText) {
    var tableBody = document.getElementById("leaderboard-body");
    var teamCount = document.getElementById("team-count-display");

    // Update total team count shown in the top hero banner
    teamCount.innerText = teamsList.length + " Teams";

    // Sort teams from highest total score to lowest total score
    teamsList.sort(function (teamA, teamB) {
        return calculateTotal(teamB) - calculateTotal(teamA);
    });

    // Clear old table rows before adding updated rows
    tableBody.innerHTML = "";

    // Loop through every team using a standard for-loop
    for (var i = 0; i < teamsList.length; i++) {
        var team = teamsList[i];
        var rank = i + 1;
        var total = calculateTotal(team);

        // If the user typed in the search box, hide teams that do not match
        if (searchText !== "") {
            var keyword = searchText.toLowerCase();
            var nameMatch = team.name.toLowerCase().indexOf(keyword) !== -1;
            var trackMatch = team.track.toLowerCase().indexOf(keyword) !== -1;

            if (!nameMatch && !trackMatch) {
                continue; // Skip this team and move to the next one
            }
        }

        // Highlight top 3 ranks with different CSS classes
        var rowColorClass = "";
        if (rank === 1) {
            rowColorClass = "rank-first";
        } else if (rank === 2) {
            rowColorClass = "rank-second";
        } else if (rank === 3) {
            rowColorClass = "rank-third";
        }

        // Build the HTML table row and add it to the table body
        var row = "<tr class='" + rowColorClass + "'>" +
            "<td><strong>#" + rank + "</strong></td>" +
            "<td><strong>" + team.name + "</strong></td>" +
            "<td>" + team.track + "</td>" +
            "<td>" + team.inno + "</td>" +
            "<td>" + team.tech + "</td>" +
            "<td>" + team.ui + "</td>" +
            "<td>" + team.demo + "</td>" +
            "<td><strong>" + total + " / 100</strong></td>" +
            "</tr>";

        tableBody.innerHTML += row;
    }
}

// Show the leaderboard immediately when the page opens
showLeaderboard("");

/* ==================== 3. LIVE SEARCH FILTER ==================== */
var searchInput = document.getElementById("search-team");
searchInput.addEventListener("keyup", function () {
    showLeaderboard(searchInput.value);
});

/* ==================== 4. POST NEW ANNOUNCEMENT ==================== */
var announcementForm = document.getElementById("announcement-form");
announcementForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Stops the page from refreshing

    var title = document.getElementById("ann-title").value;
    var tag = document.getElementById("ann-tag").value;
    var desc = document.getElementById("ann-desc").value;
    var noticeList = document.getElementById("notice-list");

    // Set red badge for URGENT, blue badge for others
    var boxColor = "info";
    var badgeColor = "tag-blue";
    if (tag === "URGENT") {
        boxColor = "urgent";
        badgeColor = "tag-red";
    }

    // Add new notice box at the top of existing notices
    var newCard = "<div class='notice-item " + boxColor + "'>" +
        "<div class='notice-header'>" +
        "<span class='tag " + badgeColor + "'>" + tag + "</span>" +
        "<small>Posted: Just now</small>" +
        "</div>" +
        "<h3>" + title + "</h3>" +
        "<p>" + desc + "</p>" +
        "</div>";

    noticeList.innerHTML = newCard + noticeList.innerHTML;
    announcementForm.reset(); // Clear form boxes
});

/* ==================== 5. PARTICIPANT REGISTRATION ==================== */
var participantForm = document.getElementById("participant-form");
participantForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("p-name").value;
    var regNo = document.getElementById("p-reg").value;
    var role = document.getElementById("p-role").value;

    var messageBox = document.getElementById("participant-msg");
    messageBox.innerText = "Registered! " + name + " (" + regNo + ") joined as " + role + ".";
    participantForm.reset();
});

/* ==================== 6. TEAM CREATION (ADDS TO LEADERBOARD) ==================== */
var teamForm = document.getElementById("team-form");
teamForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var teamName = document.getElementById("t-name").value;
    var track = document.getElementById("t-track").value;

    // Push new team object into teamsList with 0 starting marks
    teamsList.push({
        name: teamName,
        track: track,
        inno: 0,
        tech: 0,
        ui: 0,
        demo: 0
    });

    // Refresh the leaderboard so the new team shows up immediately
    showLeaderboard("");

    var messageBox = document.getElementById("team-msg");
    messageBox.innerText = "Team '" + teamName + "' created for " + track + " and added to Leaderboard!";
    teamForm.reset();
});

/* ==================== 7. PROJECT SUBMISSION ==================== */
var submissionForm = document.getElementById("submission-form");
submissionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var team = document.getElementById("sub-team").value;
    var title = document.getElementById("sub-title").value;

    var messageBox = document.getElementById("submission-msg");
    messageBox.innerText = "Submitted! Project '" + title + "' by " + team + " is recorded.";
    submissionForm.reset();
});

/* ==================== 8. JUDGE PANEL SCORE ENTRY ==================== */
var scoreForm = document.getElementById("score-form");
scoreForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var teamName = document.getElementById("sc-team").value;
    var track = document.getElementById("sc-track").value;
    var inno = Number(document.getElementById("sc-inno").value);
    var tech = Number(document.getElementById("sc-tech").value);
    var ui = Number(document.getElementById("sc-ui").value);
    var demo = Number(document.getElementById("sc-demo").value);

    // Check using a simple loop if the team already exists
    var found = false;
    for (var i = 0; i < teamsList.length; i++) {
        if (teamsList[i].name.toLowerCase() === teamName.toLowerCase()) {
            teamsList[i].track = track;
            teamsList[i].inno = inno;
            teamsList[i].tech = tech;
            teamsList[i].ui = ui;
            teamsList[i].demo = demo;
            found = true;
            break;
        }
    }

    // If team was not found in the list, add it as a new team
    if (!found) {
        teamsList.push({
            name: teamName,
            track: track,
            inno: inno,
            tech: tech,
            ui: ui,
            demo: demo
        });
    }

    // Re-sort and redraw the leaderboard
    showLeaderboard("");
    scoreForm.reset();
});
