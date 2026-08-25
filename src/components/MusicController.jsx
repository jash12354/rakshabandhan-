import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';
import { CONFIG } from '../data/config';

export default function MusicController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(CONFIG.music.defaultVolume);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const oscGroupRef = useRef(null);

  useEffect(() => {
    const savedAudioState = localStorage.getItem('rakhi_music_enabled');
    if (savedAudioState === 'true') {
      setIsPlaying(false);
    }
  }, []);

  const startSynthDrone = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      const ctx = audioCtxRef.current;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume * 0.15, ctx.currentTime);
      masterGain.connect(ctx.destination);

      const freqs = [138.59, 138.59 * 1.5, 138.59 * 2, 277.18 * 1.25];
      const oscs = freqs.map((f) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start();
        return { osc, gain };
      });

      oscGroupRef.current = { masterGain, oscs };
    } catch (e) {
      console.warn("Synth fallback error:", e);
    }
  };

  const stopSynthDrone = () => {
    if (oscGroupRef.current) {
      try {
        oscGroupRef.current.oscs.forEach(({ osc }) => osc.stop());
        oscGroupRef.current = null;
      } catch (e) {}
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!isPlaying) {
      if (audio) {
        audio.play().then(() => {
          setIsPlaying(true);
          localStorage.setItem('rakhi_music_enabled', 'true');
        }).catch((err) => {
          console.log("Audio file play failed, starting synth fallback...", err);
          startSynthDrone();
          setIsPlaying(true);
          localStorage.setItem('rakhi_music_enabled', 'true');
        });
      } else {
        startSynthDrone();
        setIsPlaying(true);
        localStorage.setItem('rakhi_music_enabled', 'true');
      }
    } else {
      if (audio) audio.pause();
      stopSynthDrone();
      setIsPlaying(false);
      localStorage.setItem('rakhi_music_enabled', 'false');
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = !isMuted;
    }
    if (oscGroupRef.current && audioCtxRef.current) {
      oscGroupRef.current.masterGain.gain.setValueAtTime(
        !isMuted ? 0 : volume * 0.15,
        audioCtxRef.current.currentTime
      );
    }
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
    if (oscGroupRef.current && audioCtxRef.current) {
      oscGroupRef.current.masterGain.gain.setValueAtTime(
        val * 0.15,
        audioCtxRef.current.currentTime
      );
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
      <audio
        ref={audioRef}
        src={CONFIG.music.audioPath}
        loop
        onError={() => console.log("MP3 file not found or unplayable, synth ready as fallback.")}
      />

      <div className="glass-card-gold rounded-full px-3 py-1.5 flex items-center space-x-2 shadow-gold-glow">
        <button
          onClick={togglePlay}
          className="p-1.5 text-gold hover:text-gold-light transition-transform active:scale-95 flex items-center space-x-1 min-h-[44px] min-w-[44px] justify-center"
          aria-label={isPlaying ? "Pause Music" : "Play Music"}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 animate-pulse text-gold-light" />
          ) : (
            <Play className="w-4 h-4 text-gold" />
          )}
          <Music className={`w-3.5 h-3.5 ${isPlaying ? 'animate-spin' : ''} text-gold/80 hidden sm:inline`} />
        </button>

        {isPlaying && (
          <div className="relative flex items-center" onMouseEnter={() => setShowVolumeSlider(true)} onMouseLeave={() => setShowVolumeSlider(false)}>
            <button
              onClick={toggleMute}
              className="p-1 text-gold/80 hover:text-gold min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {showVolumeSlider && (
              <div className="absolute right-0 top-full mt-2 p-2 glass-card rounded-lg shadow-xl">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-20 accent-gold cursor-pointer"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
