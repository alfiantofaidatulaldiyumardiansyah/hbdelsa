const config = window.BIRTHDAY;

const dateEl = document.getElementById("date");
const greetingEl = document.getElementById("greeting");
const messageEl = document.getElementById("message");
const cakeEl = document.getElementById("cake");
const wishButton = document.getElementById("wish");
const wishResult = document.getElementById("wish-result");
const sky = document.getElementById("sky");

dateEl.textContent = config.dateLabel;
greetingEl.textContent = config.greeting;
messageEl.textContent = config.message;
document.title = config.greeting;

function addFlakes() {
  const count = 28;
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${8 + Math.random() * 10}s`;
    flake.style.animationDelay = `${-Math.random() * 12}s`;
    flake.style.opacity = String(0.35 + Math.random() * 0.55);
    flake.style.transform = `scale(${0.6 + Math.random() * 0.9})`;
    sky.appendChild(flake);
  }
}

function buildCake() {
  cakeEl.replaceChildren();
  const count = Math.max(1, Number(config.candles) || 1);
  for (let i = 0; i < count; i += 1) {
    const candle = document.createElement("span");
    candle.className = "candle";
    candle.setAttribute("role", "img");
    candle.setAttribute("aria-label", `Candle ${i + 1}, unlit`);
    const flame = document.createElement("span");
    flame.className = "flame";
    flame.hidden = true;
    candle.appendChild(flame);
    cakeEl.appendChild(candle);
  }
}

function lightCandles() {
  const candles = cakeEl.querySelectorAll(".candle");
  candles.forEach((candle, index) => {
    window.setTimeout(() => {
      candle.classList.add("lit");
      const flame = candle.querySelector(".flame");
      if (flame) flame.hidden = false;
      candle.setAttribute("aria-label", `Candle ${index + 1}, lit`);
    }, index * 140);
  });
  wishResult.textContent = config.wish;
  wishResult.hidden = false;
  wishButton.disabled = true;
  wishButton.textContent = "The candles are lit";
}

wishButton.addEventListener("click", lightCandles);

addFlakes();
buildCake();
