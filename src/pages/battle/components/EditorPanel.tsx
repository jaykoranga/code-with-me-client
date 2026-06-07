import React, { useRef, useEffect, useState } from "react";
import Editor from "@monaco-editor/react";

interface EditorPanelProps {
  code: string;
  setCode: (code: string) => void;
  language: string;
  availableLanguages?: string[];
  onLanguageChange?: (lang: string) => void;
  isConsoleOpen: boolean;
  setIsConsoleOpen: (open: boolean) => void;
  activeConsoleTab: "output" | "problems";
  setActiveConsoleTab: (tab: "output" | "problems") => void;
  consoleLogs: string[];
  runStatus: "idle" | "running" | "success" | "error";
  onRunTests: () => void;
  onSubmitSolution: () => void;
}

const getEditorLanguage = (lang: string) => {
  const normalized = lang.toLowerCase();
  if (normalized === "c++" || normalized === "cpp") return "cpp";
  return normalized;
};

export const EditorPanel: React.FC<EditorPanelProps> = ({
  code,
  setCode,
  language,
  availableLanguages = [],
  onLanguageChange,
  isConsoleOpen,
  setIsConsoleOpen,
  activeConsoleTab,
  setActiveConsoleTab,
  consoleLogs,
  runStatus,
  onRunTests,
  onSubmitSolution,
}) => {
  const consoleBottomRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [editorHeight, setEditorHeight] = useState<number>(60); // percentage (e.g. 60%)
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Scroll to bottom of terminal whenever logs update
  useEffect(() => {
    if (consoleBottomRef.current) {
      consoleBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [consoleLogs]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!panelRef.current) return;
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!panelRef.current) return;
      const panelRect = panelRef.current.getBoundingClientRect();
      const panelHeight = panelRect.height;
      const panelTop = panelRect.top;
      const relativeY = moveEvent.clientY - panelTop;
      const percentage = (relativeY / panelHeight) * 100;
      
      // Clamp between 20% and 80%
      setEditorHeight(Math.min(Math.max(percentage, 20), 80));
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="h-full flex flex-col bg-slate-950 overflow-hidden font-mono text-sm">
      {/* File Header Panel */}
      <div className="flex items-center justify-between bg-slate-900 border-b border-slate-800 text-xs px-4 select-none shrink-0 h-10">
        <div className="flex items-center bg-slate-950 px-4 py-2 border-r border-slate-800 text-cyan-400 font-bold border-t-2 border-t-cyan-400 h-full">
          solution.js
        </div>
        
        {/* Dynamic Language Selection */}
        <div className="flex items-center space-x-2">
          <span className="text-slate-500 text-[10px] uppercase font-bold">LANGUAGE:</span>
          <select
            value={language}
            onChange={(e) => onLanguageChange?.(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-slate-300 font-bold text-xs select-none cursor-pointer focus:outline-none focus:border-cyan-500/50 hover:border-slate-700 transition-colors"
          >
            {availableLanguages.map((lang) => (
              <option key={lang} value={lang}>
                {lang === "javascript" ? "JavaScript" : lang === "C++" ? "C++ (GCC 13)" : lang}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Editor & Console Workspace Area */}
      <div ref={panelRef} className="flex-1 flex flex-col min-h-0 overflow-hidden relative bg-slate-950">
        {/* Pointer events overlay while dragging to prevent Monaco from swallowing mousemove events */}
        {isDragging && <div className="absolute inset-0 z-50 cursor-row-resize" />}

        {/* Monaco Editor Container */}
        <div 
          style={isConsoleOpen ? { height: `calc(${editorHeight}% - 3px)` } : { flex: 1 }}
          className="min-h-0 relative bg-slate-950"
        >
          <Editor
            height="100%"
            language={getEditorLanguage(language)}
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              fontFamily: "Fira Code, SFMono-Regular, Consolas, 'Liberation Mono', Menlo, Courier, monospace",
              automaticLayout: true,
              lineNumbersMinChars: 3,
              scrollBeyondLastLine: false,
              padding: { top: 12, bottom: 12 },
              cursorBlinking: "blink",
              cursorStyle: "line",
              lineDecorationsWidth: 6,
              scrollbar: {
                verticalScrollbarSize: 10,
                horizontalScrollbarSize: 10
              }
            }}
          />
        </div>

        {/* Vertical Resize Handle (horizontal line separating Editor and Terminal) */}
        {isConsoleOpen && (
          <div
            onMouseDown={handleMouseDown}
            className={`h-1.5 bg-slate-800 hover:bg-cyan-500 cursor-row-resize transition-all shrink-0 hover:shadow-[0_0_8px_rgba(6,182,212,0.6)] duration-150 ${
              isDragging ? "bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]" : ""
            }`}
          />
        )}

        {/* Collapsible VS Code Styled Terminal / Console */}
        <div 
          style={isConsoleOpen ? { height: `calc(${100 - editorHeight}% - 3px)` } : { height: "44px" }}
          className="border-t border-slate-800 flex flex-col bg-slate-900 overflow-hidden shrink-0"
        >
          {/* Terminal Header Tab Bar */}
          <div className="flex items-center justify-between px-4 bg-slate-950 border-b border-slate-800 text-xs select-none shrink-0 h-10">
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => {
                  setIsConsoleOpen(true);
                  setActiveConsoleTab("output");
                }}
                className={`px-3 py-2 font-bold transition-all ${
                  isConsoleOpen && activeConsoleTab === "output"
                    ? "text-cyan-400 border-b-2 border-b-cyan-400"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                TERMINAL OUTPUT
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsConsoleOpen(true);
                  setActiveConsoleTab("problems");
                }}
                className={`px-3 py-2 font-bold transition-all ${
                  isConsoleOpen && activeConsoleTab === "problems"
                    ? "text-cyan-400 border-b-2 border-b-cyan-400"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                PROBLEMS
              </button>
            </div>

            {/* Console Toggle buttons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsConsoleOpen(!isConsoleOpen)}
                className="text-slate-500 hover:text-slate-300 font-bold transition-all text-xs px-2"
              >
                {isConsoleOpen ? "[COLLAPSE]" : "[EXPAND]"}
              </button>
            </div>
          </div>

          {/* Terminal Tab Contents */}
          {isConsoleOpen && (
            <div className="flex-1 p-4 bg-slate-950 font-mono text-xs overflow-y-auto scrollbar-thin text-slate-300 select-text">
            {activeConsoleTab === "output" ? (
              <div className="space-y-1">
                {consoleLogs.length === 0 ? (
                  <div className="text-slate-600 italic">
                    No console outputs yet. Click "$ execute tests" below to run your solution.
                  </div>
                ) : (
                  consoleLogs.map((log, idx) => {
                    let colorClass = "text-slate-300";
                    if (log.startsWith("$")) colorClass = "text-emerald-500 font-bold";
                    else if (log.startsWith("[INFO]")) colorClass = "text-slate-500";
                    else if (log.startsWith("[RUN]")) colorClass = "text-cyan-400";
                    else if (log.startsWith("[PASS]")) colorClass = "text-emerald-400";
                    else if (log.startsWith("[SUCCESS]")) colorClass = "text-emerald-500 font-bold shadow-sm";
                    else if (log.startsWith("[SUBMIT]")) colorClass = "text-cyan-400 font-bold";
                    else if (log.startsWith("[MATCH]")) colorClass = "text-yellow-400 font-bold";
                    
                    return (
                      <div key={idx} className={colorClass}>
                        {log}
                      </div>
                    );
                  })
                )}
                <div ref={consoleBottomRef} />
              </div>
            ) : (
              /* Problems List tab */
              <div className="text-slate-500 italic">
                All clean. No compilation warnings detected.
              </div>
            )}
          </div>
        )}
      </div>
    </div>

      {/* Action Footer Button Panel */}
      <div className="bg-slate-900 border-t border-slate-800 p-4 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-[11px] text-slate-500 flex items-center space-x-1.5 select-none font-bold">
          <span className={`w-2.5 h-2.5 rounded-full ${runStatus === "running" ? "bg-cyan-500 animate-ping" : "bg-emerald-500"}`} />
          <span>env: {language === "javascript" ? "nodejs_sandbox_v20" : language === "C++" ? "cpp_gcc13_sandbox" : `${language.toLowerCase()}_sandbox`}</span>
        </div>
        
        {/* Execute actions */}
        <div className="flex w-full sm:w-auto gap-3">
          <button
            type="button"
            onClick={onRunTests}
            disabled={runStatus === "running"}
            className="w-1/2 sm:w-auto py-2 px-4 rounded border border-cyan-500/30 text-cyan-400 hover:bg-cyan-950/20 font-bold transition-all text-xs disabled:opacity-40"
          >
            $ execute tests
          </button>
          <button
            type="button"
            onClick={onSubmitSolution}
            disabled={runStatus === "running"}
            className="w-1/2 sm:w-auto py-2 px-5 rounded bg-cyan-500 text-slate-950 hover:bg-cyan-400 font-bold transition-all text-xs shadow-[0_0_12px_rgba(6,182,212,0.3)] disabled:opacity-40"
          >
            $ submit solution
          </button>
        </div>
      </div>
    </div>
  );
};
