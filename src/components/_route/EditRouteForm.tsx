"use client";

import { toast } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AddRouteSchema, TAddRouteSchema } from "@/lib/validators";
import { Route } from "@/types/interfaces";
import { updateRouteAction } from "@/app/actions/rout";
import { useRouter } from "next/navigation";

interface AddProductFormProps {
  route: Route;
}

export default function AddRouteForm({ route }: AddProductFormProps) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TAddRouteSchema>({
    resolver: zodResolver(AddRouteSchema),
    defaultValues: route,
  });

  const submitHandler = async (data: TAddRouteSchema) => {
    const res = await updateRouteAction(String(route.id), data);
    if (res.success) {
      toast.success("route updated successfully", {
        autoClose: 3000,
        onClick: () => {
          router.push("dashboard/route");
        },
      });
    } else {
      console.error(res.error);
      toast.error(
        res.message || "Something went wrong while updating the route"
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="space-y-4 p-4 border rounded"
    >
      <div>
        <label className="block text-sm">Route</label>
        <input {...register("address")} className="border p-2 w-full rounded" />
        {errors.address && (
          <p className="text-red-500 text-sm">{errors.address.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm">Category</label>
        <input
        
          {...register("username")}
          className="border p-2 w-full rounded"
        />
        {errors.username && (
          <p className="text-red-500 text-sm">{errors.username.message}</p>
        )}
      </div>

     

      
      <button
        type="submit"
        disabled={isSubmitting}
        className={`px-4 py-2 rounded text-white transition-colors ${
          isSubmitting
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700 cursor-pointer"
        }`}
      >
        {isSubmitting ? "Saving..." : "Add route"}
      </button>
    </form>
  );
}
