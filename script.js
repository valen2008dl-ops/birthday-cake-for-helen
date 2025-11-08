const blowBtn = document.getElementById('blowBtn');
const flame = document.querySelector('.flame');

blowBtn.addEventListener('click', () => {
  if (flame.style.display !== 'none') {
    flame.style.display = 'none';
    blowBtn.textContent = 'Encender la vela 🔥';
  } else {
    flame.style.display = 'block';
    blowBtn.textContent = 'Soplar la vela 🎂';
  }
});
