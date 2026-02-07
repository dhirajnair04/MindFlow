/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#020617', // Slate 950
                foreground: '#f8fafc', // Slate 50
                glass: {
                    100: 'rgba(255, 255, 255, 0.05)',
                    200: 'rgba(255, 255, 255, 0.1)',
                    300: 'rgba(255, 255, 255, 0.2)',
                },
                accent: {
                    cyan: '#06b6d4', // Cyan 500
                    purple: '#8b5cf6', // Violet 500
                    emerald: '#10b981', // Emerald 500
                    amber: '#f59e0b', // Amber 500
                    rose: '#f43f5e', // Rose 500
                }
            },
            backgroundImage: {
                'obsidian-radial': 'radial-gradient(circle at center, #1e1b4b 0%, #020617 100%)', // Deep violet to slate-950
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            animation: {
                'u-pulse': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                'pulse-glow': {
                    '0%, 100%': { opacity: 1, boxShadow: '0 0 20px -5px rgba(6, 182, 212, 0.5)' },
                    '50%': { opacity: .7, boxShadow: '0 0 10px -5px rgba(6, 182, 212, 0.2)' },
                }
            }
        }
    },
    plugins: [],
}
