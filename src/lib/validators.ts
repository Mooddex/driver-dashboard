import * as z from "zod";

//  Base schema for fields
const DriverBaseSchema = z.object({
  username: z
    .string()
    .min(2, "At least Two Characters")
    .endsWith("@", "Username Must End With (@)"),
  email: z.string().email(),
  phone: z.string().min(4, "Must At Least Be 4 Numbers"),
  country: z.string().max(3),
  city: z.string(),
});

// Add schema (no id)
export const AddDriverSchema = DriverBaseSchema;
export type TAddDriverSchema = z.infer<typeof AddDriverSchema>;

// Edit schema (id required)
export const EditDriverSchema = DriverBaseSchema.extend({
});
export type TEditDriverSchema = z.infer<typeof EditDriverSchema>;

//product
const RouteBaseSchema = z.object({
  name: z.string().min(1, "Name is required"),
  category: z.string().min(1, "Category is required"),
  price: z.number().nonnegative("Price cannot be negative"),
  stock: z.number().int().nonnegative("Stock cannot be negative"),

});

// Add schema (no id)
export const AddRouteSchema = RouteBaseSchema;
export type TAddRouteSchema = z.infer<typeof AddRouteSchema>;

// Edit schema (id required)
export const EditRouteSchema = RouteBaseSchema;

export type TEditRouteSchema = z.infer<typeof EditRouteSchema>;



