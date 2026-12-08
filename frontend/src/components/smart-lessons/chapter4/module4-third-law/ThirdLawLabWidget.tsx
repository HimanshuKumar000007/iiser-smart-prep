import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function ThirdLawLabWidget() {
  const [mA, setMA] = useState(2.0); // kg
  const [mB, setMB] = useState(6.0); // kg
  const [fMag, setFMag] = useState(30); // N

  const aA = fMag / mA; // leftward
  const aB = fMag / mB; // rightward

  const handleReset = () => {
    setMA(2.0);
    setMB(6.0);
    setFMag(30);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
            Interactive Dual-Body Interaction Lab
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Newton's Third Law: Equal Forces, Unequal Accelerations
          </h4>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-heading font-medium transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Lab</span>
        </button>
      </div>

      {/* SVG Dual-Body Interaction Canvas */}
      <div className="relative w-full h-64 sm:h-72 rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 260" className="w-full h-full select-none">
          {/* Surface */}
          <line x1="40" y1="200" x2="460" y2="200" stroke="#334155" strokeWidth="2.5" />

          {/* Cart A (Left) */}
          <rect x="110" y="130" width="80" height="70" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <circle cx="125" cy="200" r="6" fill="#475569" stroke="#94a3b8" />
          <circle cx="175" cy="200" r="6" fill="#475569" stroke="#94a3b8" />
          <text x="150" y="165" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            Cart A
          </text>
          <text x="150" y="182" fill="#a78bfa" fontSize="11" fontFamily="monospace" textAnchor="middle">
            m_A = {mA.toFixed(1)} kg
          </text>

          {/* Cart B (Right) */}
          <rect x="310" y="110" width="100" height="90" rx="8" fill="#142823" stroke="#34d399" strokeWidth="2" />
          <circle cx="330" cy="200" r="6" fill="#475569" stroke="#94a3b8" />
          <circle cx="390" cy="200" r="6" fill="#475569" stroke="#94a3b8" />
          <text x="360" y="155" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            Cart B
          </text>
          <text x="360" y="172" fill="#6ee7b7" fontSize="11" fontFamily="monospace" textAnchor="middle">
            m_B = {mB.toFixed(1)} kg
          </text>

          {/* Compressed Spring / Contact Interaction Zone */}
          <path
            d="M 190 165 L 205 155 L 220 175 L 235 155 L 250 175 L 265 155 L 280 175 L 295 155 L 310 165"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Force on Cart A (Leftward from Spring) */}
          <line x1="150" y1="90" x2="60" y2="90" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow-rose)" />
          <text x="105" y="80" fill="#f43f5e" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            F_BA = {fMag} N (←)
          </text>
          <text x="105" y="105" fill="#cbd5e1" fontSize="10" fontFamily="sans-serif" textAnchor="middle">
            Force on A by B
          </text>

          {/* Force on Cart B (Rightward from Spring) */}
          <line x1="360" y1="75" x2="450" y2="75" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow-emerald)" />
          <text x="405" y="65" fill="#10b981" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            F_AB = {fMag} N (→)
          </text>
          <text x="405" y="90" fill="#cbd5e1" fontSize="10" fontFamily="sans-serif" textAnchor="middle">
            Force on B by A
          </text>

          {/* Bottom Acceleration Indicators */}
          <text x="150" y="235" fill="#f43f5e" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            a_A = {aA.toFixed(1)} m/s² (←)
          </text>
          <text x="360" y="235" fill="#10b981" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            a_B = {aB.toFixed(1)} m/s² (→)
          </text>

          {/* Equal & Opposite Badge (Top Center) */}
          <g transform="translate(180, 20)">
            <rect width="140" height="32" rx="8" fill="#080C1F" stroke="#fbbf24" strokeWidth="1.5" />
            <text x="70" y="21" fill="#fbbf24" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              F_AB = -F_BA
            </text>
          </g>

          <defs>
            <marker id="arrow-rose" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#f43f5e" />
            </marker>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#10b981" />
            </marker>
          </defs>
        </svg>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-purple-300">Cart A Mass (m_A):</span>
            <span className="font-mono font-bold text-white">{mA.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="10.0"
            step="0.5"
            value={mA}
            onChange={(e) => setMA(parseFloat(e.target.value))}
            className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-emerald-300">Cart B Mass (m_B):</span>
            <span className="font-mono font-bold text-white">{mB.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="10.0"
            step="0.5"
            value={mB}
            onChange={(e) => setMB(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-amber-300">Interaction Force (|F|):</span>
            <span className="font-mono font-bold text-white">{fMag} N</span>
          </div>
          <input
            type="range"
            min="10"
            max="60"
            step="5"
            value={fMag}
            onChange={(e) => setFMag(parseInt(e.target.value, 10))}
            className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Explanation Callout */}
      <div className="p-3.5 rounded-xl bg-[#060916] border border-white/5 text-xs text-white/80 space-y-1 font-heading">
        <span className="text-amber-400 font-mono font-bold block">Key Third-Law Observation:</span>
        <p className="text-[11.5px] text-white/70 leading-relaxed">
          The interaction force magnitudes are <strong className="text-white">strictly identical ({fMag} N)</strong> on both bodies at every instant. However, because their masses differ (<span className="font-mono text-purple-300">{mA} kg</span> vs <span className="font-mono text-emerald-300">{mB} kg</span>), the lighter cart experiences a significantly higher acceleration (<span className="font-mono text-rose-400">{aA.toFixed(1)} m/s²</span> vs <span className="font-mono text-emerald-400">{aB.toFixed(1)} m/s²</span>)!
        </p>
      </div>
    </div>
  );
}
