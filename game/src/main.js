// main.js — boots "Mara and the Clockwork Owl".
// Owns the game state, the animation loop that repaints the scene, and the
// wiring between hotspots, the satchel and Mara's dialog.

import { drawScene } from './scene.js';
import { buildHotspots } from './hotspots.js';
import { buildInventoryStrip } from './inventory.js';
import { useItemOnHotspot } from './puzzle.js';
import { DIALOG, lineForHotspot } from './dialog.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const dialogLine = document.getElementById('dialog-line');
const inventoryEl = document.getElementById('inventory');
const hotspotsEl = document.getElementById('hotspots');
const winEl = document.getElementById('win');

const state = {
  clockOiled: false,
  clockChimeAt: null,
  drawerOpen: false,
  won: false,
  selected: null,
  usedItems: new Set(),
};

function say(line) {
  dialogLine.textContent = line;
}

function refreshInventory() {
  buildInventoryStrip(inventoryEl, state, (itemId) => {
    state.selected = state.selected === itemId ? null : itemId;
    refreshInventory();
    refreshHotspotArming();
  });
}

function refreshHotspotArming() {
  hotspotsEl.querySelectorAll('.hotspot').forEach((el) => {
    el.classList.toggle('armed', state.selected !== null);
  });
}

function onHotspot(id) {
  if (state.selected) {
    say(useItemOnHotspot(state, state.selected, id));
  } else {
    say(lineForHotspot(state, id));
  }
  refreshInventory();
  refreshHotspotArming();
  if (state.won) {
    document.getElementById('win-line').textContent = DIALOG.won;
    winEl.classList.add('show');
  }
}

buildHotspots(hotspotsEl, onHotspot);
refreshInventory();

document.getElementById('again').addEventListener('click', () => {
  state.clockOiled = false;
  state.clockChimeAt = null;
  state.drawerOpen = false;
  state.won = false;
  state.selected = null;
  state.usedItems = new Set();
  winEl.classList.remove('show');
  say(DIALOG.intro);
  refreshInventory();
  refreshHotspotArming();
});

// Keyboard: 1 and 2 pick the satchel's objects, Escape puts one away.
document.addEventListener('keydown', (event) => {
  if (event.key === '1' || event.key === '2') {
    const itemId = event.key === '1' ? 'key' : 'oil';
    state.selected = state.selected === itemId ? null : itemId;
    refreshInventory();
    refreshHotspotArming();
  } else if (event.key === 'Escape') {
    state.selected = null;
    refreshInventory();
    refreshHotspotArming();
  }
});

// The scene repaints every frame: pendulum, gears, blinking owl, lamplight.
function frame(t) {
  drawScene(ctx, state, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
