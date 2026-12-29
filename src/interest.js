// Lets a button elsewhere on the page choose the option in the contact form.
export const BUNDLE = 'Business Bundle ($750)'
export const WEBSITE_ONLY = 'Website Only ($500)'
const EVENT = 'geg:interest'

export function pickInterest(value) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }))
}

export function onInterest(handler) {
  const listener = (e) => handler(e.detail)
  window.addEventListener(EVENT, listener)
  return () => window.removeEventListener(EVENT, listener)
}
