"use client";
import {
  addReview,
  getAllReviewQuestions,
} from "@/ikon/utils/api/applicationReviewService";
import { Card, CardContent } from "@/shadcn/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shadcn/ui/dialog";
import { Form, FormLabel } from "@/shadcn/ui/form";
import { RadioGroup, RadioGroupItem } from "@/shadcn/ui/radio-group";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { Checkbox } from "@/shadcn/ui/checkbox";
import { Button } from "@/shadcn/ui/button";
import Loading from "./loading";
import {
  ReviewAnswerSchema,
  ReviewFormData,
  ReviewFormSchema,
} from "./components/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
interface Question {
  questionId: string;
  questionsText: string;
  questionsType: "RATING" | "OPEN_ENDED" | "MULTIPLE_CHOICE";
  category: string;
  options: string;
}
export default function AddNewReviewForm({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<ReviewFormData>({
    resolver: zodResolver(ReviewFormSchema),
    defaultValues: {},
  });

  useEffect(() => {
    const getAllQuestionsData = async () => {
      setIsLoading(true);
      const res = await getAllReviewQuestions();
      if (res.status == "success") {
        const defaultValues: ReviewFormData = {};
        res.text.forEach((q) => {
          defaultValues[q.questionId] = {
            questionsId: q.questionId,
            rating: null,
            feedbackText: null,
            type: q.questionsType,
          };
        });
        form.reset(defaultValues);
        setAllQuestions(res.text);
      }
      setIsLoading(false);
    };
    if (open) {
      getAllQuestionsData();
    }
  }, [open]);

  const onSubmit = async (
    data: Record<string, z.infer<typeof ReviewAnswerSchema>>
  ) => {
    const transformedData = Object.values(data).map((entry) => {
      return {
        ...entry,
      };
    });

    console.log("Final Submission data:", transformedData);
    const res = await addReview(transformedData);
    if (res.status == "success") {
      toast.success("Thanks for sharing your feedback !");
      onClose();
    } else {
      toast.error(
        "There was some error in saving your feedback. Please try again later"
      );
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent
          className="max-w-5xl"
          onInteractOutside={(e) => {
            e.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle>Add A Review</DialogTitle>
          </DialogHeader>
          <Card>
            <CardContent className="space-y-4 h-[50vh] overflow-y-auto p-4">
              <Form {...form}>
                <form
                  className="gap-4 grid"
                  onSubmit={form.handleSubmit(onSubmit)}
                >
                  {isLoading ? (
                    <div className="space-y-4 h-[50vh] overflow-y-auto p-4">
                      <Loading />
                    </div>
                  ) : (
                    allQuestions.map(
                      (eachQuestion: Question, index: number) => {
                        const field = form.watch(eachQuestion.questionId);
                        const questionKey = eachQuestion.questionId;
                        const parsedOptions = JSON.parse(
                          eachQuestion.options || "[]"
                        );

                        return (
                          <div key={questionKey} className="space-y-2">
                            <div className="grid">
                              <FormLabel className="p-2 text-primary">
                                Question {index + 1}
                              </FormLabel>
                              <FormLabel className="p-2">
                                {eachQuestion.questionsText}
                              </FormLabel>
                            </div>

                            {eachQuestion.questionsType === "RATING" ? (
                              <>
                                <RadioGroup className="flex gap-4 p-2">
                                  {Object.entries(parsedOptions).map(
                                    ([label, value]) => (
                                      <FormLabel
                                        key={label}
                                        className="flex items-center gap-2 cursor-pointer"
                                      >
                                        <RadioGroupItem
                                          value={String(value)}
                                          checked={field?.rating === value}
                                          onClick={() => {
                                            form.setValue(questionKey, {
                                              questionsId: questionKey,
                                              rating: value,
                                              feedbackText: null,
                                              type: "RATING",
                                            });
                                            form.trigger(questionKey);
                                          }}
                                        />
                                        <span>{label}</span>
                                      </FormLabel>
                                    )
                                  )}
                                </RadioGroup>
                                {form.formState.errors[questionKey]?.rating && (
                                  <p className="text-red-500 text-sm">
                                    {
                                      form.formState.errors[questionKey]?.rating
                                        ?.message
                                    }
                                  </p>
                                )}
                              </>
                            ) : eachQuestion.questionsType ===
                              "MULTIPLE_CHOICE" ? (
                              <>
                                <div className="flex flex-wrap gap-3 p-2">
                                  {parsedOptions.map((option: string) => {
                                    const selected: string[] =
                                      field?.feedbackText
                                        ? JSON.parse(field.feedbackText)
                                        : [];
                                    const isChecked = selected.includes(option);

                                    return (
                                      <FormLabel
                                        key={option}
                                        className="flex items-center gap-2 cursor-pointer"
                                      >
                                        <Checkbox
                                          checked={isChecked}
                                          onCheckedChange={(checked) => {
                                            const updated = checked
                                              ? [...selected, option]
                                              : selected.filter(
                                                  (o) => o !== option
                                                );

                                            form.setValue(
                                              questionKey,
                                              {
                                                questionsId: questionKey,
                                                rating: null,
                                                feedbackText:
                                                  JSON.stringify(updated),
                                                type: "MULTIPLE_CHOICE",
                                              },
                                              { shouldValidate: true }
                                            );
                                            form.trigger(questionKey);
                                          }}
                                        />
                                        <span>{option}</span>
                                      </FormLabel>
                                    );
                                  })}
                                </div>
                                {form.formState.errors[questionKey]
                                  ?.feedbackText && (
                                  <p className="text-red-500 text-sm">
                                    {
                                      form.formState.errors[questionKey]
                                        ?.feedbackText?.message
                                    }
                                  </p>
                                )}
                              </>
                            ) : eachQuestion.questionsType === "OPEN_ENDED" ? (
                              <>
                                <textarea
                                  className="w-full border rounded-md p-2"
                                  placeholder="Your answer"
                                  value={field?.feedbackText || ""}
                                  onChange={(e) => {
                                    form.setValue(questionKey, {
                                      questionsId: questionKey,
                                      rating: null,
                                      feedbackText: e.target.value,
                                      type: "OPEN_ENDED",
                                    });
                                    form.trigger(questionKey);
                                  }}
                                />
                                {form.formState.errors[questionKey]
                                  ?.feedbackText && (
                                  <p className="text-red-500 text-sm">
                                    {
                                      form.formState.errors[questionKey]
                                        ?.feedbackText?.message
                                    }
                                  </p>
                                )}
                              </>
                            ) : (
                              <div className="text-red-500">
                                Unknown question type
                              </div>
                            )}
                          </div>
                        );
                      }
                    )
                  )}
                  <Button type="submit" className="w-24">
                    Submit
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <DialogFooter>{/* <Button>Submit</Button> */}</DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
