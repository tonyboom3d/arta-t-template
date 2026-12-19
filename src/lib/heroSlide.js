// Shares the hero carousel position with the top announcement strip,
// so the strip can show a timer for the slide on screen.
let state = { index: 0, total: 3, duration: 7000, active: false };
const listeners = new Set();

export function publishHeroSlide(next) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

export function subscribeHeroSlide(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getHeroSlide() {
  return state;
}