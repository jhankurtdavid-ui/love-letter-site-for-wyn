let currentPage = 1;

function goTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page' + page).classList.add('active');
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === page - 1));
  currentPage = page;
  burstHearts(page === 5 || page === 6 ? 22 : 8);
}

function answer(value) {
  const text = document.getElementById('answerText');
  if (value < 100) {
    text.textContent = value + "%? Hmm... I think you can do better. ♡";
  } else {
    text.textContent = "Correct answer. You know me too well. 🥹";
  }
  document.getElementById('percent').textContent = value + "%";
  document.getElementById('meterTitle').textContent =
    value === 100 ? "Awww, that's more like it!" : "That's cute... but there's more!";
  document.getElementById('meterMessage').textContent =
    value === 100
      ? "And honestly, even 100% isn't enough to explain it."
      : "Try again in your heart. The answer is always more.";
  const rotation = -65 + (value * 1.3);
  document.getElementById('needle').style.transform = `rotate(${rotation}deg)`;
  setTimeout(() => goTo(3), 650);
}

function restart() {
  goTo(1);
}

function makeHeart() {
  const el = document.createElement('div');
  el.className = 'floating-heart';
  el.textContent = Math.random() > .5 ? '♡' : '♥';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (12 + Math.random() * 20) + 'px';
  el.style.animationDuration = (5 + Math.random() * 6) + 's';
  document.getElementById('hearts').appendChild(el);
  setTimeout(() => el.remove(), 12000);
}

function burstHearts(count) {
  for (let i = 0; i < count; i++) setTimeout(makeHeart, i * 80);
}

setInterval(makeHeart, 900);
burstHearts(12);
