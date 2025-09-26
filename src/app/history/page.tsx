"use client";

import { useState, useEffect } from 'react';
import { Assessment } from "@/lib/assessment-history";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { History as HistoryIcon } from "lucide-react";
import { HistorySummary } from "./history-summary";
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

function getScoreVariant(score: number): "default" | "secondary" | "destructive" {
    if (score > 75) return "default";
    if (score > 40) return "secondary";
    return "destructive";
}

function getScoreLabel(score: number): string {
    if (score > 75) return "Positive";
    if (score > 40) return "Fair";
    return "Needs Attention";
}

export default function HistoryPage() {
  const router = useRouter();
  const [history, setHistory] = useState<Assessment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedHistory = localStorage.getItem('assessmentHistory');
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div>Loading history...</div>
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold font-headline">Assessment History</h1>
            <p className="text-muted-foreground">Review your past results and track your well-being journey.</p>
        </div>
      </div>
      
      {history.length > 0 ? (
        <>
          <HistorySummary history={history} />
          <div className="space-y-4">
            {history.map((assessment: Assessment) => (
              <Accordion key={assessment.id} type="single" collapsible>
                <AccordionItem value={assessment.id} className="border rounded-lg overflow-hidden">
                  <Card className="border-none rounded-none">
                      <AccordionTrigger className="p-4 hover:no-underline hover:bg-secondary/30">
                        <div className="flex flex-row items-center justify-between w-full">
                          <div className="flex items-center gap-4 text-left">
                            <div className="p-3 bg-secondary rounded-full">
                                <HistoryIcon className="h-5 w-5 text-secondary-foreground" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{assessment.summary}</CardTitle>
                              <CardDescription>
                                {new Date(assessment.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                              </CardDescription>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <Badge variant={getScoreVariant(assessment.score)}>
                                {assessment.score}% - {getScoreLabel(assessment.score)}
                            </Badge>
                          </div>
                        </div>
                      </AccordionTrigger>
                    <AccordionContent>
                      <CardContent className="p-4 pt-0">
                        <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                            <h4 className="font-semibold mt-4 text-primary">AI Analysis</h4>
                            <p className="text-muted-foreground mt-2">{assessment.details.analysis}</p>
                            <h4 className="font-semibold mt-4 text-primary">Suggested Strategies:</h4>
                            <ul className="list-disc pl-5 mt-2 space-y-1">
                                {assessment.details.copingStrategies.map((strategy, index) => (
                                    <li key={index}>{strategy}</li>
                                ))}
                            </ul>
                        </div>
                      </CardContent>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              </Accordion>
            ))}
          </div>
        </>
      ) : (
        <Card className="text-center p-8">
            <CardTitle>No History Found</CardTitle>
            <CardDescription className="mt-2 mb-4">You haven't completed any assessments yet.</CardDescription>
            <Button onClick={() => router.push('/assessment')}>Start Your First Assessment</Button>
        </Card>
      )}
    </div>
  );
}
