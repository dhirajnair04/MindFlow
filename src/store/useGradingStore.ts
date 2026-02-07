import { create } from 'zustand';

export interface Submission {
    id: string;
    candidateHash: string;
    fileType: 'png' | 'docx' | 'pdf';
    aiPreGrade: number; // 0-100
    status: 'pending' | 'approved' | 'rejected';
    imageUrl?: string; // Placeholder for the asset viewer
}

export interface Suggestion {
    id: string;
    text: string;
    type: 'optimization' | 'logic-flaw' | 'style' | 'security';
    confidence: number; // 0-1
    status: 'pending' | 'accepted' | 'rejected' | 'edited';
}

interface GradingState {
    currentSubmissionId: string | null;
    submissions: Submission[];
    suggestions: Suggestion[];
    rubricScores: Record<string, number>;

    // Actions
    selectSubmission: (id: string) => void;
    acceptSuggestion: (id: string) => void;
    rejectSuggestion: (id: string) => void;
    editSuggestion: (id: string, newText: string) => void;
    updateScore: (criterionId: string, score: number) => void;
    generateReport: () => void;
}

// Mock Data
const MOCK_SUBMISSIONS: Submission[] = [
    { id: '1', candidateHash: '8f7a2b', fileType: 'png', aiPreGrade: 85, status: 'pending', imageUrl: '/placeholder-flowchart.png' },
    { id: '2', candidateHash: '3c9e1d', fileType: 'docx', aiPreGrade: 62, status: 'pending' },
    { id: '3', candidateHash: 'a1b2c3', fileType: 'png', aiPreGrade: 94, status: 'pending' },
];

const MOCK_SUGGESTIONS: Suggestion[] = [
    { id: 's1', text: 'Potential infinite loop in while-condition.', type: 'logic-flaw', confidence: 0.9, status: 'pending' },
    { id: 's2', text: 'Variable "x" implies poor naming convention.', type: 'style', confidence: 0.7, status: 'pending' },
    { id: 's3', text: 'O(n^2) detected. Suggest Hash Map optimization.', type: 'optimization', confidence: 0.85, status: 'pending' },
];

export const useGradingStore = create<GradingState>((set) => ({
    currentSubmissionId: '1',
    submissions: MOCK_SUBMISSIONS,
    suggestions: MOCK_SUGGESTIONS,
    rubricScores: {},

    selectSubmission: (id) => set({ currentSubmissionId: id }),

    acceptSuggestion: (id) => set((state) => ({
        suggestions: state.suggestions.map(s => s.id === id ? { ...s, status: 'accepted' } : s)
    })),

    rejectSuggestion: (id) => set((state) => ({
        suggestions: state.suggestions.filter(s => s.id !== id) // Remove it directly for the genie effect? or mark as rejected
    })),

    editSuggestion: (id, newText) => set((state) => ({
        suggestions: state.suggestions.map(s => s.id === id ? { ...s, text: newText, status: 'edited' } : s)
    })),

    updateScore: (criterionId, score) => set((state) => ({
        rubricScores: { ...state.rubricScores, [criterionId]: score }
    })),

    generateReport: () => {
        // Just a console log for now
        console.log("Generating report...");
    }
}));
