import { useState } from "react";
import "./App.css";
import { useAppContext } from "./context/AppContext";

interface Line {
  id: string;
  text: string[];
}

function App() {
  const { developer } = useAppContext();
  console.log(developer);
  const [lines, setLines] = useState<Line[]>(() => [
    { id: crypto.randomUUID(), text: ["this is first line"] },
    { id: crypto.randomUUID(), text: ["second line"] },
    { id: crypto.randomUUID(), text: ["third"] },
    { id: crypto.randomUUID(), text: ["and this is fourth line."] },
  ]);
  return (
    <div className="bg-[#111] min-h-screen text-white">
      <div className="text-emerald-400 font-semibold">
        {lines.map((line) => {
          return (
            <div key={line.id}>
              {line.text.map((char, idx) => {
                return <div key={`${line.id}-${idx}`}>{char}</div>;
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
