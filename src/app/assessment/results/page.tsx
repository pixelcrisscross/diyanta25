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
import { Lightbulb, Info, FileText, ExternalLink, ShieldAlert, BookOpen } from "lucide-react";
import Link from "next/link";

function ResultsDisplay() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<AnalyzeQuizResultsOutput | null>(null);
  const [strategies, setStrategies] = useState<ProvideCopingStrategiesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      const resultsData = sessionStorage.getItem("latestAssessmentResults");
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

            const newAssessment = {
                id: (Math.random() + 1).toString(36).substring(7),
                date: new Date().toISOString(),
                summary: analysisResult.analysis.substring(0, 70) + "...",
                score: scorePercentage,
                details: {
                    analysis: analysisResult.analysis,
                    detailedAnalysis: analysisResult.detailedAnalysis,
                    copingStrategies: strategiesResult.copingStrategies,
                }
            };
            
            const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
            history.unshift(newAssessment);
            localStorage.setItem('assessmentHistory', JSON.stringify(history));

            setAnalysis(analysisResult);
            setStrategies(strategiesResult);
        } else {
             setError("There was an issue generating your results. Please try again.");
        }
        
      } catch (e) {
        console.error(e);
        setError("An error occurred while analyzing your results. Please try again.");
      } finally {
        setIsLoading(false);
        sessionStorage.removeItem("latestAssessmentResults");
      }
    };

    fetchResults();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-8 max-w-4xl mx-auto py-8">
        <Skeleton className="h-12 w-3/4 mx-auto" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-32 w-full" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-32 w-full" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="max-w-2xl mx-auto">
        <ShieldAlert className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error}
          <div className="mt-4">
            <Button onClick={() => router.push('/assessment')}>Take Assessment</Button>
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader className="bg-primary/5">
        <CardTitle className="text-3xl font-headline text-center text-primary">Your Wellness Snapshot</CardTitle>
      </CardHeader>
      <CardContent className="space-y-10 p-6 md:p-8">
        {analysis && (
          <div className="p-6 bg-secondary/30 rounded-lg">
            <h3 className="flex items-center text-xl font-semibold mb-3"><FileText className="mr-3 text-primary" />Key Findings</h3>
            <p className="text-foreground/90 leading-relaxed mb-4">{analysis.analysis}</p>
             <Accordion type="single" collapsible>
                <AccordionItem value="item-1">
                    <AccordionTrigger className="text-base font-semibold">
                        <div className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4" />
                            <span>View Detailed Analysis</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 text-foreground/80">
                        {analysis.detailedAnalysis}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
          </div>
        )}
        
        {strategies && strategies.copingStrategies && strategies.copingStrategies.length > 0 && (
            <div>
                <h3 className="flex items-center text-xl font-semibold mb-4"><Lightbulb className="mr-3 text-primary" />Personalized Coping Strategies</h3>
                <Accordion type="multiple" className="w-full space-y-2">
                    {strategies.copingStrategies.map((strat, i) => (
                        <AccordionItem value={`item-${i}`} key={i} className="bg-background/50 rounded-lg border px-2">
                            <AccordionTrigger className="text-lg font-medium text-left py-3">{strat.title}</AccordionTrigger>
                            <AccordionContent className="prose prose-sm max-w-none prose-p:text-foreground/90 pt-1 pb-3">
                                <p>{strat.description}</p>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        )}

        {analysis && analysis.resources && analysis.resources.length > 0 && (
          <div>
            <h3 className="flex items-center text-xl font-semibold mb-4"><Info className="mr-3 text-primary" />Recommended Resources</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysis.resources.map(resource => (
                    <Link href={resource.url} target="_blank" rel="noopener noreferrer" key={resource.name}>
                        <div className="p-4 bg-secondary/50 rounded-lg h-full transition-transform hover:scale-105 hover:bg-secondary/70 flex justify-between items-center">
                            <p className="font-semibold text-foreground">{resource.name}</p>
                            <ExternalLink className="h-5 w-5 text-muted-foreground" />
                        </div>
                    </Link>
                ))}
             </div>
          </div>
        )}

      </CardContent>
      <CardFooter className="flex justify-center gap-4 p-6 bg-primary/5">
        <Button onClick={() => router.push("/")}>Back to Dashboard</Button>
        <Button variant="outline" onClick={() => router.push("/history")}>View My History</Button>
      </CardFooter>
    </Card>
  );
}

export default function ResultsPage() {
    return (
        <div className="py-8">
            <Suspense fallback={<div className="text-center">Loading your personalized results...</div>}>
                <ResultsDisplay />
            </Suspense>
        </div>
    )
}
