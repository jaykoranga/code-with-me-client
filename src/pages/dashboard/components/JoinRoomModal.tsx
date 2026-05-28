import React, { useState, useEffect, useRef } from "react";

interface JoinRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (inviteCode: string) => Promise<void>;
  isLoading: boolean;
  errorMsg: string | null;
}

export const JoinRoomModal: React.FC<JoinRoomModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
  errorMsg,
}) => {
  const [inviteCode, setInviteCode] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setInviteCode("");
      // Autofocus when modal opens
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase();
    // Allow only alphanumeric characters and limit to 6 chars
    if (/^[A-Z0-9]*$/.test(val) && val.length <= 6) {
      setInviteCode(val);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteCode.length === 6) {
      onSubmit(inviteCode);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      {/* Modal Container */}
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-lg shadow-2xl overflow-hidden font-mono text-sm">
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
            session@codewithme: ~/join-lobby
          </div>
          <div className="w-4" /> {/* Spacer */}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="p-3 bg-slate-950 border border-slate-800/80 rounded text-xs text-slate-300">
              <span className="text-emerald-500">guest@codewithme:~$</span>{" "}
              join_lobby --code={inviteCode || "______"}
              <span className="animate-pulse ml-1 text-cyan-400">_</span>
            </div>

            <div className="space-y-2">
              <label htmlFor="invite-code-input" className="text-slate-400 text-xs block uppercase tracking-wider">
                ENTER INVITE CODE
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-cyan-500 text-sm">{">"}</span>
                <input
                  id="invite-code-input"
                  ref={inputRef}
                  type="text"
                  placeholder="CODE"
                  value={inviteCode}
                  onChange={handleInputChange}
                  className="w-full pl-8 pr-4 py-2 bg-slate-950 border border-slate-800 rounded text-cyan-400 placeholder-slate-700 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono tracking-widest text-base"
                  maxLength={6}
                  disabled={isLoading}
                  autoComplete="off"
                />
              </div>
              <div className="text-[10px] text-slate-500 text-right">
                {inviteCode.length}/6 characters (A-Z, 0-9)
              </div>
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
              disabled={isLoading || inviteCode.length !== 6}
              className="py-2 px-4 rounded bg-cyan-500 text-slate-950 hover:bg-cyan-400 font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_12px_rgba(6,182,212,0.3)] flex items-center space-x-2"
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
                  <span>CONNECTING...</span>
                </>
              ) : (
                <span>JOIN LOBBY</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
