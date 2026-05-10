import { useEffect } from "react";
import { motion } from "motion/react";

interface LogicViewProps {
  type: "PTBN" | "PTB2";
  coeffs: number[];
  setResult: (result: string) => void;
  onBack: () => void;
}

export default function LogicView({ type, coeffs, setResult, onBack }: LogicViewProps) {
  useEffect(() => {
    // Simulate processing time for "Screen 2" feel
    const timer = setTimeout(() => {
      let res = "";
      if (type === "PTBN") {
        const [a, b] = coeffs;
        if (a === 0) {
          res = b === 0 ? "Phương trình vô số nghiệm" : "Phương trình vô nghiệm";
        } else {
          res = `Phương trình có nghiệm duy nhất x=${-b / a}`;
        }
      } else {
        const [a, b, c] = coeffs;
        if (a === 0) {
          if (b === 0) {
            res = c === 0 ? "Phương trình vô số nghiệm" : "Phương trình vô nghiệm";
          } else {
            res = `Phương trình có nghiệm duy nhất x=${-c / b}`;
          }
        } else {
          const delta = b * b - 4 * a * c;
          if (delta < 0) {
            res = "Phương trình vô nghiệm";
          } else if (delta === 0) {
            res = `Phương trình có nghiệm kép x=${-b / (2 * a)}`;
          } else {
            const x1 = (-b + Math.sqrt(delta)) / (2 * a);
            const x2 = (-b - Math.sqrt(delta)) / (2 * a);
            res = `Phương trình có 2 nghiệm phân biệt: x1=${x1.toFixed(2)}, x2=${x2.toFixed(2)}`;
          }
        }
      }
      setResult(res);
      onBack();
    }, 1000);

    return () => clearTimeout(timer);
  }, [type, coeffs, setResult, onBack]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-teal-900 text-white p-6 space-y-8">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-4 border-white border-t-transparent rounded-full"
      />
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2 uppercase tracking-widest">Đang tính toán</h2>
        <p className="opacity-70 italic">Màn hình thứ 2 đang xử lý kết quả...</p>
      </div>
      <div className="bg-white/10 p-4 rounded-lg w-full max-w-xs font-mono text-sm">
        <p className="mb-1 opacity-50">Dữ liệu nhận được:</p>
        <p>Loại: {type}</p>
        <p>Hệ số: [{coeffs.join(", ")}]</p>
      </div>
    </div>
  );
}
