import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileBadge, Sliders, AlertCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

// Circular Progress Component
const CircularProgress = ({ score }: { score: number }) => {
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    // Determine color based on score
    const getColor = (s: number) => {
        if (s < 40) return '#f43f5e'; // Rose
        if (s < 70) return '#f59e0b'; // Amber
        return '#10b981'; // Emerald
    };

    return (
        <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Background Circle */}
            <svg className="w-full h-full transform -rotate-90">
                <circle
                    cx="128"
                    cy="128"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-white/5"
                />
                {/* Progress Circle */}
                <motion.circle
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset, stroke: getColor(score) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx="128"
                    cy="128"
                    r={radius}
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                    className="drop-shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-colors"
                />
            </svg>

            {/* inner text */}
            <div className="absolute flex flex-col items-center">
                <motion.span
                    className="text-6xl font-bold tracking-tighter text-white"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    {score}%
                </motion.span>
                <span className="text-sm text-slate-400 uppercase tracking-widest mt-2">Total Score</span>
            </div>
        </div>
    );
};

// Rubric Card Component
const RubricCard = ({ title, weight, score, onChange }: { title: string, weight: number, score: number, onChange: (val: number) => void }) => {

    const getColorClass = (s: number) => {
        if (s < 40) return ["bg-accent-rose", "text-accent-rose"];
        if (s < 70) return ["bg-accent-amber", "text-accent-amber"];
        return ["bg-accent-emerald", "text-accent-emerald"];
    };

    const [bg] = getColorClass(score);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 rounded-2xl space-y-4 hover:border-white/20 transition-colors group"
        >
            <div className="flex justify-between items-center">
                <h3 className="font-medium text-slate-200">{title}</h3>
                <span className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-1 rounded">Weight: {weight}%</span>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex-1 relative h-2 bg-black/40 rounded-full overflow-hidden">
                    <motion.div
                        className={cn("absolute h-full rounded-full transition-colors", bg)}
                        style={{ width: `${score}%` }}
                        layoutId={`bar-${title}`}
                    />
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={score}
                        onChange={(e) => onChange(parseInt(e.target.value))}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                </div>
                <input
                    type="number"
                    value={score}
                    onChange={(e) => onChange(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="w-16 bg-black/40 border border-white/10 rounded-lg py-1 px-2 text-right font-mono text-sm focus:border-white/30 outline-none transition-colors"
                />
            </div>
        </motion.div>
    );
};

export const DashboardView: React.FC = () => {
    // Initial State - Mock Data
    const [rubrics, setRubrics] = useState([
        { id: 1, title: 'Logic Correctness', weight: 40, score: 85 },
        { id: 2, title: 'Time Complexity', weight: 30, score: 70 },
        { id: 3, title: 'Code Cleanliness', weight: 20, score: 90 },
        { id: 4, title: 'Edge Case Handling', weight: 10, score: 60 },
    ]);

    const [totalScore, setTotalScore] = useState(0);

    // Calculate weighted total
    useEffect(() => {
        const total = rubrics.reduce((acc, curr) => acc + (curr.score * (curr.weight / 100)), 0);
        setTotalScore(Math.round(total));
    }, [rubrics]);

    const updateRubric = (id: number, val: number) => {
        setRubrics(prev => prev.map(r => r.id === id ? { ...r, score: val } : r));
    };

    return (
        <div className="min-h-screen w-full bg-background bg-obsidian-radial flex flex-col p-4 md:p-8 overflow-y-auto">
            {/* Background Ambient */}
            <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-accent-cyan/5 blur-[120px] rounded-full pointer-events-none" />

            {/* Header */}
            <header className="flex items-center justify-between mb-12 z-10">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center text-white shadow-lg">
                        <FileBadge size={20} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white">Submission_A12.png</h1>
                        <p className="text-sm text-slate-500 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse"></span>
                            AI Processing Complete
                        </p>
                    </div>
                </div>

                <button className="px-6 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
                    Export Report
                </button>
            </header>

            {/* Main Grid */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 z-10 pb-8">

                {/* Left Column: Rubrics */}
                <div className="col-span-1 lg:col-span-7 space-y-6">
                    <h2 className="text-lg font-medium text-slate-300 flex items-center gap-2 mb-4">
                        <Sliders size={18} /> Grading Criteria
                    </h2>

                    <div className="space-y-4">
                        <AnimatePresence>
                            {rubrics.map(rubric => (
                                <RubricCard
                                    key={rubric.id}
                                    title={rubric.title}
                                    weight={rubric.weight}
                                    score={rubric.score}
                                    onChange={(val) => updateRubric(rubric.id, val)}
                                />
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* AI Insights (Mock) */}
                    <div className="glass-panel p-6 rounded-2xl mt-8 border-l-4 border-l-accent-amber bg-accent-amber/5">
                        <h3 className="text-accent-amber font-bold flex items-center gap-2 mb-2">
                            <AlertCircle size={18} /> AI Insight
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Logic flow in the recursion step 3 seems to lack a base case check for negative inputs. Manually verifying edge cases is recommended.
                        </p>
                    </div>
                </div>

                {/* Right Column: Score & Visuals */}
                <div className="col-span-1 lg:col-span-5 flex flex-col items-center">
                    <div className="glass-panel p-12 rounded-[2.5rem] flex flex-col items-center justify-center gap-8 w-full max-w-md relative overflow-hidden">
                        {/* Glow behind score */}
                        <div className="absolute inset-0 bg-accent-emerald/5 blur-3xl rounded-full" />

                        <CircularProgress score={totalScore} />

                        <div className="grid grid-cols-2 gap-4 w-full">
                            <div className="bg-black/20 p-4 rounded-xl text-center border border-white/5">
                                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Rank</div>
                                <div className="text-xl font-bold text-white">Top 10%</div>
                            </div>
                            <div className="bg-black/20 p-4 rounded-xl text-center border border-white/5">
                                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Time</div>
                                <div className="text-xl font-bold text-white">1.2s</div>
                            </div>
                        </div>

                        <button className="w-full py-4 rounded-xl bg-white text-black font-bold uppercase tracking-wider hover:scale-[1.02] transition-transform">
                            Finalize Grade
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
