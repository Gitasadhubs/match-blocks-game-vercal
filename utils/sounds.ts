// A small collection of royalty-free sound effects encoded in Base64
const sounds = {
  // A gentle pop for invalid moves
  click: 'data:audio/wav;base64,UklGRlIAAABXQVZFZm10IBAAAAABAAEAiFcAAIhXAAACABgAZGF0YUgAAAAAAP9/AAAA//8E/w0AAA==',
  // A rewarding sound for matching blocks
  match: 'data:audio/wav;base64,UklGRmIAAABXQVZFZm10IBAAAAABAAEAiFcAAIhXAAACABgAZGF0YWYAAAAA/v8H//8P/xT/If8y/z3/Q/5I/kv+UP5b/mP+b/5x/nP+d/55/nv+gP6E/oj+jP6Q/pP+nP6h/qf+rP6w/rX+u/69/sH+yv7Q/tb+4/7z/v8=',
  // A sound for the game ending
  gameOver: 'data:audio/wav;base64,UklGRkIAAABXQVZFZm10IBAAAAABAAEAiFcAAIhXAAACABgAZGF0YT4AAAAA9P8u/wD3/yL/B/b/Hv8M9f8f/xX1/yT/H/T/J/8s8/8u/zPz/zL/O/H/Pf8/8P8+/',
  // A sound for starting a new game
  newGame: 'data:audio/wav;base64,UklGRkIAAABXQVZFZm10IBAAAAABAAEAiFcAAIhXAAACABgAZGF0YT4AAAAA/v8H/wH/EP8B/yL/A/8s/wX/Nv8H/z7/Cf9E/wz/Sf8P/1H/Ev9b/xX/Y/8Z/2v/HP9x/x3/eP8g/3v/I/9//yY=',
};

// The sound objects are kept in a pool to avoid re-creating them constantly and to allow preloading.
const audioPool: { [key in keyof typeof sounds]?: HTMLAudioElement } = {};

const preloadSounds = () => {
    for (const key in sounds) {
        const soundName = key as keyof typeof sounds;
        if (!audioPool[soundName]) {
            const audio = new Audio(sounds[soundName]);
            audio.preload = 'auto';
            audioPool[soundName] = audio;
        }
    }
};

// Preload sounds when the module is loaded.
preloadSounds();

export type SoundName = keyof typeof sounds;

export const playSound = (soundName: SoundName) => {
  const audio = audioPool[soundName];
  if (audio) {
    // Rewind to the start so the sound can be played again before it finishes
    audio.currentTime = 0; 
    audio.play().catch(e => {
        // Browser autoplay policies might prevent audio from playing before user interaction.
        // We can safely ignore this error and log it for debugging purposes.
        console.warn(`Could not play sound "${soundName}":`, e);
    });
  }
};
