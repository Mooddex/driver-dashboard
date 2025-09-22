"use client";

import { TAddRouteSchema, AddRouteSchema } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { addRouteAction } from "@/app/actions/rout";

export default function AddProductForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TAddRouteSchema>({
    resolver: zodResolver(AddRouteSchema),
  });

  const onSubmit = async (data: TAddRouteSchema) => {
    try {
      await addRouteAction(data);
      toast.success("Route added successfully!");
    } catch (err) {
      console.log(err)
      toast.error("Something went wrong while adding the Route");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4 border rounded">
      <div>
        <label className="block text-sm">Adress</label>
        <input
          {...register("address")}
          placeholder="Adress"
          className="border p-2 w-full rounded"
        />
        {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
      </div>

      <div>
        <label className="block text-sm">Category</label>
        <input
          {...register("username")}
          placeholder="Category"
          className="border p-2 w-full rounded"
        />
        {errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
      </div>

   

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        {isSubmitting ? "Saving..." : "Add Route"}
      </button>
    </form>
  );
}
