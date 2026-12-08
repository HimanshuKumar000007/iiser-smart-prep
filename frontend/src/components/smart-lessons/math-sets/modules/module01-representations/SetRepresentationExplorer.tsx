import React, { useState } from 'react';
import { Check, Plus, Trash2, RefreshCw, Layers, Sparkles } from 'lucide-react';
import { InlineMath } from '../../MathView';

interface PresetSet {
  id: string;
  name: string;
  description: string;
  roster: string[];
  setBuilder: string;
  condition: (n: number) => boolean;
}

const PRESETS: PresetSet[] = [
  {
    id: 'natural_lt_6',
    name: 'Natural numbers < 6',
    description: 'Natural numbers strictly less than 6',
    roster: ['1', '2', '3', '4', '5'],
    setBuilder: '{x \\in \\mathbb{N} \\mid x < 6}',
    condition: (n) => Number.isInteger(n) && n >= 1 && n < 6,
  },
  {
    id: 'vowels',
    name: 'English Vowels',
    description: 'Vowels of the English alphabet',
    roster: ['a', 'e', 'i', 'o', 'u'],
    setBuilder: '{x \\mid x \\text{ is a vowel in English}}',
    condition: () => false,
  },
  {
    id: 'primes_lt_20',
    name: 'Primes < 20',
    description: 'Prime numbers strictly below 20',
    roster: ['2', '3', '5', '7', '11', '13', '17', '19'],
    setBuilder: '{p \\in \\mathbb{P} \\mid p < 20}',
    condition: (n) => [2, 3, 5, 7, 11, 13, 17, 19].includes(n),
  },
  {
    id: 'squares_lt_30',
    name: 'Perfect Squares < 30',
    description: 'Square numbers of positive integers below 30',
    roster: ['1', '4', '9', '16', '25'],
    setBuilder: '{x^2 \\mid x \\in \\mathbb{N}, x^2 < 30}',
    condition: (n) => [1, 4, 9, 16, 25].includes(n),
  },
];

export const SetRepresentationExplorer: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<PresetSet>(PRESETS[0]);
  const [customElements, setCustomElements] = useState<string[]>(['1', '2', '3', '4', '5']);
  const [newElemInput, setNewElemInput] = useState('');
  const [activeView, setActiveView] = useState<'roster' | 'setbuilder' | 'descriptive'>('roster');
  const [testElem, setTestElem] = useState('3');

  // Compute distinct elements
  const distinctElements = Array.from(new Set(customElements));
  const cardinality = distinctElements.length;

  const handleAddElement = () => {
    if (!newElemInput.trim()) return;
    setCustomElements((prev) => [...prev, newElemInput.trim()]);
    setNewElemInput('');
  };

  const handleRemoveElement = (index: number) => {
    setCustomElements((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSelectPreset = (p: PresetSet) => {
    setSelectedPreset(p);
    setCustomElements([...p.roster]);
  };

  const isTestInSet = distinctElements.includes(testElem.trim());

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 01 • Set Representation Explorer
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Compare Roster form, Set-Builder notation, and verbal definitions while testing element distinctness and membership.
          </p>
        </div>

        <button
          onClick={() => handleSelectPreset(PRESETS[0])}
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          Reset Preset
        </button>
      </div>

      {/* Preset Buttons */}
      <div className="space-y-2">
        <label className="text-[11px] font-mono uppercase text-white/50 tracking-wider block">
          Choose a Predefined Benchmark Set
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelectPreset(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-heading font-medium transition-all cursor-pointer ${
                selectedPreset.id === p.id
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                  : 'bg-[#060814] text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Element editor & Distinctness Demo */}
      <div className="p-4 rounded-xl bg-[#060914] border border-white/5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-xs font-bold text-cyan-300 font-heading">
            Live Elements Array (Observe duplicate handling):
          </span>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newElemInput}
              onChange={(e) => setNewElemInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddElement()}
              placeholder="e.g. 5 or x"
              className="px-2.5 py-1 text-xs bg-white/5 border border-white/15 rounded-lg text-white w-24 sm:w-28 focus:outline-none focus:border-cyan-400"
            />
            <button
              onClick={handleAddElement}
              className="px-2.5 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" /> Add
            </button>
          </div>
        </div>

        {/* Current chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {customElements.map((el, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-white flex items-center gap-1.5"
            >
              <span>{el}</span>
              <button
                onClick={() => handleRemoveElement(idx)}
                className="text-white/40 hover:text-rose-400 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </span>
          ))}
          {customElements.length === 0 && (
            <span className="text-xs text-white/40 italic">Set is currently empty (\varnothing).</span>
          )}
        </div>
      </div>

      {/* Representation View Tabs */}
      <div className="space-y-3">
        <div className="flex border-b border-white/10 text-xs">
          <button
            onClick={() => setActiveView('roster')}
            className={`px-4 py-2 border-b-2 font-bold transition-all cursor-pointer ${
              activeView === 'roster'
                ? 'border-amber-400 text-amber-300 bg-amber-400/5'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            1. Roster Form (Tabular)
          </button>
          <button
            onClick={() => setActiveView('setbuilder')}
            className={`px-4 py-2 border-b-2 font-bold transition-all cursor-pointer ${
              activeView === 'setbuilder'
                ? 'border-cyan-400 text-cyan-300 bg-cyan-400/5'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            2. Set-Builder Form
          </button>
          <button
            onClick={() => setActiveView('descriptive')}
            className={`px-4 py-2 border-b-2 font-bold transition-all cursor-pointer ${
              activeView === 'descriptive'
                ? 'border-emerald-400 text-emerald-300 bg-emerald-400/5'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            3. Descriptive Form
          </button>
        </div>

        {/* Active View Box */}
        <div className="p-5 rounded-xl bg-[#060814] border border-white/10 text-center space-y-2">
          {activeView === 'roster' && (
            <div>
              <span className="text-[10.5px] uppercase font-mono text-white/40 block mb-1">
                Roster / Tabular Listing
              </span>
              <div className="text-xl sm:text-2xl font-mono text-amber-300 font-bold">
                {`A = { ${distinctElements.join(', ')} }`}
              </div>
              <p className="text-xs text-white/60 mt-2 max-w-lg mx-auto">
                Note: In roster form, duplicate entries collapse into a single element ({`{1, 1, 2} = {1, 2}`}) and the order of elements inside braces has zero mathematical consequence.
              </p>
            </div>
          )}

          {activeView === 'setbuilder' && (
            <div>
              <span className="text-[10.5px] uppercase font-mono text-white/40 block mb-1">
                Set-Builder Formulation
              </span>
              <div className="text-lg sm:text-xl font-mono text-cyan-300 font-bold">
                <InlineMath math={`A = ${selectedPreset.setBuilder}`} />
              </div>
              <p className="text-xs text-white/60 mt-2 max-w-lg mx-auto">
                Reads as: "The set of all elements <span className="text-cyan-300 font-mono">x</span> such that <span className="text-cyan-300 font-mono">x</span> satisfies the defining membership predicate."
              </p>
            </div>
          )}

          {activeView === 'descriptive' && (
            <div>
              <span className="text-[10.5px] uppercase font-mono text-white/40 block mb-1">
                Verbal Descriptive Form
              </span>
              <div className="text-base sm:text-lg text-emerald-300 font-heading font-medium">
                "{selectedPreset.description}"
              </div>
              <p className="text-xs text-white/60 mt-2 max-w-lg mx-auto">
                Descriptive form defines the criteria in precise natural language. It must be universally unambiguous to qualify as a mathematical set.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Metrics & Membership Tester */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {/* Cardinality Card */}
        <div className="p-4 rounded-xl bg-[#060814] border border-white/5 space-y-1.5">
          <span className="text-[10.5px] font-mono text-white/40 uppercase block">
            Set Cardinality
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-white">n(A) = |A| = {cardinality}</span>
            <span className="text-xs text-emerald-400 font-mono font-medium">(Finite Set)</span>
          </div>
          <p className="text-[11.5px] text-white/60 leading-relaxed">
            Raw items: {customElements.length} &rarr; Unique distinct elements: {cardinality}.
          </p>
        </div>

        {/* Membership Check Card */}
        <div className="p-4 rounded-xl bg-[#060814] border border-white/5 space-y-2">
          <span className="text-[10.5px] font-mono text-white/40 uppercase block">
            Element Membership Check (\\in vs \\notin)
          </span>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={testElem}
              onChange={(e) => setTestElem(e.target.value)}
              placeholder="Query element"
              className="px-2.5 py-1 text-xs bg-white/5 border border-white/15 rounded-lg text-white w-20 font-mono focus:outline-none focus:border-cyan-400"
            />
            <div className="text-xs font-mono">
              {isTestInSet ? (
                <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/30">
                  {testElem} &isin; A (Belongs to A)
                </span>
              ) : (
                <span className="text-rose-400 font-bold bg-rose-500/10 px-2 py-1 rounded border border-rose-500/30">
                  {testElem} &notin; A (Does not belong)
                </span>
              )}
            </div>
          </div>
          <p className="text-[11px] text-white/50">
            Rule: Write <span className="font-mono text-white">x &isin; A</span> for element membership, never <span className="font-mono text-rose-300">{`{x} \u2208 A`}</span> unless the element itself is a set!
          </p>
        </div>
      </div>
    </div>
  );
};
