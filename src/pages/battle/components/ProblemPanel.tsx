import React from "react";

interface TestCase {
  input: string;
  output: string;
  explanation?: string;
}

interface ProblemPanelProps {
  difficulty: string;
  activeTab: "description" | "testcases";
  setActiveTab: (tab: "description" | "testcases") => void;
  selectedTestCase: number;
  setSelectedTestCase: (index: number) => void;
  testCasesData: TestCase[];
}

export const ProblemPanel: React.FC<ProblemPanelProps> = ({
  difficulty,
  activeTab,
  setActiveTab,
  selectedTestCase,
  setSelectedTestCase,
  testCasesData,
}) => {
  // Styled colors for difficulty pill
  const getDiffColor = (diff: string) => {
    switch (diff.toLowerCase()) {
      case "easy":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/10";
      case "hard":
        return "border-rose-500/30 text-rose-400 bg-rose-950/10";
      default:
        return "border-amber-500/30 text-amber-400 bg-amber-950/10";
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 overflow-hidden font-mono text-sm">
      {/* Section Tabs */}
      <div className="flex bg-slate-950 border-b border-slate-800 text-xs select-none shrink-0 h-10">
        <button
          onClick={() => setActiveTab("description")}
          className={`px-5 py-2 border-r border-slate-800 font-bold transition-all h-full ${
            activeTab === "description"
              ? "bg-slate-900 text-cyan-400 border-b-2 border-b-cyan-400"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          $ Question.md
        </button>
        <button
          onClick={() => setActiveTab("testcases")}
          className={`px-5 py-2 border-r border-slate-800 font-bold transition-all h-full ${
            activeTab === "testcases"
              ? "bg-slate-900 text-cyan-400 border-b-2 border-b-cyan-400"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          $ TEST CASES
        </button>
      </div>

      {/* Content scroll area */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6 no-scrollbar">
        {activeTab === "description" ? (
          <>
            {/* Title Card */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <h2 className="text-base font-bold text-slate-200">1. Two Sum</h2>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase ${getDiffColor(difficulty)}`}>
                  {difficulty}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-0.5 border border-slate-800 text-slate-500 rounded text-[10px]">Array</span>
                <span className="px-2 py-0.5 border border-slate-800 text-slate-500 rounded text-[10px]">Hash Table</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-xs pt-2">
                Given an array of integers <code className="text-cyan-400 px-1 bg-slate-950 border border-slate-800 rounded">nums</code> and an integer <code className="text-cyan-400 px-1 bg-slate-950 border border-slate-800 rounded">target</code>, return indices of the two numbers such that they add up to <code className="text-cyan-400 px-1 bg-slate-950 border border-slate-800 rounded">target</code>.
              </p>
              <p className="text-slate-400 leading-relaxed text-xs">
                You may assume that each input would have exactly one solution, and you may not use the same element twice.
              </p>
              <p className="text-slate-400 leading-relaxed text-xs">
                You can return the answer in any order.
              </p>
            </div>

            {/* Examples */}
            <div className="space-y-4">
              <h3 className="text-slate-300 font-bold text-xs uppercase tracking-wider">Examples</h3>

              {/* Example 1 */}
              <div className="p-4 bg-slate-950 border border-slate-800/80 rounded space-y-1.5 text-xs">
                <div className="text-slate-500 font-bold">Example 1:</div>
                <div>
                  <span className="text-slate-500">Input:</span> nums = [2,7,11,15], target = 9
                </div>
                <div>
                  <span className="text-slate-500">Output:</span> [0,1]
                </div>
                <div className="text-slate-600">
                  <span className="text-slate-500">Explanation:</span> Because nums[0] + nums[1] == 9, we return [0, 1].
                </div>
              </div>

              {/* Example 2 */}
              <div className="p-4 bg-slate-950 border border-slate-800/80 rounded space-y-1.5 text-xs">
                <div className="text-slate-500 font-bold">Example 2:</div>
                <div>
                  <span className="text-slate-500">Input:</span> nums = [3,2,4], target = 6
                </div>
                <div>
                  <span className="text-slate-500">Output:</span> [1,2]
                </div>
              </div>
            </div>

            {/* Constraints */}
            <div className="space-y-2 pb-4">
              <h3 className="text-slate-300 font-bold text-xs uppercase tracking-wider">Constraints</h3>
              <ul className="list-disc pl-5 text-slate-500 text-xs space-y-1">
                <li>2 &lt;= nums.length &lt;= 10^4</li>
                <li>-10^9 &lt;= nums[i] &lt;= 10^9</li>
                <li>-10^9 &lt;= target &lt;= 10^9</li>
                <li>Only one valid answer exists.</li>
              </ul>
            </div>
          </>
        ) : (
          /* Test Suite Section */
          <div className="space-y-4">
            <h3 className="text-slate-300 font-bold text-xs uppercase tracking-wider">Test Suite Arguments</h3>
            
            {/* Horizontal tabs to choose case */}
            <div className="flex border-b border-slate-800 text-xs">
              {testCasesData.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedTestCase(index)}
                  className={`px-4 py-2 border-r border-slate-800 transition-all font-bold ${
                    selectedTestCase === index
                      ? "bg-slate-950 text-cyan-400"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  Case {index + 1}
                </button>
              ))}
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded space-y-4 text-xs font-mono">
              <div>
                <div className="text-slate-500 uppercase tracking-wider text-[9px] mb-1">Inputs</div>
                <div className="bg-slate-900 border border-slate-800/80 p-3 rounded text-slate-300 select-all">
                  {testCasesData[selectedTestCase].input}
                </div>
              </div>

              <div>
                <div className="text-slate-500 uppercase tracking-wider text-[9px] mb-1">Expected Output</div>
                <div className="bg-slate-900 border border-slate-800/80 p-3 rounded text-cyan-400 select-all">
                  {testCasesData[selectedTestCase].output}
                </div>
              </div>

              {testCasesData[selectedTestCase].explanation && (
                <div>
                  <div className="text-slate-500 uppercase tracking-wider text-[9px] mb-1">Explanation</div>
                  <p className="text-slate-400 italic text-[11px]">
                    {testCasesData[selectedTestCase].explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
