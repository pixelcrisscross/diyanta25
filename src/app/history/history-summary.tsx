"use client";

import { useState, useEffect } from 'react';
import { summarizeAssessmentHistory } from '@/ai/flows/summarize-assessment-history';
import { Assessment } from '@/lib/assessment-history';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Activity, Info } from 'lucide-react';

export function HistorySummary({ history }: { history: Assessment[] }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getSummary = async () => {
      if (history.length === 0) {
        setIsLoading(false);
        return;
      }
      try {
        const historyString = history
          .map(h => `Date: ${h.date}, Summary: ${h.summary}, Detailed Analysis: ${h.details.detailedAnalysis}`)
          .join('\n---\n');
        
        const result = await summarizeAssessmentHistory({ assessmentHistory: historyString });
        setSummary(result.summary);
      } catch (e) {
        console.error(e);
        setError("Could not generate history summary.");
      } finally {
        setIsLoading(false);
      }
    };

    getSummary();
  }, [history]);

  if (history.length === 0) return null;

  return (
    <Card className="bg-primary/10 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Activity className="text-primary" />
          Your Wellness Trend
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && <Skeleton className="h-16 w-full" />}
        {error && (
            <Alert variant="destructive">
                <Info className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {summary && <p className="text-foreground">{summary}</p>}
      </CardContent>
    </Card>
  );
}
