import { ambientAudio } from './ambientAudio';

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: string | HTMLElement,
        config: {
          height?: string | number;
          width?: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  destroy: () => void;
}

export type AudioSourceType = 'youtube' | 'ambient';

export interface MusicPlayerState {
  playing: boolean;
  muted: boolean;
  source: AudioSourceType;
  youtubeReady: boolean;
}

type Listener = (state: MusicPlayerState) => void;

/**
 * Plays the official YouTube stream of "Sajni" from Laapataa Ladies via the
 * YouTube IFrame Player API, and gracefully falls back to the built-in soft
 * ambient melody if the embed cannot load or is blocked by the browser/network.
 */
class WeddingMusicPlayer {
  private player: YTPlayerInstance | null = null;
  private videoId = '2LZ6BbFSNIQ';
  private containerId = '';
  private ytApiRequested = false;
  private ytFailed = false;
  private wantPlaying = false;
  private state: MusicPlayerState = {
    playing: false,
    muted: true,
    source: 'youtube',
    youtubeReady: false,
  };
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener({ ...this.state });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(partial: Partial<MusicPlayerState>): void {
    this.state = { ...this.state, ...partial };
    const snapshot = { ...this.state };
    this.listeners.forEach((listener) => listener(snapshot));
  }

  mount(containerId: string, videoId: string): void {
    this.containerId = containerId;
    this.videoId = videoId;
    if (typeof window === 'undefined') return;
    if (this.player || this.ytFailed) return;

    if (window.YT?.Player) {
      this.createPlayer();
      return;
    }

    if (!this.ytApiRequested) {
      this.ytApiRequested = true;
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof previousReady === 'function') previousReady();
        this.createPlayer();
      };

      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        this.fallbackToAmbient();
      };
      document.head.appendChild(script);
    }
  }

  private createPlayer(): void {
    if (!this.containerId || this.player || !window.YT?.Player) return;
    const host = document.getElementById(this.containerId);
    if (!host) return;

    try {
      this.player = new window.YT.Player(this.containerId, {
        width: '1',
        height: '1',
        videoId: this.videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          playlist: this.videoId,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            event.target.setVolume(72);
            this.emit({ youtubeReady: true, source: 'youtube' });
            if (this.wantPlaying && !this.state.muted) {
              try {
                ambientAudio.setMuted(true);
                event.target.unMute();
                event.target.playVideo();
                this.emit({ playing: true, source: 'youtube' });
              } catch {
                // Browser may require a direct user gesture
              }
            }
          },
          onStateChange: (event) => {
            if (event.data === 1) {
              ambientAudio.setMuted(true);
              this.emit({ playing: true, source: 'youtube' });
            } else if (event.data === 2) {
              this.emit({ playing: false });
            } else if (event.data === 0) {
              // Loop fallback
              this.player?.playVideo();
            }
          },
          onError: () => {
            this.fallbackToAmbient();
          },
        },
      });
    } catch {
      this.fallbackToAmbient();
    }
  }

  private fallbackToAmbient(): void {
    this.ytFailed = true;
    this.emit({ youtubeReady: false, source: 'ambient' });
    if (this.wantPlaying && !this.state.muted) {
      const ok = ambientAudio.start();
      this.emit({ playing: ok, source: 'ambient' });
    }
  }

  play(): void {
    this.wantPlaying = true;
    this.emit({ muted: false });

    if (this.player && this.state.youtubeReady && !this.ytFailed) {
      try {
        ambientAudio.setMuted(true);
        this.player.unMute();
        this.player.setVolume(72);
        this.player.playVideo();
        this.emit({ playing: true, muted: false, source: 'youtube' });
        return;
      } catch {
        this.fallbackToAmbient();
        return;
      }
    }

    if (this.ytFailed) {
      const ok = ambientAudio.start();
      this.emit({ playing: ok, muted: !ok, source: 'ambient' });
      return;
    }

    // While YouTube iframe is still initializing, keep waiting cleanly before falling back
    window.setTimeout(() => {
      if (this.wantPlaying && !this.state.muted && !this.state.youtubeReady && !this.ytFailed) {
        this.fallbackToAmbient();
      }
    }, 6000);
  }

  toggleMute(): void {
    if (this.state.muted || !this.state.playing) {
      this.play();
      return;
    }
    this.wantPlaying = false;
    if (this.player && !this.ytFailed) {
      try {
        this.player.mute();
        this.player.pauseVideo();
      } catch {
        // Ignore teardown issues
      }
    }
    ambientAudio.setMuted(true);
    this.emit({ muted: true, playing: false });
  }

  destroy(): void {
    this.wantPlaying = false;
    ambientAudio.stop();
    if (this.player) {
      try {
        this.player.destroy();
      } catch {
        // Ignore
      }
      this.player = null;
    }
  }
}

export const weddingMusic = new WeddingMusicPlayer();
