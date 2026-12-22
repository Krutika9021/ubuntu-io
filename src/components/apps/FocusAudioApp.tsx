import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Pause, Play, Volume2 } from 'lucide-react';

interface SoundPreset {
  id: 'rain' | 'pad' | 'brown';
  title: string;
  subtitle: string;
}

const PRESETS: SoundPreset[] = [
  {
    id: 'rain',
    title: 'Gentle Rain',
    subtitle: 'Filtered pink-like ambient rain for deep focus',
  },
  {
    id: 'pad',
    title: 'Warm Synth Pad',
    subtitle: 'Soft low harmonic drone synthesized in real time',
  },
  {
    id: 'brown',
    title: 'Deep Brown Noise',
    subtitle: 'Steady low-frequency mask for reading & coding',
  },
];

export function FocusAudioApp() {
  const [presetId, setPresetId] = useState<SoundPreset['id']>('rain');
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(35);
  const [elapsedSec, setElapsedSec] = useState(0);

  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const stopNodesRef = useRef<(() => void) | null>(null);

  const stopAudio = () => {
    stopNodesRef.current?.();
    stopNodesRef.current = null;
  };

  const startPreset = (id: SoundPreset['id']) => {
    stopAudio();
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.value = (volume / 100) * 0.25;
    masterGain.connect(ctx.destination);
    gainRef.current = masterGain;

    if (id === 'pad') {
      const freqs = [130.81, 196.0, 261.63]; // C3, G3, C4 warm chord
      const oscs = freqs.map((f) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        osc.type = 'sine';
        osc.frequency.value = f;
        filter.type = 'lowpass';
        filter.frequency.value = 380;
        const g = ctx.createGain();
        g.gain.value = 0.22;
        osc.connect(filter);
        filter.connect(g);
        g.connect(masterGain);
        osc.start();
        return osc;
      });
      stopNodesRef.current = () => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // ignore
          }
        });
        masterGain.disconnect();
      };
      return;
    }

    // Generate noise buffer for Rain / Brown noise
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= id === 'rain' ? 2.4 : 3.2;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = id === 'rain' ? 'bandpass' : 'lowpass';
    filter.frequency.value = id === 'rain' ? 950 : 280;
    if (id === 'rain') filter.Q.value = 0.55;

    src.connect(filter);
    filter.connect(masterGain);
    src.start();

    stopNodesRef.current = () => {
      try {
        src.stop();
      } catch {
        // ignore
      }
      masterGain.disconnect();
    };
  };

  useEffect(() => {
    if (gainRef.current) {
      gainRef.current.gain.value = (volume / 100) * 0.25;
    }
  }, [volume]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    return () => {
      stopAudio();
      void ctxRef.current?.close();
    };
  }, []);

  const togglePlay = () => {
    if (playing) {
      stopAudio();
      setPlaying(false);
    } else {
      startPreset(presetId);
      setPlaying(true);
    }
  };

  const selectPreset = (id: SoundPreset['id']) => {
    setPresetId(id);
    if (playing) {
      startPreset(id);
    }
  };

  const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
  const secs = String(elapsedSec % 60).padStart(2, '0');
  const current = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  return (
    <div className="h-full flex flex-col bg-[#121212] text-zinc-100 p-5 gap-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-wider text-[#1DB954]">
            Built-in Web Audio
          </p>
          <h2 className="text-xl font-bold text-white mt-0.5">{current.title}</h2>
          <p className="text-xs text-zinc-400 mt-1">{current.subtitle}</p>
        </div>
        <span className="font-mono text-xs text-zinc-400 tabular-nums shrink-0">
          {mins}:{secs}
        </span>
      </div>

      {/* Preset list */}
      <div className="divide-y divide-white/10 border-y border-white/10 flex-1 overflow-y-auto os-scroll">
        {PRESETS.map((preset) => {
          const active = preset.id === presetId;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => selectPreset(preset.id)}
              className={`w-full py-3 px-2 text-left transition-colors flex items-center justify-between gap-3 ${
                active ? 'text-[#1DB954]' : 'text-zinc-300 hover:text-white'
              }`}
            >
              <div>
                <div className="text-sm font-medium">{preset.title}</div>
                <div className="text-[11px] text-zinc-400">{preset.subtitle}</div>
              </div>
              {active && playing && (
                <span className="text-[10.5px] font-mono text-[#1DB954]">Playing</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1DB954] hover:bg-[#1ed760] text-black text-xs font-bold transition-colors"
          >
            {playing ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                Play
              </>
            )}
          </button>

          <div className="flex items-center gap-2 flex-1 max-w-[180px]">
            <Volume2 className="w-4 h-4 text-zinc-400 shrink-0" />
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              aria-label="Audio volume"
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full accent-[#1DB954] cursor-pointer"
            />
          </div>
        </div>

        <a
          href="https://open.spotify.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400 hover:text-white transition-colors"
        >
          Open Spotify Web Player
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
