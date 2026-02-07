import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileCode, Split, Copy, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface IngestViewProps {
    onStartEvaluation: () => void;
}

const SUBMISSION_TYPES = [
    { id: 'algo', label: 'Algorithm', icon: FileCode },
    { id: 'flow', label: 'Flowchart', icon: Split }, // Using Split as a proxy for flowchart nodes
    { id: 'pseudo', label: 'Pseudocode', icon: Copy },
];

export const IngestView: React.FC<IngestViewProps> = ({ onStartEvaluation }) => {
    const [selectedType, setSelectedType] = useState('algo');
    const [qFile, setQFile] = useState<File | null>(null);
    const [subFile, setSubFile] = useState<File | null>(null);

    const handleDrop = (e: React.DragEvent, type: 'q' | 'sub') => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) {
            if (type === 'q') setQFile(file);
            else setSubFile(file);
        }
    };

    return (
        <div className="h-full w-full flex flex-col items-center justify-center p-4 relative overflow-hidden bg-background bg-obsidian-radial">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-purple/10 blur-[100px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-cyan/10 blur-[100px] rounded-full" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="z-10 w-full max-w-6xl flex-1 flex flex-col items-center justify-center gap-6 py-4"
            >
                {/* Header */}
                <div className="text-center space-y-2 flex-none">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">
                        MindFlow
                    </h1>
                    <p className="text-slate-400 text-base font-light tracking-wide">
                        High-Fidelity Code & Logic Assessment Engine
                    </p>
                </div>

                {/* Type Selector (Pill Shape) */}
                <div className="flex-none bg-black/30 backdrop-blur-md p-1 rounded-full border border-white/5 flex gap-1 shadow-lg">
                    {SUBMISSION_TYPES.map((type) => (
                        <button
                            key={type.id}
                            onClick={() => setSelectedType(type.id)}
                            className={cn(
                                "relative px-5 py-2 rounded-full text-xs font-medium transition-colors z-0 flex items-center gap-2",
                                selectedType === type.id ? "text-white" : "text-slate-400 hover:text-white"
                            )}
                        >
                            {selectedType === type.id && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-white/10 border border-white/10 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10 flex items-center gap-2">
                                <type.icon size={14} /> {type.label}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Dropzones */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full min-h-0">
                    {/* Zone A: Question File */}
                    <div
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDrop(e, 'q')}
                        className={cn(
                            "glass-panel rounded-3xl p-6 flex flex-col items-center justify-center gap-4 border-dashed border-2 transition-all duration-300 group cursor-pointer h-full",
                            qFile ? "border-accent-cyan bg-accent-cyan/5" : "border-white/5 hover:border-accent-cyan/50 hover:bg-white/5"
                        )}
                    >
                        <div className={cn("p-3 rounded-full transition-colors", qFile ? "bg-accent-cyan text-black" : "bg-white/5 text-slate-400 group-hover:text-accent-cyan group-hover:bg-accent-cyan/10")}>
                            {qFile ? <FileCode size={24} /> : <Upload size={24} />}
                        </div>
                        <div className="text-center space-y-1">
                            <h3 className="text-lg font-medium text-slate-200">
                                {qFile ? qFile.name : "Reference Material"}
                            </h3>
                            <p className="text-xs text-slate-400">
                                {qFile ? "Ready for analysis" : "Drag & drop problem statement or rubric"}
                            </p>
                        </div>
                    </div>

                    {/* Zone B: Submission File */}
                    <div
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDrop(e, 'sub')}
                        className={cn(
                            "glass-panel rounded-3xl p-6 flex flex-col items-center justify-center gap-4 border-dashed border-2 transition-all duration-300 group cursor-pointer h-full",
                            subFile ? "border-accent-purple bg-accent-purple/5" : "border-white/5 hover:border-accent-purple/50 hover:bg-white/5"
                        )}
                    >
                        <div className={cn("p-3 rounded-full transition-colors", subFile ? "bg-accent-purple text-white" : "bg-white/5 text-slate-400 group-hover:text-accent-purple group-hover:bg-accent-purple/10")}>
                            {subFile ? <FileCode size={24} /> : <Upload size={24} />}
                        </div>
                        <div className="text-center space-y-1">
                            <h3 className="text-lg font-medium text-slate-200">
                                {subFile ? subFile.name : "Candidate Submission"}
                            </h3>
                            <p className="text-xs text-slate-400">
                                {subFile ? "Ready for evaluation" : "Drag & drop flowchart, algo, or code"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Evaluate Button */}
                <div className="flex-none w-full max-w-md">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onStartEvaluation}
                        disabled={!qFile || !subFile}
                        className={cn(
                            "w-full py-4 rounded-xl font-bold text-base uppercase tracking-widest flex items-center justify-center gap-3 transition-all shadow-2xl",
                            (qFile && subFile)
                                ? "bg-gradient-to-r from-accent-cyan to-accent-purple text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
                                : "bg-white/10 text-slate-400 cursor-not-allowed border border-white/10"
                        )}
                    >
                        {(qFile && subFile) ? (
                            <>Evaluate Submission <ArrowRight size={18} /></>
                        ) : (
                            <span>Upload files to proceed</span>
                        )}
                    </motion.button>
                </div>

                {/* Prototype Bypass Hint */}
                <div className="flex-none text-[10px] text-slate-600">
                    (For prototype: Drag any dummy files to enable button)
                </div>

            </motion.div>
        </div>
    );
};
