// dialog.js — every line Mara says, chosen by what the player has done.
// Mara remembers: once the clock ticks, her greeting and her answers change,
// and once the drawer opens she talks about the gear, not the lock.

export const DIALOG = {
  intro: 'The owl clock stopped at midnight, and the morning never came. Help me wake the workshop.',
  clockDry: 'Its gears are dry as old bones. A drop of oil would sing them awake.',
  clockOiled: 'Listen — it ticks! Grandfather’s owl remembers the time. The chime should have loosened the drawer’s cold lock by now.',
  clockAfterOil: 'Tick… tock… tick… tock. Music, after so many silent nights.',
  drawerLocked: 'Locked tight. Good thing I keep the brass key in my satchel.',
  drawerCold: 'The key slides in, but the lock won’t turn — cold as the stopped clock. Wake the owl first, then try again.',
  drawerOpened: 'There it is — the golden gear, still warm from the owl’s chime! With this, the workshop hums again.',
  lanternDim: 'The lantern’s flame is shy tonight. It will burn brighter once the clock ticks again.',
  lanternLit: 'See how the lantern burns now? The workshop is waking, room by room.',
  wrongItem: 'That won’t work here. The clock wants oil, the drawer wants the key.',
  oilUsed: 'There — one drop on each gear. Now listen…',
  keyUsed: 'The key turns like it was made for this lock. Because it was.',
  won: 'The owl chimes, the golden gear turns, and morning spills through the round window at last.',
};

/** Pick the line Mara says when a hotspot is clicked with no item in hand. */
export function lineForHotspot(state, hotspotId) {
  if (hotspotId === 'clock') return state.clockOiled ? DIALOG.clockAfterOil : DIALOG.clockDry;
  if (hotspotId === 'drawer') {
    if (state.drawerOpen) return DIALOG.drawerOpened;
    return DIALOG.drawerLocked;
  }
  if (hotspotId === 'lantern') return state.clockOiled ? DIALOG.lanternLit : DIALOG.lanternDim;
  return DIALOG.intro;
}

/** The line Mara says right after a puzzle step lands. */
export function lineForProgress(state) {
  if (state.won) return DIALOG.won;
  if (state.clockOiled && state.drawerOpen) return DIALOG.drawerOpened;
  if (state.clockOiled) return DIALOG.clockOiled;
  return DIALOG.intro;
}
