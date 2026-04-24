import { useState } from 'react';
import { QUESTIONS, OPTIONS, SECS } from '../utils/data';

export default function Quiz({ onComplete }) {
  const [shuffledQs] = useState(() => QUESTIONS.map(q => ({ ...q, opts: [...OPTIONS] })));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [fade, setFade] = useState('active');

  const total = shuffledQs.length;
  const progressPct = total > 0 ? Math.round(((currentIdx + 1) / total) * 100) : 0;

  const handleOptionSelect = (qId, optionIdx, score) => {
    // Copy the option directly to create ripple effect, etc.
    const newAnswers = { ...answers, [qId]: score };
    setAnswers(newAnswers);

    if (currentIdx < total - 1) {
      setTimeout(() => {
        setFade('exit-left');
        setTimeout(() => {
          setCurrentIdx(currentIdx + 1);
          setFade('enter-right');
          setTimeout(() => setFade('active'), 50);
        }, 150);
      }, 480);
    } else {
      setTimeout(() => {
        // Compute secScores and total on completion
        calculateAndComplete(newAnswers);
      }, 500);
    }
  };

  const calculateAndComplete = (finalAnswers) => {
    const raw = {};
    SECS.forEach(s => { raw[s.id] = 0; });
    
    QUESTIONS.forEach(q => {
      const ans = finalAnswers[q.id];
      if (ans === undefined) return;
      const sec = SECS.find(s => s.id === q.sec);
      const score = sec.reverse ? (6 - ans) : ans;
      raw[q.sec] += score;
    });

    onComplete(raw);
  };

  if (shuffledQs.length === 0) return null;

  const q = shuffledQs[currentIdx];
  const sec = SECS.find(s => s.id === q.sec);
  const labels = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="bg-bg min-h-screen flex flex-col overflow-hidden relative z-10 w-full">
      <div className="flex-shrink-0 px-6 py-3.5 border-b border-white/10 bg-bg/95 backdrop-blur-[16px] z-10">
        <div className="max-w-[700px] mx-auto flex items-center gap-4">
          <div className="font-display text-[15px] font-bold flex-shrink-0">
            Mind<span className="text-gold">Pulse</span>
          </div>
          <div className="flex-1 h-1.5 bg-bg3 rounded-[3px] overflow-hidden">
            <div 
              className="h-full rounded-[3px] transition-all duration-500 ease-in-out" 
              style={{ background: 'linear-gradient(90deg, #d4a843, #f0c75a)', width: `${progressPct}%` }}
            ></div>
          </div>
          <div className="text-[12px] font-bold text-gold min-w-[32px] text-right flex-shrink-0">
            {progressPct}%
          </div>
        </div>
      </div>
      
      <div className="flex-1 relative overflow-hidden flex items-center justify-center p-6">
        <div 
          className={`w-full max-w-[640px] transition-all duration-300 ${
            fade === 'active' ? 'opacity-100 translate-x-0' : 
            fade === 'exit-left' ? 'opacity-0 -translate-x-[50px]' : 
            'opacity-0 translate-x-[50px] pointer-events-none'
          }`}
        >
          <div 
            className="bg-bg2 border border-white/10 rounded-[28px] p-9 pb-7 relative overflow-hidden"
            style={{ borderTop: `3px solid ${sec.color}` }}
          >
            <div className="text-[58px] text-center mb-4 leading-none animate-float">⌚</div>
            <div className="font-display text-[18px] font-semibold leading-[1.55] text-text mb-6">
              {q.text}
            </div>
            
            <div className="flex flex-col gap-2.5">
              {q.opts.map((opt, oi) => {
                const isSelected = answers[q.id] === opt.s;
                return (
                  <button 
                    key={oi}
                    onClick={() => handleOptionSelect(q.id, oi, opt.s)}
                    className={`w-full text-left px-[18px] py-[13px] border rounded-[14px] font-sans text-[13.5px] font-medium cursor-pointer transition-all duration-150 leading-[1.5] flex items-center gap-3 relative overflow-hidden group
                      ${isSelected 
                        ? 'border-gold bg-gold-dim text-text' 
                        : 'border-white/10 bg-bg3 text-text2 hover:border-white/20 hover:bg-bg4 hover:text-text'
                      }
                    `}
                  >
                    <span 
                      className={`w-6 h-6 rounded-full border-[1.5px] shrink-0 flex items-center justify-center text-[10px] font-bold transition-all duration-150
                        ${isSelected 
                          ? 'bg-gold border-gold text-[#07080d]' 
                          : 'border-white/10 text-text3 group-hover:border-gold group-hover:text-gold'
                        }
                      `}
                    >
                      {labels[oi]}
                    </span>
                    <span>{opt.t}</span>
                    {isSelected && (
                      <span className="absolute w-5 h-5 rounded-full bg-gold/40 pointer-events-none animate-ripple left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 will-change-transform transform-origin-center"></span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
