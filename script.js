const startBtn = document.getElementById("startBtn");
const checkBtn = document.getElementById("checkBtn");
const restartBtn = document.getElementById("restartBtn");

const missionTitle = document.getElementById("missionTitle");
const message = document.getElementById("message");

const stageText = document.getElementById("stage");
const scoreText = document.getElementById("score");

const sequenceDiv = document.getElementById("sequence");
const badge = document.getElementById("badge");

const buttons = document.querySelectorAll(".instrument");

let stage = 1;
let score = 0;

let correctAnswer = "";
let gameSequence = [];
let userSequence = [];

const instruments = ["piano", "guitar", "drum"];

function playSound(type) {
  const ctx = new(window.AudioContext || window.webkitAudioContext)();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === "piano") {
    osc.type = "triangle";
    osc.frequency.value = 523;
  }

  if (type === "guitar") {
    osc.type = "sawtooth";
    osc.frequency.value = 392;
  }

  if (type === "drum") {
    osc.type = "square";
    osc.frequency.value = 150;
  }

  gain.gain.setValueAtTime(0.8, ctx.currentTime);

  gain.gain.exponentialRampToValueAtTime(
    0.001,
    ctx.currentTime + 1
  );

  osc.start();
  osc.stop(ctx.currentTime + 1);
}

startBtn.addEventListener("click", () => {
  if (stage === 1) {
    startStage1();
  } else if (stage === 2) {
    startStage2();
  }
});

function startStage1() {
  userSequence = [];
  sequenceDiv.textContent = "";

  correctAnswer =
    instruments[Math.floor(Math.random() * 3)];

  playSound(correctAnswer);

  message.textContent =
    "어떤 악기 소리였을까요?";
}

function startStage2() {
  gameSequence = [];
  userSequence = [];

  sequenceDiv.textContent = "";

  message.textContent =
    "순서를 기억하세요!";

  for (let i = 0; i < 3; i++) {
    gameSequence.push(
      instruments[
        Math.floor(Math.random() * 3)
      ]
    );
  }

  gameSequence.forEach((item, index) => {
    setTimeout(() => {
      playSound(item);
    }, index * 1500);
  });
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.name;

    userSequence.push(value);

    playSound(value);

    let emoji = "";

    if (value === "piano") emoji = "🎹";
    if (value === "guitar") emoji = "🎸";
    if (value === "drum") emoji = "🥁";

    sequenceDiv.textContent += emoji + " ";
  });
});

checkBtn.addEventListener("click", () => {
  if (stage === 1) {

    if (userSequence[0] === correctAnswer) {

      success();

      stage = 2;

      missionTitle.textContent =
        "2단계 : 순서 기억하기";

      stageText.textContent =
        "현재 단계 : 2";

      message.textContent =
        "정답! 다음 미션으로 이동!";

      userSequence = [];
      sequenceDiv.textContent = "";

    } else {

      message.textContent =
        "다시 들어볼까요?";

    }

  } else if (stage === 2) {

    if (
      JSON.stringify(userSequence) ===
      JSON.stringify(gameSequence)
    ) {

      success();

      missionTitle.textContent =
        "🏆 음악 도둑 검거 성공!";

      badge.innerHTML =
"<div class='winner'>✨ 최고의 소리 탐정단 ✨</div>";

createBigStars();

      message.textContent =
        "모든 미션 성공!";

    } else {

      message.textContent =
        "다시 도전해보세요!";

    }
  }
});

function success() {
  score += 10;

  scoreText.textContent =
    "탐정 점수 : " + score;

  createStars();
}

function createStars() {
  for (let i = 0; i < 20; i++) {

    const star =
      document.createElement("div");

    star.classList.add("star");

    star.textContent = "⭐";

    star.style.left =
      Math.random() * 100 + "vw";

    document.body.appendChild(star);

    setTimeout(() => {
      star.remove();
    }, 3000);
  }
}

restartBtn.addEventListener("click", () => {

  stage = 1;
  score = 0;

  gameSequence = [];
  userSequence = [];

  missionTitle.textContent =
    "1단계 : 숨겨진 악기 찾기";

  stageText.textContent =
    "현재 단계 : 1";

  scoreText.textContent =
    "탐정 점수 : 0";

  sequenceDiv.textContent = "";

  badge.innerHTML = "";

  message.textContent =
    "버튼을 눌러 미션을 시작하세요.";
});
function createBigStars(){

  for(let i=0; i<40; i++){

    const star =
    document.createElement("div");

    star.classList.add("bigStar");

    star.textContent = "⭐";

    star.style.left =
    Math.random()*100 + "vw";

    star.style.top =
    Math.random()*50 + "vh";

    document.body.appendChild(star);

    setTimeout(()=>{
      star.remove();
    },2500);

  }

}
