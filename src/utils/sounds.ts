// Sound effect utilities using Web Audio API
const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)() : null;

type SoundType = 'complete' | 'levelUp' | 'achievement' | 'click' | 'error' | 'xp';

const playTone = (frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.3) => {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = frequency;
  oscillator.type = type;

  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
};

const playSequence = (notes: { freq: number; dur: number; delay: number }[], type: OscillatorType = 'sine') => {
  notes.forEach(({ freq, dur, delay }) => {
    setTimeout(() => playTone(freq, dur, type), delay * 1000);
  });
};

export const playSound = (soundType: SoundType, enabled = true) => {
  if (!enabled || !audioContext) return;

  // Resume audio context if suspended (browser autoplay policy)
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }

  switch (soundType) {
    case 'complete':
      // Pleasant completion chime
      playSequence([
        { freq: 523.25, dur: 0.1, delay: 0 },      // C5
        { freq: 659.25, dur: 0.1, delay: 0.1 },    // E5
        { freq: 783.99, dur: 0.2, delay: 0.2 },    // G5
      ]);
      break;

    case 'levelUp':
      // Epic level up fanfare
      playSequence([
        { freq: 261.63, dur: 0.15, delay: 0 },     // C4
        { freq: 329.63, dur: 0.15, delay: 0.1 },   // E4
        { freq: 392.00, dur: 0.15, delay: 0.2 },   // G4
        { freq: 523.25, dur: 0.15, delay: 0.3 },   // C5
        { freq: 659.25, dur: 0.15, delay: 0.4 },   // E5
        { freq: 783.99, dur: 0.3, delay: 0.5 },    // G5
      ], 'triangle');
      break;

    case 'achievement':
      // Achievement unlocked sound
      playSequence([
        { freq: 440, dur: 0.1, delay: 0 },         // A4
        { freq: 554.37, dur: 0.1, delay: 0.08 },   // C#5
        { freq: 659.25, dur: 0.1, delay: 0.16 },   // E5
        { freq: 880, dur: 0.25, delay: 0.24 },     // A5
      ], 'triangle');
      break;

    case 'click':
      // Subtle click
      playTone(800, 0.05, 'sine', 0.1);
      break;

    case 'error':
      // Error buzz
      playTone(200, 0.15, 'sawtooth', 0.2);
      break;

    case 'xp':
      // XP gain sparkle
      playTone(1200, 0.08, 'sine', 0.15);
      setTimeout(() => playTone(1400, 0.08, 'sine', 0.12), 50);
      break;
  }
};

// Vibration for mobile devices
export const vibrate = (pattern: number | number[] = 50) => {
  if ('vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
};
