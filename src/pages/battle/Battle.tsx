import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store/hooks";
import { getCurrentRoom, clearCurrentRoom, setCurrentRoom } from "../../store/slices/roomSlice";
import { useGetRoomQuery } from "../../store/services/roomApi";
import { getCurrentMatch, setCurrentMatch, clearCurrentMatch } from "../../store/slices/matchSlice";
import { useGetMatchDetailsQuery, useForfeitMatchMutation } from "../../store/services/matchApi";
import { BattleHeader } from "./components/BattleHeader";
import { ProblemPanel } from "./components/ProblemPanel";
import { EditorPanel } from "./components/EditorPanel";

function BattlePage() {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  // Get room details
  const room = useAppSelector(getCurrentRoom);
  const { data: roomData } = useGetRoomQuery(roomId || "", { skip: !roomId });

  useEffect(() => {
    if (roomData?.room) {
      dispatch(setCurrentRoom(roomData.room));
    }
  }, [roomData, dispatch]);

  // Get match details
  const matchId = room?.matchID;
  const { data: matchData, isLoading: isMatchLoading } = useGetMatchDetailsQuery(matchId || "", { skip: !matchId });

  useEffect(() => {
    if (matchData?.match) {
      dispatch(setCurrentMatch(matchData.match));
    }
  }, [matchData, dispatch]);

  const match = useAppSelector(getCurrentMatch);
  const activeQuestion = match?.questions?.[0];

  const roomName = room?.name || `ARENA_${roomId?.toUpperCase()}`;

  // Resizing State: left panel width in percentage (default 50)
  const containerRef = useRef<HTMLDivElement>(null);
  const [leftWidth, setLeftWidth] = useState<number>(50);

  // Tabs for Left Panel: "description" | "testcases"
  const [activeLeftTab, setActiveLeftTab] = useState<"description" | "testcases">("description");

  // Tabs for Bottom Console: "output" | "problems"
  const [activeConsoleTab, setActiveConsoleTab] = useState<"output" | "problems">("output");
  const [isConsoleOpen, setIsConsoleOpen] = useState<boolean>(true);

  // Text state for Monaco Editor
  const [code, setCode] = useState<string>("");

  // Initialize editor code from question boilerplate snapshot
  useEffect(() => {
    if (activeQuestion?.boilerPlate?.[0]?.code) {
      setCode(activeQuestion.boilerPlate[0].code);
    }
  }, [activeQuestion]);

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

  const [forfeitMatch] = useForfeitMatchMutation();

  const handleForfeit = async () => {
    const confirmForfeit = window.confirm("Are you sure you want to forfeit? This will count as a loss and return you to the dashboard.");
    if (confirmForfeit && matchId) {
      try {
        await forfeitMatch(matchId).unwrap();
        dispatch(clearCurrentRoom());
        dispatch(clearCurrentMatch());
        navigate("/");
      } catch (error) {
        console.error("Error during match forfeit:", error);
      }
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

  // Map test cases from examples (or testCases as fallback) from dynamic question snapshot
  const testCasesData = activeQuestion?.examples && activeQuestion.examples.length > 0
    ? activeQuestion.examples
    : (activeQuestion?.testCases || []);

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
      `[RUN] Executing Test Case 1: ${testCasesData[0]?.input || ""}...`,
      `[PASS] Test Case 1: Output matches expected ${testCasesData[0]?.output || ""}. (time: 4ms)`,
      `[RUN] Executing Test Case 2: ${testCasesData[1]?.input || ""}...`,
      `[PASS] Test Case 2: Output matches expected ${testCasesData[1]?.output || ""}. (time: 2ms)`,
      "----------------------------------------------------------",
      "[SUCCESS] execution_completed: All public test cases passed successfully!"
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

  if (isMatchLoading || !match) {
    return (
      <main className="h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center font-mono">
        <div className="text-center space-y-4">
          <div className="animate-spin h-8 w-8 text-cyan-400 mx-auto" />
          <p className="text-slate-400 text-xs">$ loading_battle_session --match={matchId || "fetch"}...</p>
        </div>
      </main>
    );
  }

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
            question={activeQuestion}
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
