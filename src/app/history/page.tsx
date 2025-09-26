import { assessmentHistory, Assessment } from "@/lib/assessment-history";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { History as HistoryIcon, Activity } from "lucide-react";
import { HistorySummary } from "./history-summary";

function getScoreVariant(score: number): "default" | "secondary" | "destructive" {
    if (score > 80) return "default";
    if (score > 50) return "secondary";
    return "destructive";
}

function getScoreLabel(score: number): string {
    if (score > 80) return "Good";
    if (score > 50) return "Moderate";
    return "Needs Attention";
}

export default function HistoryPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold font-headline">Assessment History</h1>
            <p className="text-muted-foreground">Review your past results and track your well-being journey.</p>
        </div>
      </div>
      
      <HistorySummary history={assessmentHistory} />

      <div className="space-y-4">
        {assessmentHistory.map((assessment: Assessment) => (
          <Accordion key={assessment.id} type="single" collapsible>
            <AccordionItem value={assessment.id} className="border-none">
              <Card>
                <CardHeader className="p-4">
                  <AccordionTrigger className="p-0 hover:no-underline">
                    <div className="flex flex-row items-center justify-between w-full">
                      <div className="flex items-center gap-4">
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
                            {getScoreLabel(assessment.score)}
                        </Badge>
                      </div>
                    </div>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent className="p-4 pt-0">
                    <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                        <p className="text-muted-foreground mt-2">{assessment.details.analysis}</p>
                        <h4 className="font-semibold mt-4">Suggested Strategies:</h4>
                        <ul>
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
    </div>
  );
}
