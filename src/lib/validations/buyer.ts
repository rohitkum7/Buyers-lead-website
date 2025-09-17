import { z } from "zod";
import { BHK, Timeline, Source } from "@prisma/client";

// Enums
export const CitySchema = z.enum([
  "Chandigarh",
  "Mohali",
  "Zirakpur",
  "Panchkula",
  "Other",
]);
export const PropertyTypeSchema = z.enum([
  "Apartment",
  "Villa",
  "Plot",
  "Office",
  "Retail",
]);

export const PurposeSchema = z.enum(["Buy", "Rent"]);

export const StatusSchema = z.enum([
  "New",
  "Qualified",
  "Contacted",
  "Visited",
  "Negotiation",
  "Converted",
  "Dropped",
]);

// ✅ Fix: use nativeEnum for Timeline
export const TimelineSchema = z.nativeEnum(Timeline);

// BHK
// export const BHKSchema = z
//   .enum(["1", "2", "3", "4", "Studio"])
//   .transform((val): BHK => {
//     const map: Record<string, BHK> = {
//       "1": BHK.One,
//       "2": BHK.Two,
//       "3": BHK.Three,
//       "4": BHK.Four,
//       Studio: BHK.Studio,
//     };
//     return map[val];
//   });

export const BHKSchema = z.enum(["1", "2", "3", "4", "Studio"]);

// Source
export const SourceSchema = z
  .enum(["Website", "Referral", "Walk-in", "Call", "Other"])
  .transform((val): Source => {
    const map: Record<string, Source> = {
      Website: Source.Website,
      Referral: Source.Referral,
      "Walk-in": Source.WalkIn,
      Call: Source.Call,
      Other: Source.Other,
    };
    return map[val];
  });

// Create Buyer Schema
export const CreateBuyerSchema = z
  .object({
    fullName: z.string().min(2).max(80),
    email: z.string().email().optional().or(z.literal("")),
    phone: z.string().regex(/^\d{10,15}$/),
    city: CitySchema,
    propertyType: PropertyTypeSchema,
    bhk: BHKSchema.optional(),
    purpose: PurposeSchema,
    budgetMin: z.number().int().positive().optional(),
    budgetMax: z.number().int().positive().optional(),
    timeline: TimelineSchema,
    source: SourceSchema,
    notes: z.string().max(1000).optional(),
    tags: z.array(z.string()).default([]),
  })
  .refine(
    (data) => {
      if (["Apartment", "Villa"].includes(data.propertyType)) {
        return data.bhk !== undefined;
      }
      return true;
    },
    { message: "BHK required for Apartment/Villa", path: ["bhk"] }
  )
  .refine(
    (data) => {
      if (data.budgetMin && data.budgetMax) {
        return data.budgetMax >= data.budgetMin;
      }
      return true;
    },
    { message: "Max budget must be >= min budget", path: ["budgetMax"] }
  );

// Update Buyer Schema
export const UpdateBuyerSchema = CreateBuyerSchema.partial().extend({
  id: z.string().uuid(),
  status: StatusSchema.optional(),
  // ✅ Fix: include updatedAt for concurrency check
  updatedAt: z.string().datetime().optional(),
});

// Types
export type CreateBuyerInput = z.infer<typeof CreateBuyerSchema>;
export type UpdateBuyerInput = z.infer<typeof UpdateBuyerSchema>;
