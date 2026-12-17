const player1Text = document.querySelector("#player1");
const player2Text = document.querySelector("#player2");

const btn = document.querySelector("#ouvir");
const btnDisable = document.querySelector("#btnDisable");

function incrementPlayer1() {
  let score1 = document.getElementById("player1Score");
  let Value = parseInt(score1.innerText) + 1;
  if (Value < 10) {
    Value = `0${Value}`;
  }
  score1.innerText = Value;
}
function decrementPlayer1() {
  let score1 = document.getElementById("player1Score");
  if (parseInt(score1.innerText) - 1 < 0) {
    return;
  }
  let Value = parseInt(score1.innerText) - 1;
  if (Value < 10) {
    Value = `0${Value}`;
  }
  score1.innerText = Value;
}
function incrementPlayer2() {
  let score2 = document.getElementById("player2Score");
  let Value = parseInt(score2.innerText) + 1;
  if (Value < 10) {
    Value = `0${Value}`;
  }
  score2.innerText = Value;
}

function decrementPlayer2() {
  let score2 = document.getElementById("player2Score");
  if (parseInt(score2.innerText) - 1 < 0) {
    return;
  }
  let Value = parseInt(score2.innerText) - 1;
  if (Value < 10) {
    Value = `0${Value}`;
  }
  score2.innerText = Value;
}

function reset() {
  document.getElementById("player1Score").innerText = "00";
  document.getElementById("player2Score").innerText = "00";
}

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Seu navegador não suporta reconhecimento de voz nativo.");
} else {
  const recognition = new SpeechRecognition();
  recognition.lang = "pt-BR"; // Idioma (BCP-47)
  recognition.interimResults = false; // Mostra transcrição parcial
  recognition.continuous = true; // true mantém escutando nas pausas

  btn.addEventListener("click", () => recognition.start());
  btnDisable.addEventListener("click", () => recognition.stop());

  recognition.onresult = (event) => {
    console.log(event.results);

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (transcript.toLowerCase().includes(player1Text.value.toLowerCase())) {
        incrementPlayer1();
      } else if (
        transcript.toLowerCase().includes(player2Text.value.toLowerCase())
      ) {
        incrementPlayer2();
      } else if (transcript.toLowerCase().trim() === "limpar tudo") {
        reset();
      }
    }
  };

  recognition.onerror = (event) => {
    console.error("Erro no reconhecimento:", event.error);
  };
}
