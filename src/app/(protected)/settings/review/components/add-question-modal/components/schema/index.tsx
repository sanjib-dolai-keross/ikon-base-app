import { z } from "zod";

export const QuestionSchema = z
  .object({
    categoryName: z.string().optional(),
    Category: z.string().optional(),
    questionType: z.enum(["RATING", "MULTIPLE_CHOICE", "OPEN_ENDED"]),
    questionText: z.string().min(1, "Question text is required"),
    rating1: z.string().optional(),
    rating2: z.string().optional(),
    rating3: z.string().optional(),
    rating4: z.string().optional(),
    rating5: z.string().optional(),
    option1: z.string().optional(),
    option2: z.string().optional(),
    option3: z.string().optional(),
    option4: z.string().optional(),
    option5: z.string().optional(),
  })
  .refine(
    (data) => {
      return (
        (data.Category && data.Category.trim() !== "") ||
        (data.categoryName && data.categoryName.trim() !== "")
      );
    },
    {
      message: "Please select or enter a category",
      path: ["Category"], // This will show the error near the dropdown
    }
  )
  .superRefine((data, ctx) => {
    if (data.questionType === "RATING") {
      const ratings = [
        data.rating1,
        data.rating2,
        data.rating3,
        data.rating4,
        data.rating5,
      ];
      if (ratings.some((r) => !r || r.trim() === "")) {
        ctx.addIssue({
          code: "custom",
          message: "All 5 rating labels are required",
          path: ["rating1"], // can point to the first one
        });
      }
    }

    if (data.questionType === "MULTIPLE_CHOICE") {
      const options = [
        data.option1,
        data.option2,
        data.option3,
        data.option4,
        data.option5,
      ];
      if (options.some((o) => !o || o.trim() === "")) {
        ctx.addIssue({
          code: "custom",
          message: "All 5 multiple-choice options are required",
          path: ["option1"],
        });
      }
    }
  });
