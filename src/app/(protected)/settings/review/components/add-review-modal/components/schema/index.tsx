import { z } from "zod";

export const ReviewAnswerSchema = z
  .object({
    questionsId: z.string().uuid(),
    rating: z.number().min(1).max(5).nullable(),
    feedbackText: z.string().nullable(),
    type: z.enum(["RATING", "OPEN_ENDED", "MULTIPLE_CHOICE"]),
  })
  .superRefine((data, ctx) => {
    if (data.type === "RATING" && data.rating === null) {
      ctx.addIssue({
        path: ["rating"],
        code: z.ZodIssueCode.custom,
        message: "Rating is required",
      });
    }

    if (data.type === "OPEN_ENDED") {
      if (!data.feedbackText || data.feedbackText.trim() === "") {
        ctx.addIssue({
          path: ["feedbackText"],
          code: z.ZodIssueCode.custom,
          message: "Answer is required",
        });
      }
    }

    if (data.type === "MULTIPLE_CHOICE") {
      const parsed = (() => {
        try {
          return JSON.parse(data.feedbackText ?? "[]");
        } catch {
          return [];
        }
      })();

      if (!Array.isArray(parsed) || parsed.length === 0) {
        ctx.addIssue({
          path: ["feedbackText"],
          code: z.ZodIssueCode.custom,
          message: "Please select at least one option",
        });
      }
    }
  });

export const ReviewFormSchema = z.record(ReviewAnswerSchema);
export type ReviewFormData = z.infer<typeof ReviewFormSchema>;
