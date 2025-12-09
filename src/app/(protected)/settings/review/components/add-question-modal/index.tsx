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
} from "@/shadcn/ui/dialog";
import { Form, FormLabel } from "@/shadcn/ui/form";
import { RadioGroup, RadioGroupItem } from "@/shadcn/ui/radio-group";
import { useForm } from "react-hook-form";

import { Checkbox } from "@/shadcn/ui/checkbox";
import { Button } from "@/shadcn/ui/button";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Loading from "./loading";
import FormComboboxInputWithValue from "@/ikon/components/form-fields/combobox-input-value";
import { IconButtonWithTooltip } from "@/ikon/components/buttons";
import { Minus, Plus } from "lucide-react";
import FormInput from "@/ikon/components/form-fields/input";
import { QuestionSchema } from "./components/schema";

export default function AddNewQuestionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [allCategories, setAllCategories] = useState([]);
  const [isCreatingNewCategory, setIsCreatingNewCategory] = useState(false);

  const [selectedQuestionType, setSelectedQuestionType] = useState("RATING");
  useEffect(() => {
    const getAllCategoriesData = async () => {
      setIsLoading(true);
      setIsCreatingNewCategory(false);
      form.reset();
      const res = await getAllCategories();
      if (res.status == "success") {
        setAllCategories(res.text);
        console.log(res.text);
      }
      setIsLoading(false);
    };
    if (open) {
      getAllCategoriesData();
    }
  }, [open]);
  const form = useForm<z.infer<typeof QuestionSchema>>({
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

  const onSubmit = async (data: z.infer<typeof QuestionSchema>) => {
    try {
      let options: any;

      if (data.questionType === "RATING") {
        options = {
          [data.rating1!]: 1,
          [data.rating2!]: 2,
          [data.rating3!]: 3,
          [data.rating4!]: 4,
          [data.rating5!]: 5,
        };
      }

      if (data.questionType === "MULTIPLE_CHOICE") {
        const values = [
          data.option1,
          data.option2,
          data.option3,
          data.option4,
          data.option5,
        ].filter((opt) => opt && opt.trim().length > 0);

        options = values;
      }

      const payload = {
        questionsText: data.questionText,
        options: options ? JSON.stringify(options) : null,
        questionsType: data.questionType,
        category: isCreatingNewCategory ? data.categoryName : data.Category,
      };

      console.log("Sending to backend:", payload);

      const res = await addReviewQuestions(payload);
      if (res?.status === "success") {
        toast.success("Question added successfully");
        onClose();
      } else {
        toast.error("Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit question");
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent
          className="max-w-5xl  max-h-[90vh] "
          onInteractOutside={(e) => {
            e.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle>Add A Question</DialogTitle>
          </DialogHeader>
          <Card>
            <CardContent className="space-y-4 overflow-y-auto p-4">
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
                    <>
                      <div className="flex gap-2 items-end">
                        {!isCreatingNewCategory ? (
                          <>
                            <div className="flex-1">
                              <FormComboboxInputWithValue
                                formControl={form.control}
                                name="Category"
                                label="Choose a Category"
                                items={allCategories.map((item) => ({
                                  value: item,
                                  label: item,
                                }))}
                                placeholder="Select Category"
                              />
                            </div>
                            <IconButtonWithTooltip
                              type="button"
                              tooltipContent="Add a new Category"
                              onClick={() => setIsCreatingNewCategory(true)}
                            >
                              <Plus />
                            </IconButtonWithTooltip>
                          </>
                        ) : (
                          <>
                            <div className="flex-1 grid gap-4">
                              <FormLabel>Category Name</FormLabel>
                              <FormInput
                                name="categoryName"
                                formControl={form.control}
                                placeholder="Enter a new category"
                              />
                            </div>
                            <IconButtonWithTooltip
                              type="button"
                              tooltipContent="Choose from existing categories"
                              onClick={() => setIsCreatingNewCategory(false)}
                            >
                              <Minus />
                            </IconButtonWithTooltip>
                          </>
                        )}
                      </div>

                      <FormComboboxInputWithValue
                        formControl={form.control}
                        name="questionType"
                        label="Choose a Question Type"
                        items={["RATING", "MULTIPLE_CHOICE", "OPEN_ENDED"].map(
                          (item) => ({
                            value: item,
                            label: item,
                          })
                        )}
                        placeholder="Select Question Type"
                        onChange={(value) => {
                          setSelectedQuestionType(value);
                        }}
                      />
                      <>
                        {selectedQuestionType === "RATING" && (
                          <>
                            <FormLabel>Question Text</FormLabel>
                            <FormInput
                              name="questionText"
                              formControl={form.control}
                              placeholder="Enter a question"
                            />

                            <div className="flex flex-col gap-3 mt-4">
                              <FormLabel>Options</FormLabel>

                              {[1, 2, 3, 4, 5].map((rating) => (
                                <div key={rating} className="">
                                  {/* <FormLabel>{rating}★ Ratings</FormLabel> */}
                                  <FormInput
                                    name={`rating${rating}`}
                                    formControl={form.control}
                                    placeholder={`Enter label for  ${rating}★ Ratings`}
                                  />
                                </div>
                              ))}
                            </div>
                          </>
                        )}

                        {selectedQuestionType === "MULTIPLE_CHOICE" && (
                          <>
                            <FormLabel>Question Text</FormLabel>
                            <FormInput
                              name="questionText"
                              formControl={form.control}
                              placeholder="Enter a question"
                            />
                            <div className="flex flex-col gap-3 mt-4">
                              <FormLabel>Options</FormLabel>
                              {[1, 2, 3, 4, 5].map((option) => (
                                <FormInput
                                  key={option}
                                  name={`option${option}`}
                                  formControl={form.control}
                                  placeholder={`Enter choice ${option}`}
                                />
                              ))}
                            </div>
                          </>
                        )}

                        {selectedQuestionType === "OPEN_ENDED" && (
                          <>
                            <FormLabel>Question Text</FormLabel>
                            <FormInput
                              name="questionText"
                              formControl={form.control}
                              placeholder="Enter a question"
                            />
                          </>
                        )}
                      </>
                    </>
                  )}
                  <Button type="submit" className="w-24">
                    Submit
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <DialogFooter></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
