// This file defines the type for an assessment and is used for client-side history.
// In a real application, you would replace this with a proper database schema.

export type CopingStrategy = {
    title: string;
    description: string;
}

export type Assessment = {
    id: string;
    date: string; // ISO 8601 date string
    summary: string;
    score: number; // Percentage
    details: {
        analysis: string;
        detailedAnalysis: string;
        copingStrategies: CopingStrategy[];
    };
};

// NOTE: The static `assessmentHistory` array is no longer used.
// History is now managed in localStorage via the history page.
export const assessmentHistory: Assessment[] = [];
