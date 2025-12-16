import React, { useState, useEffect } from "react";

export default function AdvancedCounter() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState<number[]>([0]);
  const [step, setStep] = useState(1);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setHistory((prev) => [...prev, count]);
  }, [count]);

  useEffect(() => {
    setSaved(false);
    const timeout = setTimeout(() => {
      localStorage.setItem("counter", JSON.stringify(count));
      setSaved(true);
    }, 500);
    return () => clearTimeout(timeout);
  }, [count]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") setCount((c) => c + step);
      if (e.key === "ArrowDown") setCount((c) => c - step);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [step]);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => c - step);
  const reset = () => {
    setCount(0);
    setHistory([0]);
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Advanced Counter</h1>
      <p>Current Count: {count}</p>
      <div className="space-x-2">
        <button onClick={decrement} className="px-3 py-1 bg-red-300 rounded">Decrement</button>
        <button onClick={increment} className="px-3 py-1 bg-green-300 rounded">Increment</button>
        <button onClick={reset} className="px-3 py-1 bg-gray-300 rounded">Reset</button>
      </div>
      <div>
        <label>
          Step Value:{" "}
          <input
            type="number"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            className="border px-2"
          />
        </label>
      </div>
      <p>{saved ? "Changes saved." : "Saving..."}</p>
      <div>
        <h2 className="font-semibold">Count History:</h2>
        <p>{history.join(", ")}</p>
      </div>
      <p className="text-sm text-gray-600">
        Use ArrowUp to increment and ArrowDown to decrement.
      </p>
    </div>
  );
}
