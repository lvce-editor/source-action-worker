// Pressing the mouse on the menu only prevents the default focus change (see the mousedown listener).
// The menu keeps the editor focused, so the editor does not close the menu before the click arrives.
export const handleMouseDown = <T>(state: T): T => {
  return state
}
