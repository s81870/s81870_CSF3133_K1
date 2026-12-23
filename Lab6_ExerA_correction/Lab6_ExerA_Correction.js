// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let round = 0;
let results = [];

// Fallback SVG tile if rock.png, paper.png, or scissors.png is missing in the folder
function tileFallback(imgEl, choice) {
  const label = choice.toUpperCase();
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'>" +
      "<rect width='120' height='120' rx='14' fill='#7b878c'/>" +
      "<circle cx='60' cy='50' r='23' fill='#52606d' stroke='#cbd5e1' stroke-width='2'/>" +
      "<text x='60' y='102' text-anchor='middle' fill='#ffffff' font-family='Arial, sans-serif' font-size='14' font-weight='700'>" + label + "</text>" +
    "</svg>";
  imgEl.onerror = null;
  imgEl.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Validate name, display welcome message, record start time, and enable game
function startGame() {
  const name = document.getElementById("playerName").value.trim();

  if (name === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + name + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date().toString();
}

// Return random computer choice using array and Math.floor(Math.random() * 3)
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

// Play one round, update images, result colour, score, array, and history table
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();

  const playerImg = document.getElementById("playerImg");
  const computerImg = document.getElementById("computerImg");
  playerImg.onerror = () => tileFallback(playerImg, playerChoice);
  computerImg.onerror = () => tileFallback(computerImg, computerChoice);
  playerImg.src = playerChoice + ".png";
  computerImg.src = computerChoice + ".png";

  let outcome;
  let color;

  if (playerChoice === computerChoice) {
    outcome = "Draw";
    color = "grey";
    draws++;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    color = "green";
    wins++;
  } else {
    outcome = "Lose";
    color = "red";
    losses++;
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML =
    "You chose " + playerChoice + ", Computer chose " + computerChoice + " — " + outcome;
  resultEl.style.color = color;

  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  round++;
  results.push(outcome);

  document.getElementById("historyBody").innerHTML +=
    "<tr>" +
      "<td>" + round + "</td>" +
      "<td>" + playerChoice + "</td>" +
      "<td>" + computerChoice + "</td>" +
      "<td style='color:" + color + ";font-weight:700;'>" + outcome + "</td>" +
    "</tr>";
}

// Count wins with a for loop and display rounded win percentage
function showSummary() {
  let winCount = 0;

  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const total = results.length;
  const pct = total === 0 ? 0 : Math.round((winCount / total) * 100);
  document.getElementById("summary").innerHTML =
    "You played " + total + " rounds and won " + pct + "%";
}

// Reset scores, results array, history rows, and result message
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  round = 0;
  results = [];

  document.getElementById("wins").innerHTML = "0";
  document.getElementById("losses").innerHTML = "0";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").style.color = "";
  document.getElementById("summary").innerHTML = "";
}
