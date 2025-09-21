"use client";

import { TAddDriverSchema, AddDriverSchema } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";

import { toast } from "react-toastify";
import { addDriverAction } from "@/app/actions/driver";

export default function AddDriverForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TAddDriverSchema>({
    resolver: zodResolver(AddDriverSchema),
  });

 const onSubmit = async (data: TAddDriverSchema) => {
  try {
    await addDriverAction(data);
    toast.success("Driver added successfully!");
  } catch (err) {
    console.log(err)
    toast.error("Something went wrong while adding Driver");
  }
};

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 p-4 border rounded"
    >
      <div>
        <label className="block text-sm">Name</label>
        <input
          {...register("username")}
          placeholder="Name"
          className="border p-2 w-full rounded"
        />
        {errors.username && (
          <p className="text-red-500 text-sm">{errors.username.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm">Email</label>
        <input
         {...register("email")}
          type="email"
          placeholder="Email"
          className="border p-2 w-full rounded"
        />
         {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm">Phone</label>
        <input
         {...register("phone")}
          placeholder="Phone Number"
          className="border p-2 w-full rounded"
        />
        {errors.phone && (
          <p className="text-red-500 text-sm">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm">Country</label>
        <input
         {...register("country")}
          name="country"
          placeholder="Country"
          className="border p-2 w-full rounded"
        />
        {errors.country && (
          <p className="text-red-500 text-sm">{errors.country.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm">City</label>
        <input
         {...register("city")}
          placeholder="City"
          className="border p-2 w-full rounded"
        />
         {errors.city && (
          <p className="text-red-500 text-sm">{errors.city.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {isSubmitting ? "Saving..." : "Add Client"}
      </button>
    </form>
  );
}
