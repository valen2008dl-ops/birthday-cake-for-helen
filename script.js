const flame = document.querySelector('.flame');
const btn = document.getElementById('blowBtn');

btn.addEventListener('click', () => {
  flame.style.display = 'none';
  btn.textContent = '✨ ¡Deseo concedido! ✨';
  createConfetti();
});

function createConfetti() {
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    document.body.appendChild(confetti);

    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
    confetti.style.animationDuration = 2 + Math.random() * 3 + 's';
    confetti.style.animationDelay = Math.random() * 2 + 's';

    setTimeout(() => confetti.remove(), 5000);
  }
}

