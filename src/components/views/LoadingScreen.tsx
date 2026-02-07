import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, ScanLine, Calculator, CheckCircle2 } from 'lucide-react';

interface LoadingScreenProps {
    onComplete: () => void;
}

const STEPS = [
    { id: 1, text: "Parsing Document Structure...", icon: ScanLine, color: "text-accent-cyan" },
    { id: 2, text: "Matching Rubric Patterns...", icon: Brain, color: "text-accent-purple" },
    { id: 3, text: "Calculating Logic Score...", icon: Calculator, color: "text-accent-emerald" },
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const stepDuration = 800; // Total ~2.4s
        const totalDuration = stepDuration * 3 + 400;

        const interval = setInterval(() => {
            setCurrentStep(prev => {
                if (prev < 2) return prev + 1;
                return prev;
            });
        }, stepDuration);

        const timeout = setTimeout(() => {
            onComplete();
        }, totalDuration);

        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [onComplete]);

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background bg-obsidian-radial relative overflow-y-auto">
            {/* Neural Network Background Effect */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="z-10 w-full max-w-md"
            >
                <div className="space-y-8">
                    {/* Central Icon */}
                    <div className="flex justify-center mb-12">
                        <div className="relative">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="w-24 h-24 rounded-full border-t-2 border-b-2 border-accent-cyan/50 absolute top-[-12px] left-[-12px]"
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                className="w-32 h-32 rounded-full border-r-2 border-l-2 border-accent-purple/30 absolute top-[-28px] left-[-28px]"
                            />

                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 relative z-10">
                                <Brain size={32} className="text-white animate-pulse" />
                            </div>
                        </div>
                    </div>

                    {/* Steps Pipeline */}
                    <div className="space-y-4">
                        {STEPS.map((step, index) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0.3, x: -20 }}
                                animate={{
                                    opacity: index === currentStep ? 1 : index < currentStep ? 0.5 : 0.2,
                                    x: 0,
                                    scale: index === currentStep ? 1.05 : 1
                                }}
                                className="flex items-center gap-4 p-4 rounded-xl transition-all"
                            >
                                <div className={`p-2 rounded-lg bg-white/5 ${step.color}`}>
                                    {index < currentStep ? <CheckCircle2 size={20} /> : <step.icon size={20} />}
                                </div>
                                <div className="flex-1">
                                    <p className={`font-mono text-sm ${index === currentStep ? "text-white" : "text-slate-500"}`}>
                                        {step.text}
                                    </p>
                                    {index === currentStep && (
                                        <motion.div
                                            layoutId="loader"
                                            className="h-1 bg-gradient-to-r from-accent-cyan to-accent-purple mt-2 rounded-full"
                                            initial={{ width: "0%" }}
                                            animate={{ width: "100%" }}
                                            transition={{ duration: 0.8 }}
                                        />
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
