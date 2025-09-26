"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { quizQuestions, QuizQuestion } from "@/lib/quiz-questions";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

type Answer = {
  questionId: string;
  questionText: string;
  answerValue: number;
  answerText: string;
};

export default function AssessmentPage() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentQuestion: QuizQuestion = quizQuestions[currentQuestionIndex];
  const progressValue = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

  const handleNext = () => {
    if (selectedOption === null) return;

    const optionValue = parseInt(selectedOption, 10);
    const chosenOption = currentQuestion.options.find(o => o.value === optionValue);

    if (chosenOption) {
      const newAnswer: Answer = {
        questionId: currentQuestion.id,
        questionText: currentQuestion.text,
        answerValue: chosenOption.value,
        answerText: chosenOption.text,
      };
      const updatedAnswers = [...answers, newAnswer];
      setAnswers(updatedAnswers);
    
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedOption(null);
      } else {
        // This is handled by the finish button now
      }
    }
  };

  const handleFinish = () => {
    if (selectedOption === null) return;

    const optionValue = parseInt(selectedOption, 10);
    const chosenOption = currentQuestion.options.find(o => o.value === optionValue);

    if (chosenOption) {
      const newAnswer: Answer = {
        questionId: currentQuestion.id,
        questionText: currentQuestion.text,
        answerValue: chosenOption.value,
        answerText: chosenOption.text,
      };
      const finalAnswers = [...answers, newAnswer];
      
      // Store in session storage to be more robust than local storage
      sessionStorage.setItem("latestAssessmentResults", JSON.stringify(finalAnswers));
      router.push("/assessment/results");
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      const lastAnswer = answers[answers.length - 1];
      setAnswers(answers.slice(0, -1));
      // Restore the selected option for the previous question
      setSelectedOption(answers.length > 1 ? answers[answers.length - 2].answerValue.toString() : null);
    } else {
        router.back();
    }
  };

  const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;

  return (
    <div className="mx-auto max-w-2xl py-8">
      <Card className="shadow-2xl">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-muted-foreground tracking-wider uppercase">
                Question {currentQuestionIndex + 1} of {quizQuestions.length}
            </h2>
          </div>
          <Progress value={progressValue} className="w-full h-2" />
        </CardHeader>
        <CardContent className="min-h-[300px] flex flex-col items-center justify-center p-8">
          <CardTitle className="text-3xl font-headline mb-8 text-center leading-tight">
            {currentQuestion.text}
          </CardTitle>
          <RadioGroup
            value={selectedOption ?? undefined}
            onValueChange={setSelectedOption}
            className="flex flex-col gap-4 w-full max-w-md"
          >
            {currentQuestion.options.map((option) => (
              <Label key={option.value} htmlFor={`${currentQuestion.id}-${option.value}`} className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:bg-accent has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary transition-colors">
                <RadioGroupItem value={option.value.toString()} id={`${currentQuestion.id}-${option.value}`} className="h-5 w-5 border-muted-foreground has-[:checked]:border-primary-foreground" />
                <span className="text-lg font-medium">
                  {option.text}
                </span>
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between bg-secondary/30 p-4">
            <Button variant="outline" onClick={handleBack} >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            {isLastQuestion ? (
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button disabled={selectedOption === null}>Finish Assessment</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you ready to submit?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Your results will be analyzed to provide personalized feedback. You can review your answers before submitting.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Review Answers</AlertDialogCancel>
                        <AlertDialogAction onClick={handleFinish}>Submit and See Results</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            ) : (
                <Button onClick={handleNext} disabled={selectedOption === null}>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            )}
        </CardFooter>
      </Card>
    </div>
  );
}
