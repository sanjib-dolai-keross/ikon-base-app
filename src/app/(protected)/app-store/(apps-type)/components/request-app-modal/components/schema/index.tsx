// schemas/appFormSchema.ts
import { z } from "zod";

export const AppFormDataSchema = z.object({
  appName: z.string().min(1, { message: "Name is required." }).trim(),
  appVersion: z.string().optional(),
  appCategory: z.string().min(1, "App category is required"),
  appStatus: z.string().optional(),
  accessibility: z.string().optional(),
  appOwner: z.string().optional(),
  appDescription: z.string().min(1, "App description is required"),
  appScope: z.string().optional(),
  appCurrency: z.string().min(1, "Currency is required"),
  expectedBudget: z.number().optional(),
  expectedStartDate: z.date(),
  expectedEndDate: z.date(),
  appLogo: z.any().optional(),
  appIcon: z.any().optional(),
});

// export const AppFormDataSchema = z.object({
//   appName: z.string().min(1, { message: "Name is required." }).trim(),
//   appVersion: z.string().optional(),
//   appCategory: z.string().min(1, "App category is required"),
//   appStatus: z.string().optional(),
//   accessibility: z.string().optional(),
//   appOwner: z.string().optional(),
//   appDescription: z.string().min(1, "App description is required"),
//   appScope: z.string().min(1, "App scope is required"),
//   appCurrency: z.string().min(1, "Currency is required"),
//   expectedBudget: z.number().optional(),
//   expectedStartDate: z.date({
//     required_error: "An expected start date is required.",
//   }),
//   expectedEndDate: z.date({
//     required_error: "An expected end date is required.",
//   }),
//   appLogo: z.any().optional(),
//   appIcon: z.any().optional(),
// });
export type AppFormData = z.infer<typeof AppFormDataSchema>;
