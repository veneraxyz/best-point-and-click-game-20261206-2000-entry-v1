// puzzle.js — the one small puzzle in the room, as a state machine.
// Oil wakes the owl clock. The key opens the drawer. When both are done the
// golden gear turns, the owl chimes, and the workshop — and the game — is won.

import { DIALOG } from './dialog.js';

/**
 * Try to use `itemId` on `hotspotId`. Returns the dialog line Mara says,
 * and mutates `state` when the pairing is right.
 */
export function useItemOnHotspot(state, itemId, hotspotId) {
  if (itemId === 'oil' && hotspotId === 'clock') {
    if (state.clockOiled) return DIALOG.clockAfterOil;
    state.clockOiled = true;
    state.clockChimeAt = Date.now();
    state.usedItems.add('oil');
    state.selected = null;
    checkWin(state);
    return state.won ? DIALOG.won : DIALOG.oilUsed;
  }
  if (itemId === 'key' && hotspotId === 'drawer') {
    if (state.drawerOpen) return DIALOG.drawerOpened;
    // The lock is frozen by the same stopped time that stopped the owl:
    // only the clock's chime loosens it, so the key turns after the oiling.
    if (!state.clockOiled) return DIALOG.drawerCold;
    state.drawerOpen = true;
    state.usedItems.add('key');
    state.selected = null;
    checkWin(state);
    return state.won ? DIALOG.won : DIALOG.keyUsed;
  }
  return DIALOG.wrongItem;
}

/** The workshop is won when the clock ticks and the drawer stands open. */
export function checkWin(state) {
  if (state.clockOiled && state.drawerOpen && !state.won) {
    state.won = true;
  }
  return state.won;
}
