"use client"
import { useState } from "react";
import { Button } from "./ui/button";


const DEMO_OPTIONS = [
  { id: "a", label: "Remote" },
  { id: "b", label: "Hybrid" },
  { id: "c", label: "Office" },
];

const DEMO_VOTES = { a: 58, b: 27, c: 15 };
export default function LandingForm  ()  {
    const [selected, setSelected] = useState<string | null>(null);
      const [voted, setVoted] = useState(false);
      const [votes, setVotes] = useState(DEMO_VOTES);
    
      const handleVote = () => {
        if (!selected) return;
        setVotes((prev) => ({
          ...prev,
          [selected]: prev[selected as keyof typeof prev] + 1,
        }));
        setVoted(true);
      };
    
      const total = Object.values(votes).reduce((s, v) => s + v, 0);
    
  return (
    <>
      <div className="flex-1 w-full max-w-sm">
        <div className="rounded-2xl border border-border bg-card p-6 space-y-4 shadow-sm">
          <div>
            <p className="text-xs text-muted-foreground mb-1">
              Live demo · try voting
            </p>
            <h2 className="text-base font-semibold">Where do you work best?</h2>
          </div>

          {!voted ? (
            <>
              <div className="space-y-2">
                {DEMO_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center gap-3 border rounded-lg px-4 py-2.5 cursor-pointer transition-colors text-sm ${
                      selected === opt.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:bg-muted/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="demo"
                      value={opt.id}
                      checked={selected === opt.id}
                      onChange={() => setSelected(opt.id)}
                      className="accent-primary"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
              <Button
                className="w-full"
                disabled={!selected}
                onClick={handleVote}
              >
                Submit vote
              </Button>
            </>
          ) : (
            <div className="space-y-3">
              {DEMO_OPTIONS.map((opt) => {
                const pct = Math.round(
                  (votes[opt.id as keyof typeof votes] / total) * 100,
                );
                return (
                  <div key={opt.id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span
                        className={opt.id === selected ? "font-medium" : ""}
                      >
                        {opt.label}
                      </span>
                      <span className="text-muted-foreground">{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              <p className="text-xs text-muted-foreground pt-1">
                {total} votes
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}


