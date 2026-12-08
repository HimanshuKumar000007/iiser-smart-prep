import { useState, useRef } from 'react';
import { RotateCcw, HelpCircle, Activity, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

type ChargingMethod = 'friction' | 'conduction' | 'induction';

export function ChargeTransferLab() {
  const [method, setMethod] = useState<ChargingMethod>('friction');
  const [rodPosition, setRodPosition] = useState<number>(180); // x px
  const [isGrounded, setIsGrounded] = useState<boolean>(false);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  // Object charge states (number of elementary charges represented)
  const [obj1Charge, setObj1Charge] = useState<number>(-8); // Rod
  const [obj2Charge, setObj2Charge] = useState<number>(0);  // Sphere

  const handleRub = () => {
    // Friction transfers electrons from cloth to rod
    setObj1Charge((prev) => Math.max(-16, prev - 2));
    setObj2Charge((prev) => Math.min(16, prev + 2));
  };

  const handleTouch = () => {
    // Conduction shares net charge equally upon contact
    const total = obj1Charge + obj2Charge;
    const half1 = Math.floor(total / 2);
    const half2 = total - half1;
    setObj1Charge(half1);
    setObj2Charge(half2);
  };

  const handleGround = () => {
    if (!isGrounded) {
      // Grounding neutralizes or allows induction transfer
      if (method === 'induction' && rodPosition < 220) {
        // Rod is negative nearby: electrons are repelled to ground, leaving positive charge
        setObj2Charge(Math.abs(obj1Charge) > 4 ? 6 : 4);
      } else {
        setObj2Charge(0);
      }
      setIsGrounded(true);
    } else {
      setIsGrounded(false);
    }
  };

  const handleReset = () => {
    setMethod('friction');
    setRodPosition(180);
    setIsGrounded(false);
    setObj1Charge(-8);
    setObj2Charge(0);
  };

  const netCharge = obj1Charge + obj2Charge;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 my-6 shadow-xl font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Charge Transfer & Conservation Laboratory
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Investigate friction, conduction, electrostatic induction, and grounding.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Method selector */}
          <div className="flex p-0.5 rounded-xl bg-[#040611] border border-white/10 text-xs">
            {(['friction', 'conduction', 'induction'] as ChargingMethod[]).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMethod(m);
                  if (m === 'friction') {
                    setObj1Charge(-8);
                    setObj2Charge(0);
                  } else if (m === 'conduction') {
                    setObj1Charge(-10);
                    setObj2Charge(0);
                  } else {
                    setObj1Charge(-8);
                    setObj2Charge(0);
                  }
                  setIsGrounded(false);
                }}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg capitalize transition-all cursor-pointer ${
                  method === m
                    ? 'bg-amber-500 text-black font-bold shadow'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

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
            <strong>Law of Charge Conservation:</strong> Notice that in <em>friction</em>, total net charge <InlineMath math="Q_{\text{net}} = q_{\text{rod}} + q_{\text{cloth}}" /> remains strictly zero (electrons are merely transferred). In <em>induction</em>, bringing a charged rod nearby polarizes the neutral sphere. Connecting a grounding wire drains repelled mobile electrons to Earth, leaving the sphere permanently with the opposite charge!
          </p>
        </div>
      )}

      {/* Visual Canvas Representation */}
      <div className="w-full bg-[#040611] rounded-xl border border-white/5 p-4 sm:p-6 flex flex-col items-center justify-center min-h-[200px] space-y-4">
        <div className="flex items-center justify-around w-full max-w-lg gap-6">
          {/* Object 1: Charged Rod / Cloth */}
          <div className="flex flex-col items-center space-y-2">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase">
              {method === 'friction' ? 'Silk Cloth' : 'Charged Ebonite Rod'}
            </span>
            <div
              className={`w-28 sm:w-36 h-12 rounded-xl border flex items-center justify-center transition-all ${
                obj1Charge < 0
                  ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                  : obj1Charge > 0
                  ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  : 'bg-white/5 border-white/10 text-white/40'
              }`}
            >
              <span className="font-mono text-sm font-bold">
                {obj1Charge > 0 ? `+${obj1Charge} e` : `${obj1Charge} e`}
              </span>
            </div>
            <span className="text-[10px] font-mono text-white/50">
              q₁ = {(obj1Charge * 1.6).toFixed(1)} × 10⁻¹⁹ C
            </span>
          </div>

          {/* Interaction Zone */}
          <div className="flex flex-col items-center space-y-1">
            <span className="text-xs font-mono text-white/40">
              {method === 'friction'
                ? '← Rubbing →'
                : method === 'conduction'
                ? 'Contact Transfer'
                : 'Induction Gap'}
            </span>
            <div className="h-0.5 w-12 bg-gradient-to-r from-amber-500/40 to-cyan-500/40" />
          </div>

          {/* Object 2: Metallic Sphere */}
          <div className="flex flex-col items-center space-y-2">
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
              Metallic Conductor Sphere
            </span>
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 flex items-center justify-center transition-all ${
                obj2Charge < 0
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                  : obj2Charge > 0
                  ? 'bg-rose-500/20 border-rose-400 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.2)]'
                  : 'bg-white/5 border-white/20 text-white/40'
              }`}
            >
              <span className="font-mono text-sm font-bold">
                {obj2Charge > 0 ? `+${obj2Charge} e` : `${obj2Charge} e`}
              </span>
            </div>
            <span className="text-[10px] font-mono text-white/50">
              q₂ = {(obj2Charge * 1.6).toFixed(1)} × 10⁻¹⁹ C
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {method === 'friction' && (
            <button
              onClick={handleRub}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs cursor-pointer shadow"
            >
              Rub Objects Together
            </button>
          )}

          {method === 'conduction' && (
            <button
              onClick={handleTouch}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs cursor-pointer shadow"
            >
              Touch Objects (Conduction Contact)
            </button>
          )}

          {method === 'induction' && (
            <button
              onClick={handleGround}
              className={`px-4 py-2 rounded-xl font-bold text-xs cursor-pointer transition-all shadow ${
                isGrounded
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-black'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
              }`}
            >
              {isGrounded ? 'Disconnect Ground Wire' : 'Connect Ground to Sphere'}
            </button>
          )}
        </div>
      </div>

      {/* Charge Conservation Ledger */}
      <div className="p-3.5 rounded-xl bg-[#040611] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono">
        <div className="text-white/60">
          <span>Charge Conservation: </span>
          <span className="text-white font-bold">
            q₁ ({obj1Charge}e) + q₂ ({obj2Charge}e) = {netCharge}e
          </span>
        </div>
        <div className="text-amber-400 font-bold">
          Quantized: Q = n e, with n = {netCharge}
        </div>
      </div>
    </div>
  );
}
