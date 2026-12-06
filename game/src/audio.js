// audio.js — every sound the game makes, synthesised live with WebAudio. No audio
// files, no network: a click blip, a warm pickup chime, a soft bell for the ending.
// The context is created on the first user gesture, so browsers never block it.

let ctx = null;
let muted = false;

function ensureCtx() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  return ctx;
}

export function unlockAudio() {
  const c = ensureCtx();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
}

function tone(freq, when, dur, type, gain) {
  const c = ensureCtx();
  if (!c || muted) return;
  const osc = c.createOscillator();
  const amp = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);
  amp.gain.setValueAtTime(0.0001, when);
  amp.gain.exponentialRampToValueAtTime(gain, when + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(amp);
  amp.connect(c.destination);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

export function playClick() {
  const c = ensureCtx();
  if (!c) return;
  tone(620, c.currentTime, 0.07, 'triangle', 0.12);
}

export function playSelect() {
  const c = ensureCtx();
  if (!c) return;
  tone(440, c.currentTime, 0.06, 'sine', 0.1);
  tone(660, c.currentTime + 0.05, 0.08, 'sine', 0.08);
}

export function playPickup() {
  const c = ensureCtx();
  if (!c) return;
  const t = c.currentTime;
  tone(523.25, t, 0.14, 'sine', 0.14);
  tone(783.99, t + 0.09, 0.2, 'sine', 0.12);
}

export function playUnlock() {
  const c = ensureCtx();
  if (!c) return;
  const t = c.currentTime;
  tone(392, t, 0.12, 'triangle', 0.12);
  tone(587.33, t + 0.1, 0.16, 'triangle', 0.12);
  tone(880, t + 0.2, 0.24, 'sine', 0.1);
}

export function playBell() {
  const c = ensureCtx();
  if (!c) return;
  const t = c.currentTime;
  tone(1046.5, t, 0.9, 'sine', 0.14);
  tone(1568, t + 0.02, 0.7, 'sine', 0.06);
  tone(2093, t + 0.05, 0.5, 'sine', 0.04);
}

export function playMeow() {
  const c = ensureCtx();
  if (!c) return;
  const osc = c.createOscillator();
  const amp = c.createGain();
  const t = c.currentTime;
  osc.type = 'sine';
  osc.frequency.setValueAtTime(720, t);
  osc.frequency.exponentialRampToValueAtTime(540, t + 0.18);
  osc.frequency.exponentialRampToValueAtTime(880, t + 0.32);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(0.1, t + 0.03);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
  osc.connect(amp);
  amp.connect(c.destination);
  osc.start(t);
  osc.stop(t + 0.4);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}
