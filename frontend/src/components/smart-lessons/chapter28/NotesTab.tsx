import React from 'react';
import { InlineMath, BlockMath } from './MathView';
import { 
  BookOpen, 
  Layers, 
  Atom, 
  Zap, 
  ShieldCheck, 
  RotateCw, 
  Activity, 
  Sparkles,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const NotesTab: React.FC = () => {
  return (
    <div data-smartprep-rev="true" data-rev-flat-cards="true" className="space-y-6 sm:space-y-8 min-w-0">
      {/* Tab Banner */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-slate-900 to-blue-950/30 border border-cyan-500/30 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
            Semiconductor Electronics — Rapid Revision Notes & Key Takeaways
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
          High-yield summary cards meticulously distilled for the IISER Aptitude Test (IAT). Review core theorems, band gap thresholds, carrier statistics, junction equations, and rectifier parameters.
        </p>
      </div>

      {/* 6 Key Revision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-w-0">
        {/* Card 1 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4 hover:border-cyan-500/40 transition-colors">
          <div className="flex items-center gap-3 text-cyan-400">
            <Layers className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">
              1. Classification of Solids & Energy Band Theory
            </h3>
          </div>
          <div className="text-xs text-slate-300 space-y-2">
            <p>
              • <strong>Energy Bands:</strong> Pauli exclusion splits discrete atomic levels into continuous energy bands containing <InlineMath math="2(2l+1)N" /> closely spaced states.
            </p>
            <p>
              • <strong>Conductors:</strong> Valence and conduction bands overlap (<InlineMath math="E_g = 0" />) or conduction band is partially filled. High conductivity (<InlineMath math="\sigma \sim 10^2 - 10^8\text{ S/m}" />). Positive temp coefficient (<InlineMath math="\alpha > 0" />).
            </p>
            <p>
              • <strong>Insulators:</strong> Large forbidden gap (<InlineMath math="E_g > 3\text{ eV}" />, e.g., Diamond <InlineMath math="E_g \approx 5.4\text{ eV}" />). Empty conduction band, completely full valence band at 300 K.
            </p>
            <p>
              • <strong>Semiconductors:</strong> Small forbidden gap (<InlineMath math="E_g < 3\text{ eV}" />, e.g., Silicon <InlineMath math="1.12\text{ eV}" />, Germanium <InlineMath math="0.67\text{ eV}" />). Negative temp coefficient (<InlineMath math="\alpha < 0" />): conductivity increases exponentially with temperature.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4 hover:border-cyan-500/40 transition-colors">
          <div className="flex items-center gap-3 text-cyan-400">
            <Atom className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">
              2. Intrinsic Semiconductors & Hole Dynamics
            </h3>
          </div>
          <div className="text-xs text-slate-300 space-y-2">
            <p>
              • <strong>At 0 K:</strong> All covalent bonds intact. <InlineMath math="\sigma = 0" />, ideal electrical insulator.
            </p>
            <p>
              • <strong>Thermal Generation:</strong> Generates electron-hole pairs concurrently: <InlineMath math="n_e = n_h = n_i" />.
            </p>
            <p>
              • <strong>Hole Nature:</strong> A vacant valence state acting as an effective quasiparticle with positive charge <InlineMath math="+q" /> and effective mass <InlineMath math="m_h^*" />.
            </p>
            <p>
              • <strong>Mobility:</strong> <InlineMath math="\mu_e > \mu_h" /> because electron motion occurs in unpopulated conduction states whereas hole motion requires breaking adjacent covalent bonds.
            </p>
            <p>
              • <strong>Total Conductivity:</strong> <InlineMath math="\sigma_i = q \, n_i \, (\mu_e + \mu_h)" />, with <InlineMath math="n_i(T) \propto T^{3/2} \exp(-E_g / 2k_B T)" />.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4 hover:border-amber-500/40 transition-colors">
          <div className="flex items-center gap-3 text-amber-400">
            <Zap className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">
              3. Extrinsic Semiconductors & Doping
            </h3>
          </div>
          <div className="text-xs text-slate-300 space-y-2">
            <p>
              • <strong>n-type (Donors):</strong> Pentavalent dopants (P, As, Sb). Donor level lies <InlineMath math="\sim 0.05\text{ eV}" /> below <InlineMath math="E_C" />. Majority = Electrons (<InlineMath math="n \approx N_D" />), Minority = Holes (<InlineMath math="p \approx n_i^2 / N_D" />).
            </p>
            <p>
              • <strong>p-type (Acceptors):</strong> Trivalent dopants (B, Al, Ga, In). Acceptor level lies <InlineMath math="\sim 0.05\text{ eV}" /> above <InlineMath math="E_V" />. Majority = Holes (<InlineMath math="p \approx N_A" />), Minority = Electrons (<InlineMath math="n \approx n_i^2 / N_A" />).
            </p>
            <p>
              • <strong>Law of Mass Action:</strong> <InlineMath math="n \cdot p = n_i^2(T)" /> holds at thermal equilibrium for both intrinsic and extrinsic crystals.
            </p>
            <p>
              • <strong>Bulk Neutrality:</strong> <InlineMath math="p + N_D^+ = n + N_A^-" />. Bulk n-type and p-type crystals are strictly <strong>electrically neutral</strong> (<InlineMath math="Q = 0" />)!
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4 hover:border-amber-500/40 transition-colors">
          <div className="flex items-center gap-3 text-amber-400">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">
              4. The p–n Junction Formation & Equilibrium
            </h3>
          </div>
          <div className="text-xs text-slate-300 space-y-2">
            <p>
              • <strong>Diffusion:</strong> Driven by concentration gradient; holes diffuse <InlineMath math="p \to n" />, electrons <InlineMath math="n \to p" />, creating <InlineMath math="I_{\text{diff}}" /> (from <InlineMath math="p \to n" />).
            </p>
            <p>
              • <strong>Depletion Layer:</strong> Uncovers immobile positive donor ions (<InlineMath math="N_D^+" />) on n-side and negative acceptor ions (<InlineMath math="N_A^-" />) on p-side.
            </p>
            <p>
              • <strong>Built-in Field:</strong> <InlineMath math="\vec{E}_{\text{bi}}" /> points from <strong>n to p</strong>, driving drift current <InlineMath math="I_{\text{drift}}" /> (from <InlineMath math="n \to p" />).
            </p>
            <p>
              • <strong>Equilibrium:</strong> <InlineMath math="I_{\text{diff}} = I_{\text{drift}} \implies I_{\text{net}} = 0" />.
            </p>
            <p>
              • <strong>Barrier Potential:</strong> <InlineMath math="V_0 = V_T \ln(N_A N_D / n_i^2)" /> (<InlineMath math="\approx 0.7\text{ V}" /> for Si, <InlineMath math="0.3\text{ V}" /> for Ge).
            </p>
            <p>
              • <strong>Depletion Width:</strong> <InlineMath math="N_A x_p = N_D x_n" />. Depletion penetrates deeper into the lightly doped side.
            </p>
          </div>
        </div>

        {/* Card 5 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4 hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center gap-3 text-emerald-400">
            <Activity className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">
              5. Diode Biasing & V–I Characteristics
            </h3>
          </div>
          <div className="text-xs text-slate-300 space-y-2">
            <p>
              • <strong>Forward Bias:</strong> Anode (+), Cathode (-). Barrier lowered to <InlineMath math="V_0 - V" />, depletion narrows. Exponential conduction beyond knee voltage (<InlineMath math="V_k \approx 0.7\text{ V}" /> for Si, <InlineMath math="0.3\text{ V}" /> for Ge).
            </p>
            <p>
              • <strong>Reverse Bias:</strong> Anode (-), Cathode (+). Barrier raised to <InlineMath math="V_0 + V_R" />, depletion widens. Tiny saturation current <InlineMath math="I_s" /> (pA in Si, <InlineMath math="\mu\text{A}" /> in Ge) doubles every <InlineMath math="10^\circ\text{C}" />.
            </p>
            <p>
              • <strong>Shockley Equation:</strong> <InlineMath math="I = I_s [\exp(V / \eta V_T) - 1]" />.
            </p>
            <p>
              • <strong>Dynamic Resistance:</strong> <InlineMath math="r_d = \Delta V / \Delta I \approx \eta V_T / I_D \approx 26\text{ mV} / I_D\text{ (mA)}" />.
            </p>
            <p>
              • <strong>Breakdown:</strong> Zener (<InlineMath math="V < 5\text{ V}" />, heavily doped, tunneling) vs Avalanche (<InlineMath math="V > 6\text{ V}" />, lightly doped, impact ionization).
            </p>
          </div>
        </div>

        {/* Card 6 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4 hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center gap-3 text-emerald-400">
            <RotateCw className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">
              6. Diode as Rectifier & Filter Smoothing
            </h3>
          </div>
          <div className="text-xs text-slate-300 space-y-2">
            <p>
              • <strong>Half-Wave:</strong> 1 diode. <InlineMath math="V_{\text{DC}} = V_m/\pi \approx 0.318 V_m" />, <InlineMath math="V_{\text{RMS}} = V_m/2" />, <InlineMath math="\gamma = 1.21" />, <InlineMath math="\eta_{\text{max}} = 40.6\%" />, <InlineMath math="f_{\text{ripple}} = f" />, <InlineMath math="\text{PIV} = V_m" />.
            </p>
            <p>
              • <strong>Full-Wave:</strong> 2 diodes (Center-tapped) or 4 diodes (Bridge). <InlineMath math="V_{\text{DC}} = 2V_m/\pi \approx 0.637 V_m" />, <InlineMath math="V_{\text{RMS}} = V_m/\sqrt{2}" />, <InlineMath math="\gamma = 0.482" />, <InlineMath math="\eta_{\text{max}} = 81.2\%" />, <InlineMath math="f_{\text{ripple}} = 2f" />.
            </p>
            <p>
              • <strong>PIV Comparison:</strong> Bridge <InlineMath math="\text{PIV} = V_m" />; Center-tapped <InlineMath math="\text{PIV} = 2V_m" />.
            </p>
            <p>
              • <strong>Capacitor Filter:</strong> Charges at peak <InlineMath math="V_m" /> and slowly discharges through <InlineMath math="R_L" />. Ripple: <InlineMath math="V_r = \frac{I_{\text{DC}}}{2 f C}" />, <InlineMath math="\gamma = \frac{1}{4\sqrt{3} f C R_L}" />.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
