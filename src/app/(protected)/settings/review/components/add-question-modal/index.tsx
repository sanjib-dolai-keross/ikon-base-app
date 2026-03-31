import React, { useEffect, useState } from "react";

import {
  addReview,
  addReviewQuestions,
  getAllCategories,
  getAllReviewQuestions,
} from "@/ikon/utils/api/applicationReviewService";
import { Card, CardContent } from "@/shadcn/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "ikoncomponents";
import { Form, FormLabel } from "ikoncomponents";
import { RadioGroup, RadioGroupItem } from "@/shadcn/ui/radio-group";
import { useForm } from "react-hook-form";

import { Checkbox } from "ikoncomponents";
import { Button } from "ikoncomponents";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Loading from "./loading";
import FormComboboxInputWithValue from "@/ikon/components/form-fields/combobox-input-value";
import { IconButtonWithTooltip } from "ikoncomponents";
import { Minus, Plus } from "lucide-react";
import FormInput from "@/ikon/components/form-fields/input";
import { QuestionSchema } from "./components/schema";

export default function AddNewQuestionModal({ open, onClose }) {
  const [isLoading, setIsLoading] = useState(false);
  const [allCategories, setAllCategories] = useState([]);
  const [isCreatingNewCategory, setIsCreatingNewCategory] = useState(false);
  const [selectedQuestionType, setSelectedQuestionType] = useState("RATING");

  const form = useForm({
    resolver: zodResolver(QuestionSchema),
    defaultValues: {
      categoryName: "",
      Category: "",
      questionType: "RATING",
      questionText: "",
      rating1: "",
      rating2: "",
      rating3: "",
      rating4: "",
      rating5: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
      option5: "",
    },
  });

  useEffect(() => {
    if (!open) return;

    const loadCategories = async () => {
      setIsLoading(true);
      setIsCreatingNewCategory(false);
      form.reset();

      const res = await getAllCategories();
      if (res.status === "success") setAllCategories(res.text);

      setIsLoading(false);
    };

    loadCategories();
  }, [open]);

  const onSubmit = async (data) => {
    try {
      let options;

      if (data.questionType === "RATING") {
        options = {
          [data.rating1]: 1,
          [data.rating2]: 2,
          [data.rating3]: 3,
          [data.rating4]: 4,
          [data.rating5]: 5,
        };
      }

      if (data.questionType === "MULTIPLE_CHOICE") {
        const list = [
          data.option1,
          data.option2,
          data.option3,
          data.option4,
          data.option5,
        ].filter((o) => o?.trim());
        options = list;
      }

      const payload = {
        questionsText: data.questionText,
        options: options ? JSON.stringify(options) : null,
        questionsType: data.questionType,
        category: isCreatingNewCategory ? data.categoryName : data.Category,
      };

      const res = await addReviewQuestions(payload);

      if (res.status === "success") {
        toast.success("Question added successfully");
        onClose();
      } else {
        toast.error("Something went wrong");
      }
    } catch (err) {
      toast.error("Failed to submit question");
    }
  };

 return (
  <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl w-full max-h-[85vh] flex flex-col bg-background  space-y-4">

      {/* Header */}
      <DialogHeader className="text-center pt-2">
        <DialogTitle className="text-center">Add a Question</DialogTitle>
      </DialogHeader>

      {/* Scrollable form area */}
      <div className="w-full px-4 pt-2 pb-2 overflow-y-auto space-y-6 max-h-[60vh]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {isLoading ? (
              <Loading />
            ) : (
              <>
                {/* Category Selection */}
                <div className="flex gap-2 items-end">
                  {!isCreatingNewCategory ? (
                    <>
                      <div className="flex-1">
                        <FormComboboxInputWithValue
                          formControl={form.control}
                          name="Category"
                          label="Choose a Category"
                          items={allCategories.map((c) => ({
                            value: c,
                            label: c,
                          }))}
                          placeholder="Select Category"
                        />
                      </div>

                      <IconButtonWithTooltip
                        type="button"
                        tooltipContent="Add New Category"
                        onClick={() => setIsCreatingNewCategory(true)}
                      >
                        <Plus />
                      </IconButtonWithTooltip>
                    </>
                  ) : (
                    <>
                      <div className="flex-1">
                        <FormLabel>Category Name</FormLabel>
                        <FormInput
                          name="categoryName"
                          formControl={form.control}
                          placeholder="Enter category name"
                        />
                      </div>

                      <IconButtonWithTooltip
                        type="button"
                        tooltipContent="Choose Existing Category"
                        onClick={() => setIsCreatingNewCategory(false)}
                      >
                        <Minus />
                      </IconButtonWithTooltip>
                    </>
                  )}
                </div>

                {/* Question Type */}
                <FormComboboxInputWithValue
                  formControl={form.control}
                  name="questionType"
                  label="Choose Question Type"
                  items={[
                    { value: "RATING", label: "RATING" },
                    { value: "MULTIPLE_CHOICE", label: "MULTIPLE_CHOICE" },
                    { value: "OPEN_ENDED", label: "OPEN_ENDED" },
                  ]}
                  onChange={(v) => setSelectedQuestionType(v)}
                />

                {/* Question Text */}
                <div>
                  <FormLabel>Question Text</FormLabel>
                  <FormInput
                    name="questionText"
                    formControl={form.control}
                    placeholder="Enter a question"
                  />
                </div>

                {/* Options */}
                {selectedQuestionType === "RATING" && (
                  <div className="space-y-3">
                    <FormLabel>Rating Options</FormLabel>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <FormInput
                        key={i}
                        name={`rating${i}`}
                        formControl={form.control}
                        placeholder={`Enter label for ${i}★`}
                      />
                    ))}
                  </div>
                )}

                {selectedQuestionType === "MULTIPLE_CHOICE" && (
                  <div className="space-y-3">
                    <FormLabel>Choices</FormLabel>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <FormInput
                        key={i}
                        name={`option${i}`}
                        formControl={form.control}
                        placeholder={`Choice ${i}`}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </form>
        </Form>
      </div>

      {/* FIXED FOOTER (Button always visible) */}
          <DialogFooter className="pt-2 border-t border-border px-2">
        <Button
          type="submit"
          className="w-32"
          onClick={form.handleSubmit(onSubmit)}
        >
          Submit
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

}
