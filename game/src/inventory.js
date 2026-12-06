// inventory.js — the satchel strip at the bottom of the screen.
// Two objects, both drawn as text glyphs on brass slots: a brass key and a
// bottle of clock oil. Clicking a slot selects it; clicking it again puts it
// away. Used objects fade but stay visible, so the strip always shows both.

export const ITEMS = [
  { id: 'key', name: 'Brass Key', icon: '\u{1F5DD}', hint: 'Opens the locked drawer' },
  { id: 'oil', name: 'Clock Oil', icon: '\u{1F9F4}', hint: 'Wakes dry gears' },
];

export function buildInventoryStrip(container, state, onSelect) {
  container.querySelectorAll('.slot').forEach((el) => el.remove());
  for (const item of ITEMS) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.dataset.item = item.id;
    slot.title = `${item.name} — ${item.hint}`;
    if (state.selected === item.id) slot.classList.add('selected');
    if (state.usedItems.has(item.id)) slot.classList.add('used');
    const icon = document.createElement('span');
    icon.className = 'icon';
    icon.textContent = item.icon;
    const name = document.createElement('span');
    name.textContent = item.name;
    slot.append(icon, name);
    slot.addEventListener('click', () => onSelect(item.id));
    container.appendChild(slot);
  }
}
