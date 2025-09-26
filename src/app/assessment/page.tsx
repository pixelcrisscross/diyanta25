"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { quizQuestions, QuizQuestion, QuizOption } from "@/lib/quiz-questions";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";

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
        // Last question, finish assessment
        localStorage.setItem("latestAssessmentResults", JSON.stringify(updatedAnswers));
        router.push("/assessment/results");
      }
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setAnswers(answers.slice(0, -1));
      setSelectedOption(null);
    } else {
        router.back();
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-muted-foreground">
                Question {currentQuestionIndex + 1} of {quizQuestions.length}
            </h2>
          </div>
          <Progress value={progressValue} className="w-full" />
        </CardHeader>
        <CardContent className="min-h-[250px]">
          <CardTitle className="text-2xl font-headline mb-6 text-center">
            {currentQuestion.text}
          </CardTitle>
          <RadioGroup
            value={selectedOption ?? undefined}
            onValueChange={setSelectedOption}
            className="flex flex-col gap-4 items-center"
          >
            {currentQuestion.options.map((option) => (
              <div key={option.value} className="flex items-center w-full max-w-xs">
                <RadioGroupItem value={option.value.toString()} id={`${currentQuestion.id}-${option.value}`} className="h-5 w-5" />
                <Label htmlFor={`${currentQuestion.id}-${option.value}`} className="ml-3 text-lg cursor-pointer">
                  {option.text}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={handleBack} >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          <Button onClick={handleNext} disabled={selectedOption === null}>
            {currentQuestionIndex < quizQuestions.length - 1 ? "Next" : "Finish Assessment"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
