import { z } from "zod";

export const ReviewSchema = z.object({
  rating: z.string().min(1, "Rating is required"),
  reviewTitle: z.string().min(1, "Review title is required"),
  reviewDescription: z.string().min(1, "Review description is required"),
});
