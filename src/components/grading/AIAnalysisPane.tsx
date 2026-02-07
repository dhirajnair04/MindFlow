import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Edit, Sparkles, AlertTriangle, Lightbulb, Shield } from 'lucide-react';
import { useGradingStore, type Suggestion } from '../../store/useGradingStore';
import { cn } from '../../lib/utils';

export const AIAnalysisPane: React.FC = () => {
    const { suggestions, acceptSuggestion, rejectSuggestion } = useGradingStore();

    const getIcon = (type: Suggestion['type']) => {
        switch (type) {
            case 'logic-flaw': return <AlertTriangle className="text-rose-500" size={18} />;
            case 'optimization': return <Sparkles className="text-emerald-500" size={18} />;
            case 'style': return <Lightbulb className="text-amber-500" size={18} />;
            case 'security': return <Shield className="text-blue-500" size={18} />;
        }
    };

    return (
        <div className="h-full flex flex-col p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Sparkles className="text-emerald-500 animate-pulse" />
                    AI Analysis
                </h2>
                <div className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                    CONFIDENCE: 92%
                </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                <AnimatePresence mode="popLayout">
                    {suggestions.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{
                                opacity: 0,
                                scale: 0,
                                y: -50,
                                filter: "blur(10px)",
                                transition: { duration: 0.4, ease: "backIn" }
                            }}
                            className={cn(
                                "group relative bg-card border border-border p-4 rounded-xl shadow-lg hover:border-emerald-500/30 transition-colors",
                                item.status === 'accepted' && "border-emerald-500 bg-emerald-500/5"
                            )}
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between gap-3 mb-2">
                                <div className="flex items-center gap-2">
                                    {getIcon(item.type)}
                                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{item.type}</span>
                                </div>
                                <span className={cn("text-xs font-mono", item.confidence > 0.8 ? "text-emerald-500" : "text-amber-500")}>
                                    {Math.round(item.confidence * 100)}%
                                </span>
                            </div>

                            {/* Content */}
                            <p className="text-sm text-foreground/90 leading-relaxed mb-4">
                                {item.text}
                            </p>

                            {/* Actions */}
                            {item.status === 'pending' && (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => acceptSuggestion(item.id)}
                                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-black transition-all text-xs font-bold uppercase tracking-wide opacity-80 hover:opacity-100 group/btn"
                                    >
                                        <Check size={14} /> Accept <span className="hidden group-hover/btn:inline text-[10px] opacity-70 bg-emerald-500/20 px-1 rounded ml-1">A</span>
                                    </button>
                                    <button
                                        onClick={() => rejectSuggestion(item.id)}
                                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all text-xs font-bold uppercase tracking-wide opacity-80 hover:opacity-100 group/btn"
                                    >
                                        <X size={14} /> Reject <span className="hidden group-hover/btn:inline text-[10px] opacity-70 bg-rose-500/20 px-1 rounded ml-1">R</span>
                                    </button>
                                    <button
                                        className="flex items-center justify-center p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                                        title="Edit"
                                        onClick={() => console.log('Edit', item.id)}
                                    >
                                        <Edit size={14} />
                                    </button>
                                </div>
                            )}

                            {item.status === 'accepted' && (
                                <div className="flex items-center gap-2 text-emerald-500 text-sm font-bold">
                                    <Check size={16} /> Accepted
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>

                {suggestions.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center text-muted-foreground py-10"
                    >
                        <p>No issues found. Perfect score?</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};
