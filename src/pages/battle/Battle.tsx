import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store/hooks";
import { getCurrentRoom, clearCurrentRoom } from "../../store/slices/roomSlice";
import { BattleHeader } from "./components/BattleHeader";
import { ProblemPanel } from "./components/ProblemPanel";
import { EditorPanel } from "./components/EditorPanel";

function BattlePage() {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const room = useAppSelector(getCurrentRoom);

  const roomName = room?.name || `ARENA_${roomId?.toUpperCase()}`;
  const difficulty = room?.difficulty || "easy";

  // Resizing State: left panel width in percentage (default 50)
  const containerRef = useRef<HTMLDivElement>(null);
  const [leftWidth, setLeftWidth] = useState<number>(50);

  // Tabs for Left Panel: "description" | "testcases"
  const [activeLeftTab, setActiveLeftTab] = useState<"description" | "testcases">("description");

  // Tabs for Bottom Console: "output" | "problems"
  const [activeConsoleTab, setActiveConsoleTab] = useState<"output" | "problems">("output");
  const [isConsoleOpen, setIsConsoleOpen] = useState<boolean>(true);

  // Text state for Monaco Editor
  const [code, setCode] = useState<string>(
    `function twoSum(nums, target) {\n  // Write your solution here\n  \n}`
  );

  // Time remaining state (simulated 30 minute countdown)
  const [secondsLeft, setSecondsLeft] = useState<number>(1800);

  // Simulated running states
  const [runStatus, setRunStatus] = useState<"idle" | "running" | "success" | "error">("idle");
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);

  // Selected test case to view in test suite tab (0, 1, 2)
  const [selectedTestCase, setSelectedTestCase] = useState<number>(0);

  // Timer useEffect
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${String(mins).padStart(2, "0")}:${String(remainingSecs).padStart(2, "0")}`;
  };

  const handleForfeit = () => {
    const confirmForfeit = window.confirm("Are you sure you want to forfeit? This will count as a loss and return you to the dashboard.");
    if (confirmForfeit) {
      dispatch(clearCurrentRoom());
      navigate("/");
    }
  };

  // Drag Resizer Handler
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const relativeX = moveEvent.clientX - rect.left;
      const percentage = (relativeX / rect.width) * 100;
      
      // Clamp the width between 20% and 80%
      setLeftWidth(Math.min(Math.max(percentage, 20), 80));
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  // Mock test cases data
  const testCasesData = [
    {
      input: "nums = [2,7,11,15], target = 9",
      output: "[0,1]",
      explanation: "Because nums[0] + nums[1] === 9, we return [0, 1]."
    },
    {
      input: "nums = [3,2,4], target = 6",
      output: "[1,2]",
      explanation: "Because nums[1] + nums[2] === 6, we return [1, 2]."
    },
    {
      input: "nums = [3,3], target = 6",
      output: "[0,1]",
      explanation: "Because nums[0] + nums[1] === 6, we return [0, 1]."
    }
  ];

  // Simulated execution of test cases
  const handleRunTests = () => {
    if (runStatus === "running") return;

    setIsConsoleOpen(true);
    setActiveConsoleTab("output");
    setRunStatus("running");
    setConsoleLogs([]);

    const logs = [
      "$ node runner.js --test-suite --file=solution.js",
      "[INFO] Initializing sandboxed Javascript execution context...",
      "[INFO] Loading user solution.js function structures...",
      "[RUN] Executing Test Case 1: nums = [2,7,11,15], target = 9...",
      "[PASS] Test Case 1: Output matches expected [0, 1]. (time: 4ms)",
      "[RUN] Executing Test Case 2: nums = [3,2,4], target = 6...",
      "[PASS] Test Case 2: Output matches expected [1, 2]. (time: 2ms)",
      "[RUN] Executing Test Case 3: nums = [3,3], target = 6...",
      "[PASS] Test Case 3: Output matches expected [0, 1]. (time: 1ms)",
      "----------------------------------------------------------",
      "[SUCCESS] execution_completed: All 3 public test cases passed successfully!"
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setConsoleLogs((prev) => [...prev, logs[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setRunStatus("success");
      }
    }, 300);
  };

  // Simulated code submission
  const handleSubmitSolution = () => {
    if (runStatus === "running") return;

    setIsConsoleOpen(true);
    setActiveConsoleTab("output");
    setRunStatus("running");
    setConsoleLogs([]);

    const logs = [
      "$ node runner.js --submit --file=solution.js --env=prod",
      "[INFO] Uploading solution.js script block...",
      "[INFO] Running complete test suite including hidden test cases...",
      "[RUN] Executing Test Case 1 [Public]...",
      "[PASS] Test Case 1 passed. (3ms)",
      "[RUN] Executing Test Case 2 [Public]...",
      "[PASS] Test Case 2 passed. (2ms)",
      "[RUN] Executing Test Case 3 [Hidden]...",
      "[PASS] Test Case 3 passed. (1ms)",
      "[RUN] Executing Test Case 4 [Hidden]...",
      "[PASS] Test Case 4 passed. (2ms)",
      "----------------------------------------------------------",
      "[SUBMIT] uploading_solution: solution.js successfully uploaded.",
      "[MATCH] checking_scores: Match completed! Creator victory declared.",
      "[COMPLETED] Redirecting to Lobby..."
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setConsoleLogs((prev) => [...prev, logs[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setRunStatus("success");
        setTimeout(() => {
          alert("VICTORY! All public and hidden test cases passed. Returning to Lobby.");
          navigate(`/room/${roomId}`);
        }, 1000);
      }
    }, 350);
  };

  return (
    <main className="h-screen bg-slate-950 text-slate-100 flex flex-col font-mono text-sm overflow-hidden">
      {/* Header Info */}
      <BattleHeader
        roomName={roomName}
        formattedTime={formatTime(secondsLeft)}
        onForfeit={handleForfeit}
      />

      {/* Main Resizable Panels */}
      <div ref={containerRef} className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0 relative select-none">
        {/* Left Side: Challenge Workspace */}
        <div style={{ width: `${leftWidth}%` }} className="h-full flex flex-col overflow-hidden shrink-0 select-text">
          <ProblemPanel
            difficulty={difficulty}
            activeTab={activeLeftTab}
            setActiveTab={setActiveLeftTab}
            selectedTestCase={selectedTestCase}
            setSelectedTestCase={setSelectedTestCase}
            testCasesData={testCasesData}
          />
        </div>

        {/* Resizable drag bar divider */}
        <div
          onMouseDown={handleMouseDown}
          className="w-0.5 hover:w-2 bg-slate-800 hover:bg-cyan-500 cursor-col-resize transition-all shrink-0 hover:shadow-[0_0_8px_rgba(6,182,212,0.6)] duration-150 self-stretch"
        />

        {/* Right Side: Monaco Workspace & Terminal */}
        <div style={{ width: `${100 - leftWidth}%` }} className="h-full flex flex-col overflow-hidden shrink-0 select-text">
          <EditorPanel
            code={code}
            setCode={setCode}
            language="javascript"
            isConsoleOpen={isConsoleOpen}
            setIsConsoleOpen={setIsConsoleOpen}
            activeConsoleTab={activeConsoleTab}
            setActiveConsoleTab={setActiveConsoleTab}
            consoleLogs={consoleLogs}
            runStatus={runStatus}
            onRunTests={handleRunTests}
            onSubmitSolution={handleSubmitSolution}
          />
        </div>
      </div>
    </main>
  );
}

export default BattlePage;
