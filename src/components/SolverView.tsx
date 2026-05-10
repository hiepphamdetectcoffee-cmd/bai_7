import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

type EquationType = "PTBN" | "PTB2";

interface SolverProps {
  onSolve: (type: EquationType, coeffs: number[]) => void;
  result: string | null;
  onClear: () => void;
}

export default function SolverView({ onSolve, result, onClear }: SolverProps) {
  const [type, setType] = useState<EquationType>("PTBN");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");

  const handleSolve = () => {
    const coeffs = [Number(a), Number(b)];
    if (type === "PTB2") coeffs.push(Number(c));
    onSolve(type, coeffs);
  };

  const handleClear = () => {
    setA("");
    setB("");
    setC("");
    onClear();
    alert("Dữ liệu đã được xóa!");
  };

  return (
    <div className="flex flex-col h-full bg-gray-100 font-sans">
      {/* Header */}
      <div className="bg-teal-700 p-4 shadow-md">
        <h1 className="text-white text-xl font-bold uppercase">
          {type === "PTBN" ? "GPTBN" : "GPTB2"}
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 flex flex-col items-center space-y-6">
        {/* Type Toggle */}
        <div className="flex space-x-2 mb-4">
          <button
            onClick={() => setType("PTBN")}
            className={`px-4 py-2 rounded ${type === "PTBN" ? "bg-teal-700 text-white" : "bg-gray-300"}`}
          >
            Bậc 1
          </button>
          <button
            onClick={() => setType("PTB2")}
            className={`px-4 py-2 rounded ${type === "PTB2" ? "bg-teal-700 text-white" : "bg-gray-300"}`}
          >
            Bậc 2
          </button>
        </div>

        <div className="w-full max-w-sm space-y-8">
          {/* Inputs */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <label className="text-red-600 font-bold text-xl w-8">a=</label>
              <input
                type="number"
                value={a}
                onChange={(e) => setA(e.target.value)}
                className="flex-1 border-b-2 border-gray-400 focus:border-red-400 outline-none text-blue-600 text-xl py-1 bg-transparent"
              />
            </div>
            <div className="flex items-center space-x-4">
              <label className="text-red-600 font-bold text-xl w-8">b=</label>
              <input
                type="number"
                value={b}
                onChange={(e) => setB(e.target.value)}
                className="flex-1 border-b-2 border-gray-400 focus:border-red-400 outline-none text-blue-600 text-xl py-1 bg-transparent"
              />
            </div>
            {type === "PTB2" && (
              <div className="flex items-center space-x-4">
                <label className="text-red-600 font-bold text-xl w-8">c=</label>
                <input
                  type="number"
                  value={c}
                  onChange={(e) => setC(e.target.value)}
                  className="flex-1 border-b-2 border-gray-400 focus:border-red-400 outline-none text-blue-600 text-xl py-1 bg-transparent"
                />
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-center space-x-8 pt-4">
            <button
              onClick={handleSolve}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-10 rounded shadow-sm transition-colors uppercase tracking-wide"
            >
              GIẢI
            </button>
            <button
              onClick={handleClear}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-10 rounded shadow-sm transition-colors uppercase tracking-wide"
            >
              XÓA
            </button>
          </div>
        </div>

        {/* Result Area */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={result}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-12 w-full max-w-sm"
            >
              <p className="text-emerald-500 font-bold text-3xl text-center leading-tight">
                {result}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
