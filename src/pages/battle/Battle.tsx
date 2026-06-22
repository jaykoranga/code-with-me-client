import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store/hooks";
import { getCurrentRoom, clearCurrentRoom, setCurrentRoom } from "../../store/slices/roomSlice";
import { useGetRoomQuery } from "../../store/services/roomApi";
import { getCurrentMatch, setCurrentMatch, clearCurrentMatch } from "../../store/slices/matchSlice";
import { useGetMatchDetailsQuery, useForfeitMatchMutation } from "../../store/services/matchApi";
import { useRunCodeMutation, useSubmitCodeMutation } from "../../store/services/submissionApi";
import { getUserId } from "../../store/slices/authSlice";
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

  // Track the active question inside the match
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const match = useAppSelector(getCurrentMatch);
  const activeQuestion = match?.questions?.[activeQuestionIndex];
  const userId = useAppSelector(getUserId);

  const roomName = room?.name || `ARENA_${roomId?.toUpperCase()}`;

  // Resizing State: left panel width in percentage (default 50)
  const containerRef = useRef<HTMLDivElement>(null);
  const [leftWidth, setLeftWidth] = useState<number>(50);

  // Tabs for Left Panel: "description" | "testcases"
  const [activeLeftTab, setActiveLeftTab] = useState<"description" | "testcases">("description");

  // Tabs for Bottom Console: "output" | "problems"
  const [activeConsoleTab, setActiveConsoleTab] = useState<"output" | "problems">("output");
  const [isConsoleOpen, setIsConsoleOpen] = useState<boolean>(true);

  // Text state for Monaco Editor and language support
  const [code, setCode] = useState<string>("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("javascript");

  // Initialize editor code and map from question boilerplate snapshot, checking localStorage first
  useEffect(() => {
    if (activeQuestion) {
      const qId = activeQuestion.id || (activeQuestion as any)._id;

      // Load default boilerplates into map
      const initialMap: Record<string, string> = {};
      activeQuestion.boilerPlate.forEach((bp: any) => {
        initialMap[bp.language] = bp.code || "";
      });

      // Choose default language: javascript if present, otherwise first available
      const hasJs = activeQuestion.boilerPlate.some((bp: any) => bp.language === "javascript");
      const defaultLang = hasJs ? "javascript" : (activeQuestion.boilerPlate[0]?.language || "javascript");
      setSelectedLanguage(defaultLang);

      // Check localStorage first for this specific question and language
      const storageKey = `codeWithMe_code_${userId || "guest"}_${matchId || "temp"}_${qId}_${defaultLang}`;
      const savedCode = localStorage.getItem(storageKey);
      
      if (savedCode !== null) {
        setCode(savedCode);
      } else {
        setCode(initialMap[defaultLang] || "");
      }
    }
  }, [activeQuestion, userId, matchId]);

  // Handle local code changes and write them to localStorage
  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    if (activeQuestion) {
      const qId = activeQuestion.id || (activeQuestion as any)._id;
      const storageKey = `codeWithMe_code_${userId || "guest"}_${matchId || "temp"}_${qId}_${selectedLanguage}`;
      localStorage.setItem(storageKey, newCode);
    }
  };

  const handleLanguageChange = (newLang: string) => {
    // Switch to new language
    setSelectedLanguage(newLang);

    // Retrieve from localStorage or fallback to defaults
    if (activeQuestion) {
      const qId = activeQuestion.id || (activeQuestion as any)._id;
      const storageKey = `codeWithMe_code_${userId || "guest"}_${matchId || "temp"}_${qId}_${newLang}`;
      const savedCode = localStorage.getItem(storageKey);
      
      if (savedCode !== null) {
        setCode(savedCode);
      } else {
        // Load default boilerplate code
        const bp = activeQuestion.boilerPlate.find((b: any) => b.language === newLang);
        setCode(bp?.code || "");
      }
    }
  };

  const handleQuestionSelect = (index: number) => {
    // Save current code for the old question in localStorage
    if (activeQuestion) {
      const qId = activeQuestion.id || (activeQuestion as any)._id;
      const storageKey = `codeWithMe_code_${userId || "guest"}_${matchId || "temp"}_${qId}_${selectedLanguage}`;
      localStorage.setItem(storageKey, code);
    }

    // Switch active index
    setActiveQuestionIndex(index);
  };

  // Time remaining state
  const [secondsLeft, setSecondsLeft] = useState<number>(1800);

  // Simulated running states
  const [runStatus, setRunStatus] = useState<"idle" | "running" | "success" | "error">("idle");
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);

  // Selected test case to view in test suite tab (0, 1, 2)
  const [selectedTestCase, setSelectedTestCase] = useState<number>(0);

  // Timer useEffect linked to real expiration time
  useEffect(() => {
    if (!match?.expiresAt) {
      const timer = setInterval(() => {
        setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }

    const updateTimer = () => {
      const expiresTime = new Date(match.expiresAt!).getTime();
      const diff = Math.max(0, Math.floor((expiresTime - Date.now()) / 1000));
      setSecondsLeft(diff);
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [match?.expiresAt]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${String(mins).padStart(2, "0")}:${String(remainingSecs).padStart(2, "0")}`;
  };

  const [forfeitMatch] = useForfeitMatchMutation();
  const [runCode] = useRunCodeMutation();
  const [submitCode] = useSubmitCodeMutation();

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

  // Actual execution of public test cases
  const handleRunTests = async () => {
    if (runStatus === "running" || !activeQuestion?.id) return;

    setIsConsoleOpen(true);
    setActiveConsoleTab("output");
    setRunStatus("running");
    setConsoleLogs([
      `$ execute_tests --lang=${selectedLanguage}`,
      "[INFO] Compiling and running code against public test cases...",
    ]);

    try {
      const response = await runCode({
        questionId: activeQuestion.id,
        language: selectedLanguage,
        code
      }).unwrap();

      const newLogs = [
        `$ execute_tests --lang=${selectedLanguage}`,
        "[INFO] Compiling and running code against public test cases...",
      ];

      response.results.forEach((res, index) => {
        newLogs.push(`\n[RUN] Test Case ${index + 1}:`);
        newLogs.push(`Input: ${res.input}`);
        newLogs.push(`Expected: ${res.expected}`);
        newLogs.push(`Actual: ${res.actual}`);
        if (res.stdout) {
          newLogs.push(`Stdout: ${res.stdout.trim()}`);
        }
        if (res.stderr) {
          newLogs.push(`Stderr: ${res.stderr.trim()}`);
        }
        newLogs.push(`Status: ${res.passed ? "PASS" : "FAIL"}`);
      });

      newLogs.push("----------------------------------------------------------");
      if (response.passed) {
        newLogs.push("[SUCCESS] execution_completed: All public test cases passed successfully!");
        setRunStatus("success");
      } else {
        newLogs.push("[FAIL] execution_completed: Some test cases failed.");
        setRunStatus("error");
      }

      setConsoleLogs(newLogs);
    } catch (err: any) {
      console.error("Run tests error:", err);
      const errMsg = err.data?.message || err.message || "Unknown error";
      setConsoleLogs([
        `$ execute_tests --lang=${selectedLanguage}`,
        `[ERROR] Execution failed: ${errMsg}`
      ]);
      setRunStatus("error");
    }
  };

  // Actual evaluation and saving of solution
  const handleSubmitSolution = async () => {
    if (runStatus === "running" || !activeQuestion?.id) return;

    setIsConsoleOpen(true);
    setActiveConsoleTab("output");
    setRunStatus("running");
    setConsoleLogs([
      `$ submit_solution --lang=${selectedLanguage}`,
      "[INFO] Uploading code and running complete test suite...",
    ]);

    try {
      const response = await submitCode({
        questionId: activeQuestion.id,
        language: selectedLanguage,
        code,
        matchId: matchId || undefined
      }).unwrap();

      const newLogs = [
        `$ submit_solution --lang=${selectedLanguage}`,
        "[INFO] Uploading code and running complete test suite...",
      ];

      response.results.forEach((res, index) => {
        const typeLabel = res.visibility === "public" ? "Public" : "Hidden";
        newLogs.push(`[RUN] Executing Test Case ${index + 1} [${typeLabel}] -> ${res.passed ? "PASS" : "FAIL"}`);
      });

      newLogs.push("----------------------------------------------------------");

      if (response.submission.status === "accepted") {
        newLogs.push(`[SUCCESS] Solution Accepted! Passed ${response.submission.passedCount}/${response.submission.totalCount} test cases.`);
       
        setRunStatus("success");
        setConsoleLogs(newLogs);

        
      } else {
        newLogs.push(`[FAIL] Solution Rejected: ${response.submission.status.toUpperCase()}`);
        if (response.submission.error) {
          newLogs.push(`Details: ${response.submission.error}`);
        } else {
          newLogs.push(`Passed ${response.submission.passedCount}/${response.submission.totalCount} test cases.`);
        }
        setRunStatus("error");
        setConsoleLogs(newLogs);
      }
    } catch (err: any) {
      console.error("Submit code error:", err);
      const errMsg = err.data?.message || err.message || "Unknown error";
      setConsoleLogs([
        `$ submit_solution --lang=${selectedLanguage}`,
        `[ERROR] Submission failed: ${errMsg}`
      ]);
      setRunStatus("error");
    }
  };

  if (isMatchLoading || !match) {
    return (
      <main className="h-[calc(100vh-61px)] bg-slate-950 text-slate-100 flex flex-col items-center justify-center font-mono">
        <div className="text-center space-y-4">
          <div className="animate-spin h-8 w-8 text-cyan-400 mx-auto" />
          <p className="text-slate-400 text-xs">$ loading_battle_session --match={matchId || "fetch"}...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="h-[calc(100vh-61px)] bg-slate-950 text-slate-100 flex flex-col font-mono text-sm overflow-hidden">
      {/* Header Info */}
      <BattleHeader
        roomName={roomName}
        formattedTime={formatTime(secondsLeft)}
        onForfeit={handleForfeit}
        questions={match?.questions}
        activeQuestionIndex={activeQuestionIndex}
        onSelectQuestion={handleQuestionSelect}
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
            setCode={handleCodeChange}
            language={selectedLanguage}
            availableLanguages={activeQuestion?.boilerPlate?.map((bp: any) => bp.language) || []}
            onLanguageChange={handleLanguageChange}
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
