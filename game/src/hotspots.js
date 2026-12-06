// hotspots.js — the three places in the room that answer a click.
// Each hotspot is a glowing ring on the scene with a hover tooltip. The
// positions are fractions of the 1280x720 stage so they sit on the painted
// objects no matter how the stage is scaled.

export const HOTSPOTS = [
  { id: 'clock', label: 'Owl Clock', x: 0.5, y: 0.347 },
  { id: 'drawer', label: 'Locked Drawer', x: 0.828, y: 0.75 },
  { id: 'lantern', label: 'Brass Lantern', x: 0.917, y: 0.36 },
];

export function buildHotspots(container, onClick) {
  container.querySelectorAll('.hotspot').forEach((el) => el.remove());
  for (const spot of HOTSPOTS) {
    const el = document.createElement('div');
    el.className = 'hotspot';
    el.dataset.hotspot = spot.id;
    el.style.left = `${spot.x * 100}%`;
    el.style.top = `${spot.y * 100}%`;
    const tip = document.createElement('span');
    tip.className = 'tip';
    tip.textContent = spot.label;
    el.append(tip);
    el.addEventListener('click', () => onClick(spot.id));
    container.appendChild(el);
  }
}
