/* ═══════════════════════════════════════════
   cursor.js — Custom cursor & trail
═══════════════════════════════════════════ */

(function () {
  const cursor = document.getElementById('cursor');
  const trail  = document.getElementById('cursorTrail');

  if (!cursor || !trail) return;

  // Hide on touch devices
  if (window.matchMedia('(pointer: coarse)').matches) {
    cursor.style.display = 'none';
    trail.style.display  = 'none';
    document.body.style.cursor = 'auto';
    return;
  }

  let mouseX = 0, mouseY = 0;
  let trailX  = 0, trailY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  /* Trail uses lerp for smooth follow */
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    trail.style.transform = `translate(${trailX}px, ${trailY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  /* Expand cursor on interactive elements */
  const interactiveSelectors = 'a, button, [role="tab"], input, select, textarea, label';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactiveSelectors)) {
      cursor.style.width  = '18px';
      cursor.style.height = '18px';
      trail.style.width   = '50px';
      trail.style.height  = '50px';
      trail.style.opacity = '0.6';
    }
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactiveSelectors)) {
      cursor.style.width  = '';
      cursor.style.height = '';
      trail.style.width   = '';
      trail.style.height  = '';
      trail.style.opacity = '';
    }
  });

  /* Click ripple */
  document.addEventListener('mousedown', () => {
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(0.7)`;
  });
  document.addEventListener('mouseup', () => {
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(1)`;
  });
})();