// 👀 VIEW COUNTER (TOP)
let views = localStorage.getItem("views") || 0;
views++;
localStorage.setItem("views", views);
document.getElementById("views").innerText = "Views: " + views;

// 🎧 TOGGLES
function togglePodcast() {
  let box = document.getElementById("podcastBox");
  box.style.display = box.style.display === "none" ? "block" : "none";
}

function toggleWarmup() {
  let box = document.getElementById("warmupBox");
  box.style.display = box.style.display === "none" ? "block" : "none";
}

function toggleFlyer() {
  let box = document.getElementById("flyerBox");
  box.style.display = box.style.display === "none" ? "block" : "none";
}

// 🎭 QUOTES (NO UNKNOWN)
const quotes = [
  {q:"I do not try to dance better than anyone else. I only try to dance better than myself.", a:"Mikhail Baryshnikov"},
  {q:"To dance is to be out of yourself. Larger, more beautiful, more powerful.", a:"Agnes de Mille"},
  {q:"The body says what words cannot.", a:"Martha Graham"},
  {q:"Great dancers are not great because of their technique, they are great because of their passion.", a:"Martha Graham"}
];

function newQuote() {
  let r = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[r].q;
  document.getElementById("author").innerText = "- " + quotes[r].a;
}

// 🎮 GAME (10 Q + EMOJIS BACK)
let score = 0;
let step = 0;

const questions = [
  "Do you rest properly?",
  "Do you train every single day intensely?",
  "Do you sleep enough?",
  "Do you ignore pain?",
  "Do you warm up before class?",
  "Do you stretch after?",
  "Do you feel constantly tired?",
  "Do you take rest days?",
  "Do you eat properly?",
  "Do you feel pressured?"
];

function startGame() {
  document.getElementById("startBox").style.display = "none";
  document.getElementById("gameBox").style.display = "block";
  ask();
}

function ask() {
  if (step < questions.length) {
    document.getElementById("question").innerText = questions[step];
  } else {
    showResult();
  }
}

function answer(ans) {
  if (
    (step === 0 && ans) ||
    (step === 1 && !ans) ||
    (step === 2 && ans) ||
    (step === 3 && !ans) ||
    (step === 4 && ans) ||
    (step === 5 && ans) ||
    (step === 6 && !ans) ||
    (step === 7 && ans) ||
    (step === 8 && ans) ||
    (step === 9 && !ans)
  ) score++;

  step++;
  ask();
}

function showResult() {
  let result = document.getElementById("result");
  let face = document.getElementById("sophieFace");

  if (score >= 8) {
    result.innerText = "Sophie is a healthy, balanced dancer 💖";
    face.innerText = "🩰😊";
  } else if (score >= 5) {
    result.innerText = "Sophie is okay, but needs better balance ⚠️";
    face.innerText = "🩰😐";
  } else {
    result.innerText = "Sophie is overtrained 😵";
    face.innerText = "🩰😵";
  }
}
