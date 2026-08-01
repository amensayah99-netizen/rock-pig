// Tab navigation logic
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
    
    document.getElementById('tab-' + tabId).classList.add('active');
    
    const links = document.querySelectorAll('.nav-link');
    if (tabId === 'overview') links[0].classList.add('active');
    if (tabId === 'hyrax') links[1].classList.add('active');
    if (tabId === 'metal') links[2].classList.add('active');
    if (tabId === 'synth') links[3].classList.add('active');
}

// Stage Name Generator
const prefixes = ['Iron', 'Thunder', 'Tusk', 'Granite', 'Heavy', 'Savage', 'Voodoo', 'Riff'];
const suffixes = ['Shredder', 'Pig', 'Hyrax', 'Crusher', 'Squealer', 'Snort', 'Boulderer', 'Beast'];

function generateName() {
    const pre = prefixes[Math.floor(Math.random() * prefixes.length)];
    const suf = suffixes[Math.floor(Math.random() * suffixes.length)];
    document.getElementById('stageName').innerText = pre + " " + suf;
}

// Real-time Web Audio API Synthesizer
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new AudioCtx();
    }
}

function playSound(type) {
    initAudio();
    const now = audioCtx.currentTime;

    if (type === 'riff') {
        // Synthesize heavy guitar power chord
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc1.type = 'sawtooth';
        osc2.type = 'square';

        osc1.frequency.setValueAtTime(110, now); // A2
        osc2.frequency.setValueAtTime(164.81, now); // E3

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(audioCtx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.6);
        osc2.stop(now + 0.6);

    } else if (type === 'squeal') {
        // Pitch bend high squeal
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1600, now + 0.2);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.4);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now);
        osc.stop(now + 0.4);

    } else if (type === 'bass') {
        // Sub bass drop
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(130, now);
        osc.frequency.exponentialRampToValueAtTime(35, now + 0.5);

        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now);
        osc.stop(now + 0.5);

    } else if (type === 'power') {
        // Triad power chord
        [146.83, 220, 293.66].forEach(freq => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.8);
        });
    }
}