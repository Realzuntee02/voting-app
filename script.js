let optionsDiv = document.getElementById("options");
let winnerText = document.getElementById("winner");
let candidateInput = document.getElementById("candidateInput");
let addCandidateBtn = document.getElementById("addCandidateBtn");
let resetBtn = document.getElementById("resetBtn");

let hasVoted = false;
// Default options
let options = [
  { name: "HTML", votes: 0 },
  { name: "CSS", votes: 0 },
  { name: "JavaScript", votes: 0 }
];

// Load saved votes
let saved = JSON.parse(localStorage.getItem("votes"));
if (saved) {
  options = saved;
}

renderOptions();

addCandidateBtn.onclick = function () {

  let name = candidateInput.value.trim();

  if (name === "") {
    alert("Enter candidate name");
    return;
  }

  // Prevent duplicates (case-insensitive)
  let exists = options.some(option =>
  option.name.toLowerCase() === name.toLowerCase()
);

if (exists) {
  alert("Candidate already exists!");
  return;
}

  options.push({ name: name, votes: 0 });

  saveData();
  candidateInput.value = "";
  renderOptions();
};

resetBtn.onclick = function () {
  for (let i = 0; i < options.length; i++) {
    options[i].votes = 0;
  }
  saveData();
  renderOptions();
};

function vote(index){

  if(hasVoted) return;

  options[index].votes++;
  hasVoted = true;

  saveData();
  renderOptions();
}

function renderOptions() {

  optionsDiv.innerHTML = "";

  let maxVotes = 0;

  for (let i = 0; i < options.length; i++) {
    if (options[i].votes > maxVotes) {
      maxVotes = options[i].votes;
    }
  }

  for (let i = 0; i < options.length; i++) {

    let percent = maxVotes === 0 ? 0 : (options[i].votes / maxVotes) * 100;
    let isWinner = options[i].votes === maxVotes && maxVotes > 0;
    let winnerClass = isWinner ? "winner" : "";

    optionsDiv.innerHTML += `
      <div class="card ${winnerClass}">
        <h3>${options[i].name}</h3>

        <div class="barContainer">
          <div class="bar" style="width:${percent}%"></div>
        </div>

        <p>${options[i].votes} votes</p>

        <button onclick="vote(${i})" ${hasVoted ? "disabled" : ""}>Vote</button>
      </div>
    `;
  }

  showWinner();
}

function showWinner() {

  let maxVotes = 0;
  let winner = "";

  for (let i = 0; i < options.length; i++) {
    if (options[i].votes > maxVotes) {
      maxVotes = options[i].votes;
      winner = options[i].name;
    }
  }

  winnerText.textContent = maxVotes === 0 ? "" : "🏆 Winner: " + winner;
}

function saveData() {
  localStorage.setItem("votes", JSON.stringify(options));
}