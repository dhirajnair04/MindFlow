import React from 'react';
import { AssetViewer } from './AssetViewer';
import { AIAnalysisPane } from './AIAnalysisPane';
import { ScoringPane } from './ScoringPane';

export const GradingLayout: React.FC = () => {
    return (
        <div className="h-screen w-screen bg-background text-foreground overflow-hidden flex flex-col">
            {/* Top Bar (Simplified for now) */}
            <header className="h-14 border-b border-border flex items-center px-4 bg-card/50 backdrop-blur-sm z-10">
                <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 box-glow-emerald"></span>
                    AlgoMetric Studio
                </h1>
                <div className="ml-auto text-sm text-muted-foreground">
                    Use <kbd className="bg-muted px-1 rounded text-xs">Cmd+K</kbd> for commands
                </div>
            </header>

            {/* Main Grid */}
            <main className="flex-1 grid grid-cols-12 gap-0 overflow-hidden">
                {/* Left Pane - Asset Viewer */}
                <div className="col-span-5 border-r border-border h-full relative">
                    <AssetViewer />
                </div>

                {/* Middle Pane - AI Analysis */}
                <div className="col-span-4 border-r border-border h-full bg-background/50">
                    <AIAnalysisPane />
                </div>

                {/* Right Pane - Scoring */}
                <div className="col-span-3 h-full bg-card/30">
                    <ScoringPane />
                </div>
            </main>
        </div>
    );
};
