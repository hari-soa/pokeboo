const CRY_VOLUME = 0.4;

let currentAudio: HTMLAudioElement | null = null;

export function playCry(url: string | null) {
  currentAudio?.pause();

  if (!url) {
    return;
  }

  currentAudio = new Audio(url);
  currentAudio.volume = CRY_VOLUME;
  currentAudio.play().catch(() => {});
}
