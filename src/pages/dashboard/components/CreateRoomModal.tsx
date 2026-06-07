import React, { useState } from "react";

interface CreateRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (difficulty: string, maxParticipants: number, numberOfQuestions: number, matchDuration: number) => Promise<void>;
  isLoading: boolean;
  errorMsg: string | null;
}

export const CreateRoomModal: React.FC<CreateRoomModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
  errorMsg,
}) => {
  const [difficulty, setDifficulty] = useState<string>("easy");
  const [maxParticipants, setMaxParticipants] = useState<number>(2);
  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(3);
  const [matchDuration, setMatchDuration] = useState<number>(20);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(difficulty, maxParticipants, numberOfQuestions, matchDuration);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      {/* Modal Container */}
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-lg shadow-2xl overflow-hidden font-mono text-sm">
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-600 transition-colors"
              title="Close"
            />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
          </div>
          <div className="text-slate-400 text-xs">
            session@codewithme: ~/create-lobby
          </div>
          <div className="w-4" /> {/* Spacer */}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Live Terminal Command Preview */}
          <div className="p-3 bg-slate-950 border border-slate-800/80 rounded text-xs text-slate-300">
            <span className="text-emerald-500">guest@codewithme:~$</span>{" "}
            create_lobby --diff={difficulty} --max={maxParticipants} --questions={numberOfQuestions} --timer={matchDuration}m
            <span className="animate-pulse ml-1 text-cyan-400">_</span>
          </div>

          {/* Difficulty Selector */}
          <div className="space-y-2">
            <label className="text-slate-400 text-xs block uppercase tracking-wider">
              --difficulty
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "easy", color: "border-emerald-500 text-emerald-400 bg-emerald-950/10" },
                { name: "medium", color: "border-amber-500 text-amber-400 bg-amber-950/10" },
                { name: "hard", color: "border-rose-500 text-rose-400 bg-rose-950/10" },
              ].map((diff) => {
                const isSelected = difficulty === diff.name;
                return (
                  <button
                    key={diff.name}
                    type="button"
                    onClick={() => setDifficulty(diff.name)}
                    className={`py-2 px-3 rounded border text-center transition-all ${
                      isSelected
                        ? `${diff.color} shadow-[0_0_8px_rgba(0,0,0,0.5)]`
                        : "border-slate-800 text-slate-400 hover:border-slate-700 bg-transparent"
                    }`}
                  >
                    {diff.name.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Max Participants Selector */}
          <div className="space-y-2">
            <label className="text-slate-400 text-xs block uppercase tracking-wider">
              --max-players
            </label>
            <div className="grid grid-cols-4 gap-3">
              {[2, 3, 4, 5].map((num) => {
                const isSelected = maxParticipants === num;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setMaxParticipants(num)}
                    className={`py-2 rounded border text-center transition-all ${
                      isSelected
                        ? "border-cyan-500 text-cyan-400 bg-cyan-950/10 shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                        : "border-slate-800 text-slate-400 hover:border-slate-700 bg-transparent"
                    }`}
                  >
                    {num}P
                  </button>
                );
              })}
            </div>
          </div>

          {/* Questions Selector */}
          <div className="space-y-2">
            <label className="text-slate-400 text-xs block uppercase tracking-wider">
              --questions
            </label>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 5].map((num) => {
                const isSelected = numberOfQuestions === num;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setNumberOfQuestions(num)}
                    className={`py-2 rounded border text-center transition-all ${
                      isSelected
                        ? "border-cyan-500 text-cyan-400 bg-cyan-950/10 shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                        : "border-slate-800 text-slate-400 hover:border-slate-700 bg-transparent"
                    }`}
                  >
                    {num} Q
                  </button>
                );
              })}
            </div>
          </div>

          {/* Match Timer Selector */}
          <div className="space-y-2">
            <label className="text-slate-400 text-xs block uppercase tracking-wider">
              --timer
            </label>
            <div className="grid grid-cols-4 gap-3">
              {[10, 15, 20, 30].map((mins) => {
                const isSelected = matchDuration === mins;
                return (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setMatchDuration(mins)}
                    className={`py-2 rounded border text-center transition-all ${
                      isSelected
                        ? "border-cyan-500 text-cyan-400 bg-cyan-950/10 shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                        : "border-slate-800 text-slate-400 hover:border-slate-700 bg-transparent"
                    }`}
                  >
                    {mins} Min
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stderr Error Console */}
          {errorMsg && (
            <div className="p-3 bg-rose-950/20 border border-rose-950 rounded text-xs text-rose-400">
              [STDERR] ERROR: {errorMsg}
            </div>
          )}

          {/* Action Row */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800/60">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 rounded border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 bg-transparent transition-all"
            >
              [ABORT]
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="py-2 px-4 rounded bg-cyan-500 text-slate-950 hover:bg-cyan-400 font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_12px_rgba(6,182,212,0.3)] flex items-center space-x-2"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-slate-950"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>EXECUTING...</span>
                </>
              ) : (
                <span>EXECUTE COMMAND</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
