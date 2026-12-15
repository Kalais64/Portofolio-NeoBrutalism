// Soft "bubble pop" click sound, synthesized with Web Audio (no audio files).
let ctx;
let last = 0;

function pop() {
  ctx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  const t = ctx.currentTime;
  if (t - last < 0.04) return; // avoid stacking on double-fires
  last = t;

  const out = ctx.createGain();
  out.gain.value = 0.22;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 2400;
  lp.connect(out).connect(ctx.destination);

  // body: round sine that bends upward quickly — a bubbly "bloop"
  const body = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  body.type = 'sine';
  const base = 520 + Math.random() * 60; // tiny variation so repeats don't feel robotic
  body.frequency.setValueAtTime(base, t);
  body.frequency.exponentialRampToValueAtTime(base * 1.9, t + 0.045);
  bodyGain.gain.setValueAtTime(0.0001, t);
  bodyGain.gain.exponentialRampToValueAtTime(0.5, t + 0.006);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
  body.connect(bodyGain).connect(lp);

  // sparkle: quiet octave overtone for a glassy top
  const top = ctx.createOscillator();
  const topGain = ctx.createGain();
  top.type = 'triangle';
  top.frequency.setValueAtTime(base * 2, t);
  top.frequency.exponentialRampToValueAtTime(base * 3.2, t + 0.04);
  topGain.gain.setValueAtTime(0.0001, t);
  topGain.gain.exponentialRampToValueAtTime(0.12, t + 0.004);
  topGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
  top.connect(topGain).connect(lp);

  body.start(t);
  top.start(t);
  body.stop(t + 0.14);
  top.stop(t + 0.08);
}

export function installClickSfx() {
  const onClick = (e) => {
    if (e.target.closest?.('a, button, [role="tab"], .card-hit, .slide-img, .gallery-thumb')) pop();
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
