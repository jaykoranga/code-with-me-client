import React from "react";
import { MatchQuestion } from "../../../store/services/matchApi";

interface QuestionSelectorProps {
  questions: MatchQuestion[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export const QuestionSelector: React.FC<QuestionSelectorProps> = ({
  questions,
  activeIndex,
  onSelect,
}) => {
  if (!questions || questions.length === 0) return null;

  const handlePrev = () => {
    if (activeIndex > 0) {
      onSelect(activeIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeIndex < questions.length - 1) {
      onSelect(activeIndex + 1);
    }
  };

  return (
    <div className="flex items-center space-x-3 bg-slate-950/60 border border-slate-800 px-3 py-1.5 rounded font-mono text-xs select-none shadow-inner">
      <button
        onClick={handlePrev}
        disabled={activeIndex === 0}
        className={`w-6 h-6 rounded flex items-center justify-center font-bold transition-all border ${
          activeIndex === 0
            ? "border-slate-900 bg-slate-950/40 text-slate-700 cursor-not-allowed"
            : "bg-slate-900/40 border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-cyan-400 hover:border-cyan-500/30"
        }`}
        title="Previous Question"
      >
        &lt;
      </button>

      <div className="flex items-center justify-center min-w-[2rem] font-bold text-cyan-400 text-sm">
        {activeIndex + 1}
      </div>

      <button
        onClick={handleNext}
        disabled={activeIndex === questions.length - 1}
        className={`w-6 h-6 rounded flex items-center justify-center font-bold transition-all border ${
          activeIndex === questions.length - 1
            ? "border-slate-900 bg-slate-950/40 text-slate-700 cursor-not-allowed"
            : "bg-slate-900/40 border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-cyan-400 hover:border-cyan-500/30"
        }`}
        title="Next Question"
      >
        &gt;
      </button>
    </div>
  );
};
