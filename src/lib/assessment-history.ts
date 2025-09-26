export type Assessment = {
    id: string;
    date: string;
    summary: string;
    score: number;
    details: {
        analysis: string;
        copingStrategies: string[];
    };
};

export const assessmentHistory: Assessment[] = [
    {
        id: "1",
        date: "2024-05-20",
        summary: "Mild Anxiety Indicators",
        score: 65,
        details: {
            analysis: "The user showed some signs consistent with mild anxiety, particularly around academic pressures. Overall mood appears stable otherwise.",
            copingStrategies: ["Mindful Breathing Exercises", "Time Management Techniques", "Regular Physical Activity"],
        },
    },
    {
        id: "2",
        date: "2024-04-15",
        summary: "Low Mood & Energy",
        score: 52,
        details: {
            analysis: "Responses suggest a period of low mood and decreased energy. This could be related to sleep patterns or general stress.",
            copingStrategies: ["Establish a Consistent Sleep Schedule", "Engage in an Enjoyable Hobby", "Connect with a Friend or Family Member"],
        },
    },
    {
        id: "3",
        date: "2024-03-18",
        summary: "Well-being Stable",
        score: 88,
        details: {
            analysis: "The user's responses indicate a stable and positive emotional state. Proactive wellness habits appear effective.",
            copingStrategies: ["Continue with current wellness routine", "Practice Gratitude Journaling", "Explore a new positive social activity"],
        },
    },
];
