import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
    onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
    return (
        <div className="h-screen w-full bg-background bg-obsidian-radial relative overflow-hidden flex flex-col">
            {/* Background Effects */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent-purple/20 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent-cyan/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />

            {/* Navbar */}
            <nav className="relative z-50 flex-none flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center">
                        <span className="font-bold text-white">M</span>
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        MindFlow
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                    <a href="#" className="hover:text-white transition-colors">Home</a>
                    <a href="#" className="hover:text-white transition-colors">Features</a>
                    <a href="#" className="hover:text-white transition-colors">Pricing</a>
                    <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                        Login <ArrowRight size={14} />
                    </a>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center max-w-7xl mx-auto w-full">

                <div className="flex-1 flex flex-col items-center justify-center gap-8">
                    {/* Pill Label */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-accent-cyan backdrop-blur-sm"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
                        </span>
                        The Next Gen Assessment Layout
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tighter"
                    >
                        <span className="text-white">Mind</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">Flow</span>
                        <br />
                        <span className="text-3xl md:text-5xl text-slate-400 font-medium block mt-2">
                            Transforming Evaluations with AI
                        </span>
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
                    >
                        LLM-Powered Intelligent Rubrics-Based Evaluator for Flowcharts, Algorithms, and Pseudocode.
                        Experience enterprise-grade accuracy and instant feedback.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col md:flex-row items-center gap-4 mt-2"
                    >
                        <button
                            onClick={onGetStarted}
                            className="group relative px-8 py-3 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full font-bold text-white text-base shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            <span className="relative flex items-center gap-2">
                                Get Started <ArrowRight size={18} />
                            </span>
                        </button>

                        <button className="px-8 py-3 bg-white/5 border border-white/10 rounded-full font-bold text-white text-base hover:bg-white/10 transition-colors flex items-center gap-2">
                            <Play size={18} className="fill-current" /> Watch Demo
                        </button>
                    </motion.div>
                </div>

                {/* Features / Trust signals - Footer style */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex-none pb-12 w-full max-w-5xl"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { title: "99.9% Accuracy", desc: "In logic validation" },
                            { title: "Multi-Format", desc: "Support for Algo & Flowcharts" },
                            { title: "Instant Feedback", desc: "Real-time grading engine" }
                        ].map((feature, i) => (
                            <div key={i} className="glass-panel p-4 rounded-xl border border-white/5 bg-black/20 text-left flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-accent-purple/10 flex items-center justify-center text-accent-purple shrink-0">
                                    <CheckCircle2 size={16} />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-white">{feature.title}</h3>
                                    <p className="text-xs text-slate-400">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

            </main>
        </div>
    );
};
