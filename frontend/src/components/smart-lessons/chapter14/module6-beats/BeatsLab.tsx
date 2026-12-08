import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, HelpCircle, Activity } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export function BeatsLab() {
  const [f1, setF1] = useState<number>(256); // Hz
  const [f2, setF2] = useState<number>(252); // Hz
  const [amp1, setAmp1] = useState<number>(30); // px
  const [amp2, setAmp2] = useState<number>(30); // px

  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.15); // soft default
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const fBeat = Math.abs(f1 - f2);
  const tBeat = fBeat > 0 ? 1 / fBeat : 0;
  const fCarrier = (f1 + f2) / 2;

  // Web Audio lifecycle (strictly user triggered)
  const toggleAudio = () => {
    if (isPlayingAudio) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  const startAudio = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const gain = ctx.createGain();
      gain.gain.value = volume;
      gain.connect(ctx.destination);
      gainNodeRef.current = gain;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(f1, ctx.currentTime);
      osc1.connect(gain);
      osc1.start();
      osc1Ref.current = osc1;

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(f2, ctx.currentTime);
      osc2.connect(gain);
      osc2.start();
      osc2Ref.current = osc2;

      setIsPlayingAudio(true);
    } catch (err) {
      console.warn('AudioContext not supported or blocked:', err);
    }
  };

  const stopAudio = () => {
    try {
      if (osc1Ref.current) {
        osc1Ref.current.stop();
        osc1Ref.current.disconnect();
        osc1Ref.current = null;
      }
      if (osc2Ref.current) {
        osc2Ref.current.stop();
        osc2Ref.current.disconnect();
        osc2Ref.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    } catch (err) {
      console.error(err);
    }
    setIsPlayingAudio(false);
  };

  // Update audio frequencies when sliders change
  useEffect(() => {
    if (audioCtxRef.current && osc1Ref.current && osc2Ref.current) {
      osc1Ref.current.frequency.setValueAtTime(f1, audioCtxRef.current.currentTime);
      osc2Ref.current.frequency.setValueAtTime(f2, audioCtxRef.current.currentTime);
    }
  }, [f1, f2]);

  // Update volume
  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  // Visual waveform drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const centerY = height * 0.52;

    // Center line
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.setLineDash([4, 4]);
    ctx.moveTo(30, centerY);
    ctx.lineTo(width - 30, centerY);
    ctx.stroke();
    ctx.setLineDash([]);

    // For visualization, we map time t from 0 to 1 second across the canvas width
    const timeScale = 1.0; // 1 second span
    const startX = 30;
    const endX = width - 30;
    const plotWidth = endX - startX;

    // Carrier frequency for drawing: scale down audio frequency so cycles are visible to the human eye!
    // Real audio f1=256, f2=252 has Δf = 4 Hz.
    // Visually, we set visual carrier to ~24 Hz and visual Δf to fBeat * 1.5
    const visF1 = 20 + fBeat * 0.5;
    const visF2 = 20 - fBeat * 0.5;
    const visOmega1 = 2 * Math.PI * visF1;
    const visOmega2 = 2 * Math.PI * visF2;

    // Draw Slowly Varying Modulation Envelope Bounds (±2A cos(π Δf t))
    const envAmp = amp1 + amp2;
    const deltaOmega = Math.PI * fBeat; // envelope frequency

    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);

    for (let px = startX; px <= endX; px += 2) {
      const t = ((px - startX) / plotWidth) * timeScale;
      const env = envAmp * Math.abs(Math.cos(deltaOmega * t));
      const y = centerY - env;
      if (px === startX) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();

    ctx.beginPath();
    for (let px = startX; px <= endX; px += 2) {
      const t = ((px - startX) / plotWidth) * timeScale;
      const env = -envAmp * Math.abs(Math.cos(deltaOmega * t));
      const y = centerY - env;
      if (px === startX) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Resultant Beat Waveform y(t) = y1 + y2
    ctx.beginPath();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;

    for (let px = startX; px <= endX; px += 2) {
      const t = ((px - startX) / plotWidth) * timeScale;
      const y1 = amp1 * Math.sin(visOmega1 * t);
      const y2 = amp2 * Math.sin(visOmega2 * t);
      const y = centerY - (y1 + y2);
      if (px === startX) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();

    // Beat Period Markers
    if (fBeat > 0 && tBeat <= 1.0) {
      const beatPx = (tBeat / timeScale) * plotWidth;
      const mX1 = startX;
      const mX2 = startX + beatPx;

      ctx.beginPath();
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 1.5;
      ctx.moveTo(mX1, centerY - envAmp - 12);
      ctx.lineTo(mX2, centerY - envAmp - 12);
      ctx.moveTo(mX1, centerY - envAmp - 18);
      ctx.lineTo(mX1, centerY - envAmp - 6);
      ctx.moveTo(mX2, centerY - envAmp - 18);
      ctx.lineTo(mX2, centerY - envAmp - 6);
      ctx.stroke();

      ctx.fillStyle = '#c084fc';
      ctx.font = '11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Beat Period T_beat = ${tBeat.toFixed(2)} s`, (mX1 + mX2) / 2, centerY - envAmp - 22);
    }

    // Top Legend
    ctx.font = '11px monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'left';
    ctx.fillText(`Source 1: f₁ = ${f1} Hz`, startX + 10, 24);
    ctx.fillStyle = '#c084fc';
    ctx.fillText(`Source 2: f₂ = ${f2} Hz`, startX + 170, 24);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`Beat Frequency: f_beat = |${f1} - ${f2}| = ${fBeat} Hz`, startX + 330, 24);
  }, [f1, f2, amp1, amp2, fBeat, tBeat]);

  const handleReset = () => {
    setF1(256);
    setF2(252);
    setAmp1(30);
    setAmp2(30);
    stopAudio();
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 my-6 shadow-xl font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Acoustic Beats Laboratory & Audio Synthesizer
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Observe amplitude envelope modulation and listen to acoustic beating in real-time.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Audio toggle button */}
          <button
            onClick={toggleAudio}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer shadow ${
              isPlayingAudio
                ? 'bg-rose-500 hover:bg-rose-600 text-white animate-pulse'
                : 'bg-emerald-500 hover:bg-emerald-400 text-black'
            }`}
          >
            {isPlayingAudio ? (
              <>
                <VolumeX className="w-4 h-4" />
                <span>Mute Audio</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Play Sound</span>
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowGuide(!showGuide)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-amber-400 border border-white/10 cursor-pointer"
            title="Lab Guide"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showGuide && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 space-y-1 font-sans">
          <p>
            <strong>Physical Origin of Beats:</strong> When two sound waves with close frequencies (<InlineMath math="f_1 \approx f_2" />) superpose, their relative phase drifts continuously from <InlineMath math="0" /> (constructive loudness peak) to <InlineMath math="\pi" /> (destructive minimum). The dashed white line represents the envelope <InlineMath math="2A\cos[\pi(f_1 - f_2)t]" />. Because loudness depends on the square of amplitude, the ear perceives <strong>two loudness maxima per full cosine envelope cycle</strong>, yielding <InlineMath math="f_{\text{beat}} = |f_1 - f_2|" />!
          </p>
        </div>
      )}

      {/* Canvas */}
      <div className="w-full bg-[#040611] rounded-xl border border-white/5 overflow-hidden flex justify-center items-center">
        <canvas
          ref={canvasRef}
          width={760}
          height={220}
          className="w-full max-w-full h-auto block select-none"
        />
      </div>

      {/* Frequency Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-sans">
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-white/70">
            <span>Fork 1 Frequency (f₁)</span>
            <span className="font-mono text-cyan-300 font-bold">{f1} Hz</span>
          </div>
          <input
            type="range"
            min={240}
            max={270}
            step={1}
            value={f1}
            onChange={(e) => setF1(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-white/70">
            <span>Fork 2 Frequency (f₂)</span>
            <span className="font-mono text-purple-300 font-bold">{f2} Hz</span>
          </div>
          <input
            type="range"
            min={240}
            max={270}
            step={1}
            value={f2}
            onChange={(e) => setF2(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Live Readout & Volume Control */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5 text-xs text-white/70 font-sans">
        <div className="flex items-center gap-2">
          <span className="text-white/50">Volume:</span>
          <input
            type="range"
            min={0.02}
            max={0.35}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24 accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="font-mono text-amber-300 text-xs sm:text-sm">
          <span>Beat Frequency: </span>
          <span className="font-bold text-white">|{f1} - {f2}| = </span>
          <span className="text-emerald-400 font-bold">{fBeat} beats/second</span>
        </div>
      </div>
    </div>
  );
}
