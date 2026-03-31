"use client";
import {
  addReview,
  getAllReviewQuestions,
} from "@/ikon/utils/api/applicationReviewService";
import { Card, CardContent } from "ikoncomponents";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "ikoncomponents";

import { Form, FormLabel } from "ikoncomponents";
import { RadioGroup, RadioGroupItem } from "ikoncomponents";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { Checkbox } from "ikoncomponents";
import { Button } from "ikoncomponents";
import Loading from "./loading";
import {
  ReviewAnswerSchema,
  ReviewFormData,
  ReviewFormSchema,
} from "./components/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

export default function AddNewReviewForm({ open, onClose }) {
  const [allQuestions, setAllQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ReviewFormData>({
    resolver: zodResolver(ReviewFormSchema),
    defaultValues: {},
  });

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      const res = await getAllReviewQuestions();

      if (res.status === "success") {
        const defaults = {};

        res.text.forEach((q) => {
          defaults[q.questionId] = {
            questionsId: q.questionId,
            rating: null,
            feedbackText: null,
            type: q.questionsType,
          };
        });

        form.reset(defaults);
        setAllQuestions(res.text);
      }

      setIsLoading(false);
    };

    if (open) load();
  }, [open]);

  const onSubmit = async (data) => {
    const transformed = Object.values(data);

    const res = await addReview(transformed);
    if (res.status === "success") {
      toast.success("Thanks for sharing your feedback!");
      onClose();
    } else {
      toast.error("Error saving feedback. Please try again.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
           <DialogContent className="max-w-3xl w-full max-h-[85vh] flex flex-col bg-background  space-y-4"
     
        onInteractOutside={(e) => e.preventDefault()}
      >
        {/* Consistent Header */}
        <DialogHeader className="text-center pt-3 pb-1">
          <DialogTitle className="text-lg text-center">Add a Review</DialogTitle>
        </DialogHeader>

        {/* Consistent Body Spacing */}
        <div className="px-4 pt-2 pb-1">
        <Card className="border-none shadow-none">
  <CardContent className="p-0 ">
    <Form {...form}>
      <form
        id="review-form"
        className="space-y-6 h-[50vh] overflow-y-auto px-1"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        {isLoading ? (
          <Loading />
        ) : (
          allQuestions.map((q, index) => { /* SAME AS BEFORE */ })
        )}
      </form>
    </Form>
  </CardContent>
</Card>

{/* Footer matches the style of your other IKON modals */}
          <DialogFooter className="pt-2 border-t border-border px-2">
  <Button type="submit" form="review-form" className="w-32">
    Submit
  </Button>
</DialogFooter>

        </div>

        {/* Consistent Empty Footer */}
        <DialogFooter className="pb-2"></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
