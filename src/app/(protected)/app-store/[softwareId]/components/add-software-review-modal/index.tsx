import React, { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "ikoncomponents";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReviewSchema } from "./components/schema";
import { z } from "zod";
import { Form, FormLabel } from "@/shadcn/ui/form";
import { RadioGroup, RadioGroupItem } from "ikoncomponents";
import FormTextarea from "@/ikon/components/form-fields/textarea";
import { Button } from "ikoncomponents";
export default function AddSoftwareReviewModal({
  open,
  onClose,
  softwareId,
  softwareName,
}: {
  open: boolean;
  onClose: ({}) => void;
  softwareId: string;
  softwareName: string;
}) {
  const form = useForm<z.infer<typeof ReviewSchema>>({
    resolver: zodResolver(ReviewSchema),
    defaultValues: {
      rating: 0,
      reviewTitle: "",
      reviewDescription: "",
    },
  });
  useEffect(() => {
    if (open) {
      form.reset();
    }
  }, [open]);

  const onSubmit = async (data: z.infer<typeof ReviewSchema>) => {
    onClose(data);
  };

  const getFeedbackMessage = (rating: string | undefined) => {
    const numericRating = parseInt(rating || "", 10);
    if (!numericRating) return null;

    if (numericRating <= 3) {
      return "We're sorry for the inconvenience. Please help us improve by elaborating on the issue.";
    } else if (numericRating >= 4) {
      return "Thanks for your rating! We'd love to hear what you liked about us.";
    }
    return null;
  };

  const selectedRating = form.watch("rating");

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
              <DialogContent className="max-w-3xl w-full max-h-[85vh] flex flex-col bg-background  space-y-4">
        
          <DialogHeader className="text-center pt-1">
            <DialogTitle className="text-center">
              Add a Review for {softwareName}
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto px-4 space-y-6">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <div>
                  <FormLabel>Rating</FormLabel>
                  <div className="space-y-2">
                    <RadioGroup
                      onValueChange={(value) =>
                        form.setValue("rating", value, {
                          shouldValidate: true,
                        })
                      }
                      value={form.watch("rating")?.toString() ?? ""}
                      className="flex gap-4"
                    >
                      {[1, 2, 3, 4, 5].map((value) => (
                        <div key={value} className="flex items-center gap-2">
                          <RadioGroupItem
                            value={value.toString()}
                            id={`rate-${value}`}
                          />
                          <FormLabel htmlFor={`rate-${value}`}>
                            {value}★
                          </FormLabel>
                        </div>
                      ))}
                    </RadioGroup>

                    {/* Show error if any */}
                    {form.formState.errors.rating && (
                      <p className="text-[0.8rem] font-medium text-destructive">
                        {form.formState.errors.rating.message}
                      </p>
                    )}
                  </div>
                </div>
                {/* Feedback message */}
                {getFeedbackMessage(selectedRating) && (
                  <div className="text-sm text-muted-foreground italic mb-2">
                    {getFeedbackMessage(selectedRating)}
                  </div>
                )}

                <div>
                  <FormLabel>Review Title *</FormLabel>
                  <FormTextarea
                    name="reviewTitle"
                    placeholder="Enter a title for your review"
                    formControl={form.control}
                  />
                </div>

                <div>
                  <FormLabel>Review Description *</FormLabel>

                  <FormTextarea
                    name="reviewDescription"
                    placeholder="Write your detailed feedback"
                    rows={6}
                    formControl={form.control}
                  />
                </div>
          <DialogFooter className="pt-2 border-t border-border px-2">

                <Button type="submit">Submit Review</Button>
          </DialogFooter>
              </form>
            </Form>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
