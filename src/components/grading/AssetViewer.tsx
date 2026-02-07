import React, { useRef, useState, useEffect } from 'react';
import { Pencil, Undo, Eraser } from 'lucide-react';
import { cn } from '../../lib/utils';

export const AssetViewer: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [tool, setTool] = useState<'pen' | 'eraser' | 'move'>('pen');

    // Setup canvas context
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#ef4444'; // Red-500
        ctx.lineWidth = 3;

        // Handle resizing - simple approach for now
        canvas.width = canvas.parentElement?.clientWidth || 800;
        canvas.height = canvas.parentElement?.clientHeight || 600;

    }, []);

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (tool === 'move') return;
        setIsDrawing(true);
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing || tool === 'move') return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (tool === 'eraser') {
            ctx.clearRect(x - 10, y - 10, 20, 20);
        } else {
            ctx.lineTo(x, y);
            ctx.stroke();
        }
    };

    const stopDrawing = () => {
        setIsDrawing(false);
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.closePath();
    };

    return (
        <div className="relative w-full h-full bg-neutral-900 flex flex-col">
            {/* Toolbar */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-neutral-800/90 backdrop-blur border border-neutral-700 rounded-full p-2 flex gap-2 z-20 shadow-xl">
                <button
                    onClick={() => setTool('pen')}
                    className={cn("p-2 rounded-full transition-colors", tool === 'pen' ? "bg-rose-500 text-white shadow-[0_0_10px_theme('colors.rose.500')]" : "text-neutral-400 hover:text-white")}
                >
                    <Pencil size={18} />
                </button>
                <button
                    onClick={() => setTool('eraser')}
                    className={cn("p-2 rounded-full transition-colors", tool === 'eraser' ? "bg-amber-500 text-black shadow-[0_0_10px_theme('colors.amber.500')]" : "text-neutral-400 hover:text-white")}
                >
                    <Eraser size={18} />
                </button>
                <div className="w-px h-8 bg-neutral-700 mx-1"></div>
                <button
                    onClick={() => console.log('Undo')} // TODO: Implement undo
                    className="p-2 rounded-full text-neutral-400 hover:text-white transition-colors"
                >
                    <Undo size={18} />
                </button>
            </div>

            {/* Content Container */}
            <div className="flex-1 relative overflow-hidden flex items-center justify-center">
                {/* Placeholder Image */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                    <div className="text-center">
                        <div className="text-6xl font-bold text-neutral-700 mb-4">FLOWCHART</div>
                        <p className="text-neutral-500">Submission #8F7A2B</p>
                    </div>
                </div>

                {/* Actual Image (Mock) */}
                {/* <img src="..." className="max-w-full max-h-full object-contain" /> */}

                {/* Canvas Overlay */}
                <canvas
                    ref={canvasRef}
                    className={cn("absolute inset-0 cursor-crosshair touch-none", tool === 'move' && 'cursor-grab')}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                />
            </div>
        </div>
    );
};
