import { useState } from "react";
import SolverView from "./components/SolverView";
import LogicView from "./components/LogicView";

type EquationType = "PTBN" | "PTB2";
type ViewState = "HOME" | "SOLVER";

export default function App() {
  const [view, setView] = useState<ViewState>("HOME");
  const [currentType, setCurrentType] = useState<EquationType>("PTBN");
  const [currentCoeffs, setCurrentCoeffs] = useState<number[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const startSolving = (type: EquationType, coeffs: number[]) => {
    setCurrentType(type);
    setCurrentCoeffs(coeffs);
    setView("SOLVER");
  };

  const handleClear = () => {
    setResult(null);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md h-full md:h-[667px] md:rounded-3xl md:shadow-2xl overflow-hidden bg-white border border-gray-200 relative">
        {view === "HOME" ? (
          <SolverView 
            onSolve={startSolving} 
            result={result} 
            onClear={handleClear} 
          />
        ) : (
          <LogicView 
            type={currentType} 
            coeffs={currentCoeffs} 
            setResult={setResult} 
            onBack={() => setView("HOME")} 
          />
        )}
      </div>
    </div>
  );
}

