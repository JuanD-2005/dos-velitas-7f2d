const cover = document.querySelector('#portada');
const scene = document.querySelector('#escena');
const sceneTitle = document.querySelector('#titulo-escena');
const openButton = document.querySelector('#abrir');
const candleButton = document.querySelector('#tocar-velita');
const lightButton = document.querySelector('#prender');
const candleStatus = document.querySelector('#estado-cami');
const revelation = document.querySelector('#revelacion');
const dedication = document.querySelector('#dedicatoria');
const restartButton = document.querySelector('#reiniciar');

openButton.addEventListener('click', () => {
  cover.hidden = true;
  scene.hidden = false;
  window.scrollTo(0, 0);
  sceneTitle.focus({ preventScroll: true });
});

function lightCandle() {
  scene.classList.add('is-lit');
  candleStatus.textContent = ', velita encendida';
  candleButton.hidden = true;
  lightButton.hidden = true;
  revelation.hidden = false;
  dedication.focus({ preventScroll: true });

  // Si la pantalla es corta, enseña el comienzo del mensaje debajo de las llamas.
  if (dedication.getBoundingClientRect().top + 64 > window.innerHeight) {
    dedication.scrollIntoView({ block: 'nearest' });
  }
}

candleButton.addEventListener('click', lightCandle);
lightButton.addEventListener('click', lightCandle);

restartButton.addEventListener('click', () => {
  scene.hidden = true;
  scene.classList.remove('is-lit');
  candleStatus.textContent = ', velita apagada';
  candleButton.hidden = false;
  lightButton.hidden = false;
  revelation.hidden = true;
  cover.hidden = false;
  window.scrollTo(0, 0);
  openButton.focus({ preventScroll: true });
});
