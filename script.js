const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const text = document.getElementById("text");

let tries = 0;

noBtn.addEventListener("click", () => {
  tries++;

  if (tries < 4) {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 80 - 40;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
    text.innerText = "Жанайым, ты уверена? 🥺";
  } else {
    noBtn.style.display = "none";
    text.innerText = "Ну всё, выбора нет ";
  }
});

yesBtn.addEventListener("click", () => {
  text.innerText = "Я знал что ты ответишь да!, Жанайым ";
  noBtn.style.display = "none";
  yesBtn.style.display = "none";

  confetti({
    particleCount: 200,
    spread: 80,
    origin: { y: 0.6 }
  });
});