// Original procedural soundtrack and effects. Nothing is fetched from audio CDNs.
let ctx, master, compressor, musicTimer, energy = 0, enabled = true;
const voices = new Set();
let beat = 0;
function init() {
  if (!ctx) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    ctx = new Audio();
    master = ctx.createGain(); master.gain.value = .38;
    compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -18; compressor.ratio.value = 7;
    master.connect(compressor).connect(ctx.destination);
  }
  void ctx.resume().catch(() => {});
  return true;
}
function tone(hz, duration, volume=.1, type='sine', delay=0, endHz) {
  if (!ctx || !enabled) return;
  const oscillator = ctx.createOscillator(), gain = ctx.createGain();
  const t = ctx.currentTime + delay;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(hz, t);
  if (endHz) oscillator.frequency.exponentialRampToValueAtTime(endHz,t+duration);
  gain.gain.setValueAtTime(.0001,t);
  gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),t+.008);
  gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
  oscillator.connect(gain).connect(master);
  voices.add(oscillator);
  oscillator.onended=()=>{voices.delete(oscillator); oscillator.disconnect(); gain.disconnect();};
  oscillator.start(t); oscillator.stop(t+duration+.02);
}
function silence() {
  clearTimeout(musicTimer); musicTimer=null;
  for(const voice of voices) {try {voice.stop();} catch { /* already ended */ }}
  voices.clear();
  if(typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(0);
}
function pulse() {
  if(!enabled || !ctx) return;
  const scale=[0,7,12,15,12,7,10,7];
  const root=energy>3?146.83:110;
  const freq=root*2**(scale[beat%8]/12);
  tone(freq,.13,.025+energy*.007,'triangle');
  if(beat%2===0) tone(root/2,.18,.07+energy*.009,'sine',0,35);
  if(energy>=2 && beat%4===0) tone(freq*2,.1,.025,'sawtooth',.07);
  if(energy>=4) tone(2200+beat%3*700,.035,.012,'square',.03);
  beat++;
  musicTimer=setTimeout(pulse,60000/(116+energy*15)/2);
}
export const audio = {
  unlock() {try {return init();} catch {return false;}},
  enable(value) {enabled=value; if(!enabled) silence();},
  scene(combo,round,blackout=false) {
    silence();
    energy=blackout?0:Math.min(5,(combo/10)**1.6*2+round*.7);
    if(!blackout && enabled && ctx) pulse();
  },
  suspend() {silence();},
  shot() {tone(130,.09,.25,'sawtooth',0,38); tone(1800,.06,.08,'square',0,140);},
  correct(combo,round) {
    const pitch=196*2**(Math.log2(combo+1)*.55);
    const layers=Math.min(6,1+Math.floor(combo/3));
    for(let i=0;i<layers;i++) tone(pitch*(1+i*.5),.15+i*.035,.02+Math.min(combo,20)*.001,'triangle',.14+.02*i);
    tone(65,.3,.25,'sine',.14,30);
    [1,1.25,1.5,2].slice(0,Math.min(4,1+Math.ceil(combo/2))).forEach((n,i)=>tone(pitch*n,.26,.1+round*.015,'triangle',.14+i*.055));
    tone(pitch*3,.48,.035,'sawtooth',.2);
  },
  miss() {silence(); /* The sudden lack of sound is the miss effect. */},
  cue(level=1) {
    const notes=[0,4,7,12,16,19,24,28,31,36];
    notes.slice(0,Math.min(10,5+level)).forEach((n,i)=>tone(164.81*2**(n/12),.24+level*.035,.07+level*.008,'sawtooth',i*(.085-level*.008)));
    tone(44+level*4,.4+level*.05,.25,'sine');
    if(level>1) [0,7,12,16,19].slice(0,level).forEach((n,i)=>tone(392*2**(n/12),.35+level*.05,.07,'triangle',.35+i*.07));
  },
  finish() {silence(); [0,4,7,12].forEach((n,i)=>tone(261.63*2**(n/12),.7,.12,'triangle',i*.12));},
};
