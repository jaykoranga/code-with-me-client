import React from "react";
import { MatchQuestion } from "../../../store/services/matchApi";
import { QuestionSelector } from "./QuestionSelector";

interface BattleHeaderProps {
  roomName: string;
  formattedTime: string;
  onForfeit: () => void;
  questions?: MatchQuestion[];
  activeQuestionIndex?: number;
  onSelectQuestion?: (index: number) => void;
}

export const BattleHeader: React.FC<BattleHeaderProps> = ({
  roomName,
  formattedTime,
  onForfeit,
  questions = [],
  activeQuestionIndex = 0,
  onSelectQuestion = () => {},
}) => {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between px-6 py-3 bg-slate-900 border-b border-slate-800 text-xs shrink-0 gap-3 font-mono">
      <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-start">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span className="font-bold text-slate-200 uppercase tracking-wider">BATTLE_ARENA_v1.0</span>
        </div>
        <span className="text-slate-700 hidden md:inline">|</span>
        <span className="text-slate-400 font-mono text-[11px] truncate max-w-[200px] md:max-w-none">
          {roomName}
        </span>
      </div>

      {/* Centered Question Selection Tabs */}
      <div className="flex justify-center w-full md:w-auto">
        <QuestionSelector
          questions={questions}
          activeIndex={activeQuestionIndex}
          onSelect={onSelectQuestion}
        />
      </div>

      {/* Header Options: Timer & Forfeit */}
      <div className="flex items-center justify-between md:justify-end w-full md:w-auto space-x-4">
        <div className="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded flex items-center space-x-2 select-none">
          <span className="text-slate-500 uppercase tracking-wider text-[10px]">REMAINING_TIME:</span>
          <span className="font-bold text-cyan-400 text-sm tracking-wider">{formattedTime}</span>
        </div>
        <button
          onClick={onForfeit}
          className="py-1.5 px-3 rounded border border-rose-950/80 text-rose-400 hover:bg-rose-950/20 font-bold transition-all text-xs"
        >
          [FORFEIT_MATCH]
        </button>
      </div>
    </header>
  );
};
