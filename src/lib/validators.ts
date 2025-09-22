import * as z from "zod";

//  Base schema for fields
const DriverBaseSchema = z.object({
  username: z
    .string()
    .min(2, "At least Two Characters")
    .endsWith("@", "Username Must End With (@)"),
  phone: z.string().min(4, "Must At Least Be 4 Numbers"),
  state: z.string().max(3).toUpperCase(),
  city: z.string(),
});

// Add schema (no id)
export const AddDriverSchema = DriverBaseSchema;
export type TAddDriverSchema = z.infer<typeof AddDriverSchema>;

// Edit schema (id required)
export const EditDriverSchema = DriverBaseSchema.extend({
});
export type TEditDriverSchema = z.infer<typeof EditDriverSchema>;

//route
const RouteBaseSchema = z.object({
  address: z.string().min(1, "Address is required"),
  username: z.string().min(1, "username is required"),
  
});

// Add schema (no id)
export const AddRouteSchema = RouteBaseSchema;
export type TAddRouteSchema = z.infer<typeof AddRouteSchema>;

// Edit schema (id required)
export const EditRouteSchema = RouteBaseSchema;

export type TEditRouteSchema = z.infer<typeof EditRouteSchema>;



