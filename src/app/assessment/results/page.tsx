"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import { analyzeQuizResults, AnalyzeQuizResultsOutput } from "@/ai/flows/analyze-quiz-results";
import { provideCopingStrategies, ProvideCopingStrategiesOutput } from "@/ai/flows/provide-coping-strategies";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Lightbulb, Info, FileText } from "lucide-react";
import { assessmentHistory, Assessment } from "@/lib/assessment-history";

function ResultsDisplay() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<AnalyzeQuizResultsOutput | null>(null);
  const [strategies, setStrategies] = useState<ProvideCopingStrategiesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      const resultsData = localStorage.getItem("latestAssessmentResults");
      if (!resultsData) {
        setError("Could not find assessment results. Please take the assessment again.");
        setIsLoading(false);
        return;
      }

      try {
        const answers = JSON.parse(resultsData);
        const quizResponses = answers.reduce((acc: Record<string, string>, ans: any) => {
            acc[ans.questionText] = ans.answerText;
            return acc;
        }, {});
        
        const [analysisResult, strategiesResult] = await Promise.all([
          analyzeQuizResults({ quizResponses: JSON.stringify(quizResponses) }),
          provideCopingStrategies({ quizResults: JSON.stringify(quizResponses) })
        ]);

        if (analysisResult && strategiesResult) {
            const totalScore = answers.reduce((acc: number, ans: any) => acc + ans.answerValue, 0);
            const maxScore = answers.length * 3;
            const scorePercentage = Math.round((totalScore / maxScore) * 100);

            const newAssessment: Assessment = {
                id: (assessmentHistory.length + 1).toString(),
                date: new Date().toISOString().split('T')[0],
                summary: analysisResult.analysis.substring(0, 50) + "...",
                score: scorePercentage,
                details: {
                    analysis: analysisResult.analysis,
                    copingStrategies: strategiesResult.copingStrategies.split('\n'),
                }
            };

            // This is a mock - in a real app, you'd save this to a database
            console.log("Adding to history (mock):", newAssessment);
            // assessmentHistory.unshift(newAssessment);
        }

        setAnalysis(analysisResult);
        setStrategies(strategiesResult);
        
        localStorage.removeItem("latestAssessmentResults");

      } catch (e) {
        console.error(e);
        setError("An error occurred while analyzing your results.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-3/4 mx-auto" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-24 w-full" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-24 w-full" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <Info className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-center">Your Assessment Results</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        {analysis && (
          <div>
            <h3 className="flex items-center text-xl font-semibold mb-4"><FileText className="mr-2 text-primary" />AI Analysis</h3>
            <blockquote className="border-l-4 border-primary pl-4 py-2 bg-secondary/50">
              <p className="text-foreground">{analysis.analysis}</p>
            </blockquote>
          </div>
        )}
        
        {strategies && (
            <div>
                 <h3 className="flex items-center text-xl font-semibold mb-4"><Lightbulb className="mr-2 text-primary" />Coping Strategies</h3>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Recommended Strategies</AccordionTrigger>
                        <AccordionContent className="prose prose-sm max-w-none">
                          <p>{strategies.copingStrategies}</p>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        )}

        {analysis && analysis.resources && (
          <div>
            <h3 className="flex items-center text-xl font-semibold mb-4"><Info className="mr-2 text-primary" />Recommended Resources</h3>
             <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-foreground">{analysis.resources}</p>
             </div>
          </div>
        )}

      </CardContent>
      <CardFooter className="flex justify-center gap-4">
        <Button onClick={() => router.push("/")}>Back to Dashboard</Button>
        <Button variant="outline" onClick={() => router.push("/history")}>View History</Button>
      </CardFooter>
    </Card>
  );
}

export default function ResultsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResultsDisplay />
        </Suspense>
    )
}
