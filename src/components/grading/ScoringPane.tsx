import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Send, Star, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useGradingStore } from '../../store/useGradingStore';

export const ScoringPane: React.FC = () => {
    const [submitting, setSubmitting] = useState(false);
    const rubricItems = [
        { id: 'correctness', label: 'Algorithm Correctness', max: 10 },
        { id: 'complexity', label: 'Time/Space Complexity', max: 10 },
        { id: 'style', label: 'Code Style & Naming', max: 5 },
        { id: 'robustness', label: 'Edge Case Handling', max: 5 }
    ];

    const { rubricScores, updateScore } = useGradingStore();

    const handleGenerateReport = () => {
        setSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setSubmitting(false);

            // Confetti Burst from the center of the screen (or button)
            const count = 200;
            const defaults = {
                origin: { y: 0.7 } // Slightly lower
            };

            function fire(particleRatio: number, opts: any) {
                confetti({
                    ...defaults,
                    ...opts,
                    particleCount: Math.floor(count * particleRatio)
                });
            }

            fire(0.25, { spread: 26, startVelocity: 55 });
            fire(0.2, { spread: 60 });
            fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
            fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
            fire(0.1, { spread: 120, startVelocity: 45 });

        }, 1500); // 1.5s scanning effect
    };

    return (
        <div className="h-full flex flex-col p-6 border-l border-border bg-card/20">
            <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <Star className="text-amber-500 fill-amber-500" size={18} />
                Scoring
            </h2>

            <div className="space-y-8 flex-1">
                {rubricItems.map((item) => {
                    const currentScore = rubricScores[item.id] || 0;
                    return (
                        <div key={item.id} className="space-y-3">
                            <div className="flex justify-between items-end">
                                <label className="text-sm font-medium text-muted-foreground">{item.label}</label>
                                <span className={cn(
                                    "text-lg font-mono font-bold",
                                    currentScore === item.max ? "text-emerald-500 text-glow-emerald" : "text-foreground"
                                )}>
                                    {currentScore} <span className="text-muted-foreground/50 text-sm">/ {item.max}</span>
                                </span>
                            </div>

                            <div className="relative h-2 bg-neutral-800 rounded-full overflow-hidden">
                                <div
                                    className="absolute top-0 left-0 h-full bg-emerald-500 transition-all duration-300"
                                    style={{ width: `${(currentScore / item.max) * 100}%` }}
                                ></div>
                                <input
                                    type="range"
                                    min="0"
                                    max={item.max}
                                    step="1"
                                    value={currentScore}
                                    onChange={(e) => updateScore(item.id, parseInt(e.target.value))}
                                    className="absolute inset-0 w-full opacity-0 cursor-pointer"
                                />
                            </div>
                        </div>
                    );
                })}

                <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 mt-8">
                    <h3 className="text-amber-500 text-xs font-bold uppercase mb-2 flex items-center gap-2">
                        <AlertTriangle size={12} />
                        Summary
                    </h3>
                    <p className="text-sm text-neutral-400">
                        Based on the analysis, the candidate demonstrates strong logical thinking but lacks optimization awareness. Code style is inconsistent.
                    </p>
                </div>
            </div>

            <button
                onClick={handleGenerateReport}
                disabled={submitting}
                className="w-full relative group overflow-hidden rounded-xl bg-white text-black py-4 font-bold text-lg uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {submitting && (
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-500 to-transparent animate-scan"></div>
                )}

                <span className="relative z-10 flex items-center justify-center gap-2">
                    {submitting ? 'Generating Report...' : (
                        <>
                            Finalize Grade <Send size={18} />
                            <kbd className="absolute right-4 text-[10px] font-mono opacity-50 bg-black/10 px-1.5 py-0.5 rounded border border-black/20 hidden group-hover:block transition-all">
                                ⏎
                            </kbd>
                        </>
                    )}
                </span>

                {/* Button Glow on Hover */}
                <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/20 transition-colors"></div>
            </button>
        </div>
    );
};
