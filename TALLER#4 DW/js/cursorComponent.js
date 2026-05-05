// cursorComponent.js
export function initCustomCursor() {
  // Evitar duplicados
  if (document.querySelector('.cursor')) return;

  // Crear elementos
  const cursor = document.createElement('div');
  const trail = document.createElement('div');

  cursor.className = 'cursor';
  trail.className = 'cursor-trail';

  document.body.appendChild(cursor);
  document.body.appendChild(trail);

  // Detectar touch
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    trail.style.transform = `translate(${trailX}px, ${trailY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  const interactive = 'a, button, input, textarea, select';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactive)) {
      cursor.style.width = '18px';
      cursor.style.height = '18px';
      trail.style.width = '50px';
      trail.style.height = '50px';
      trail.style.opacity = '0.6';
    }
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactive)) {
      cursor.style.width = '';
      cursor.style.height = '';
      trail.style.width = '';
      trail.style.height = '';
      trail.style.opacity = '';
    }
  });

  document.body.style.cursor = 'none';
}