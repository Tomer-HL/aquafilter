// Shared contact constants and helpers.
export const WA_URL = 'https://wa.me/972506830881'   // WhatsApp destination (unchanged)
// WhatsApp link with a ready-to-send message in the page language
export const waLink = (text) => `${WA_URL}?text=${encodeURIComponent(text)}`
export const PHONE = '0506830881'
