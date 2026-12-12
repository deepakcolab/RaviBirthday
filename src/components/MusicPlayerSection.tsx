import React, { useEffect, useRef, useState } from 'react';
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { RAVI_FULL_NAME, RAVI_LOGO_SRC } from '../data/raviContent';
import { audioEngine, DEFAULT_TRACKS, MusicTrack } from '../utils/birthdayAudio';
import { FairyLightDivider } from './FestiveDecorations';

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function MusicPlayerSection() {
  const [tracks, setTracks] = useState<MusicTrack[]>(DEFAULT_TRACKS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [volume, setVolume] = useState(0.65);
  const [muted, setMuted] = useState(false);
  const [bars, setBars] = useState<number[]>(() => Array(24).fill(12));
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentTrack = tracks[activeIndex];

  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  useEffect(() => {
    audioEngine.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    audioEngine.setMuted(muted);
  }, [muted]);

  // Elapsed playback clock & real-time Web Audio visualizer
  useEffect(() => {
    if (!isPlaying) {
      setBars(Array(24).fill(10));
      return;
    }

    const tick = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= currentTrack.durationSec) {
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    let rafId = 0;
    const updateVisualizer = () => {
      const freq = audioEngine.getFrequencyData();
      const nextBars: number[] = [];
      for (let i = 0; i < 24; i += 1) {
        const val = freq[i % freq.length] || 0;
        const heightPct = Math.max(12, Math.min(100, Math.round((val / 255) * 100)));
        nextBars.push(heightPct);
      }
      setBars(nextBars);
      rafId = window.requestAnimationFrame(updateVisualizer);
    };
    rafId = window.requestAnimationFrame(updateVisualizer);

    return () => {
      window.clearInterval(tick);
      window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying, currentTrack]);

  const startTrackAt = (index: number, seekRatio = 0) => {
    const target = tracks[index];
    setActiveIndex(index);
    setElapsedSec(Math.floor(seekRatio * target.durationSec));
    setIsPlaying(true);
    audioEngine.startTrack(target, seekRatio);
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
    } else {
      const ratio = currentTrack.durationSec > 0 ? elapsedSec / currentTrack.durationSec : 0;
      audioEngine.startTrack(currentTrack, ratio);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % tracks.length;
    startTrackAt(nextIdx, 0);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + tracks.length) % tracks.length;
    startTrackAt(prevIdx, 0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextSec = Number(e.target.value);
    setElapsedSec(nextSec);
    if (isPlaying) {
      if (currentTrack.isCustom) {
        audioEngine.seekCustomAudio(nextSec);
      } else {
        const ratio = currentTrack.durationSec > 0 ? nextSec / currentTrack.durationSec : 0;
        audioEngine.startTrack(currentTrack, ratio);
      }
    }
  };

  const handleUploadAudio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');

    const probe = new Audio(objectUrl);
    probe.addEventListener('loadedmetadata', () => {
      const duration = Number.isFinite(probe.duration) ? Math.ceil(probe.duration) : 180;
      const customTrack: MusicTrack = {
        id: `custom-${Date.now()}`,
        title: cleanName,
        artist: 'Your Uploaded Track',
        mood: 'Personal Dedication',
        durationSec: duration,
        bpm: 100,
        wave: 'sine',
        harmonyWave: 'sine',
        melody: [],
        chords: [],
        isCustom: true,
        customUrl: objectUrl,
      };
      setTracks((prev) => {
        const nextList = [customTrack, ...prev];
        setActiveIndex(0);
        setElapsedSec(0);
        setIsPlaying(true);
        audioEngine.startTrack(customTrack, 0);
        return nextList;
      });
    });

    e.target.value = '';
  };

  return (
    <section id="music" className="py-14 sm:py-20 bg-[#FFFBF2] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FairyLightDivider />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 mt-4">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#E11D48] mb-2">
              Soundtrack for the Night · Custom Audio Lounge
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#18181B]"
              style={{ textWrap: 'balance' }}
            >
              Birthday Music Player
            </h2>
            <p className="text-base text-[#52525B] mt-3 leading-relaxed">
              Press play for curated celebration instrumentals synthesized live in your browser — or
              load Ravi&apos;s favorite song directly from your device.
            </p>
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleUploadAudio}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#18181B] bg-white border border-[#F59E0B]/40 rounded-xl hover:bg-[#FEF3C7]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-4 h-4 text-[#E11D48]" />
              Play Your Own MP3
            </button>
          </div>
        </div>

        {/* Main Player Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border-2 border-[#F59E0B]/35 rounded-3xl p-6 sm:p-8 shadow-[0_14px_40px_rgba(180,83,9,0.08)]">
          {/* Left: Now Playing & Visualizer */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
              <div
                className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-[#E11D48] via-[#F59E0B] to-[#FDE047] shrink-0 shadow-[0_0_24px_rgba(245,158,11,0.3)] ${
                  isPlaying ? 'animate-vinyl' : ''
                }`}
              >
                <img
                  src={RAVI_LOGO_SRC}
                  alt={`Birthday emblem turntable of ${RAVI_FULL_NAME}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[#E11D48] mb-1">
                  {isPlaying ? 'Now Playing' : 'Ready to Play'} · {currentTrack.mood}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#18181B] truncate">
                  {currentTrack.title}
                </h3>
                <p className="text-sm text-[#52525B] mt-1">{currentTrack.artist}</p>
              </div>
            </div>

            {/* Real-Time Frequency Visualizer */}
            <div
              aria-hidden="true"
              className="h-24 rounded-2xl bg-[#121318] px-4 py-3 flex items-end justify-between gap-1.5 mb-6"
            >
              {bars.map((heightPct, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-full transition-transform duration-100"
                  style={{
                    height: `${heightPct}%`,
                    background:
                      idx % 3 === 0
                        ? '#E11D48'
                        : idx % 3 === 1
                          ? '#F59E0B'
                          : '#FDE047',
                    opacity: isPlaying ? 0.95 : 0.35,
                  }}
                />
              ))}
            </div>

            {/* Seek Scrubber */}
            <div className="mb-5">
              <input
                type="range"
                aria-label="Track playback position"
                min={0}
                max={currentTrack.durationSec}
                value={elapsedSec}
                onChange={handleSeek}
                className="w-full accent-[#E11D48] cursor-pointer"
              />
              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#52525B] mt-1">
                <span>{formatTime(elapsedSec)}</span>
                <span>{formatTime(currentTrack.durationSec)}</span>
              </div>
            </div>

            {/* Transport & Volume Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E7E5E0]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous track"
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-xl border border-[#E7E5E0] bg-[#FAFAF8] text-[#18181B] hover:bg-[#F0EFEA] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={isPlaying ? 'Pause music' : 'Play music'}
                  onClick={togglePlay}
                  className="w-12 h-12 rounded-xl bg-[#E11D48] text-white hover:bg-[#BE123C] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <button
                  type="button"
                  aria-label="Next track"
                  onClick={handleNext}
                  className="w-11 h-11 rounded-xl border border-[#E7E5E0] bg-[#FAFAF8] text-[#18181B] hover:bg-[#F0EFEA] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2.5 min-w-[150px]">
                <button
                  type="button"
                  aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                  onClick={() => setMuted((m) => !m)}
                  className="w-10 h-10 rounded-xl text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F3EF] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {muted || volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  aria-label="Volume"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    const nextVol = Number(e.target.value);
                    setVolume(nextVol);
                    if (nextVol > 0 && muted) setMuted(false);
                  }}
                  className="w-28 accent-[#18181B] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Right: Tracklist */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#E7E5E0] lg:pl-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#52525B] mb-3">
                Celebration Playlist ({tracks.length} tracks)
              </p>
              <div className="space-y-2">
                {tracks.map((track, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => startTrackAt(idx, 0)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        selected
                          ? 'bg-[#FFF1F2] text-[#9F1239]'
                          : 'bg-[#FAFAF8] text-[#18181B] hover:bg-[#F0EFEA]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{track.title}</p>
                        <p className="text-xs text-[#52525B] truncate mt-0.5">
                          {track.artist} · {track.mood}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-xs text-[#52525B] shrink-0">
                        {formatTime(track.durationSec)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-[#71717A] mt-6 leading-relaxed">
              Audio runs locally inside your browser with zero external stream failures. Upload any
              MP3/WAV to customize Ravi&apos;s celebration vibe.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
