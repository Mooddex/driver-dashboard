"use client";

import { TEditDriverSchema, EditDriverSchema } from "@/lib/validators";
import { toast } from "react-toastify";
import { updateDriverAction } from "@/app/actions/driver";
import { Driver } from "@/types/interfaces";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

export default function EditDriverForm({ driver }: { driver: Driver }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TEditDriverSchema>({
    resolver: zodResolver(EditDriverSchema),
    defaultValues: driver,
  });

  const onSubmit = async (data: TEditDriverSchema) => {
    const res = await updateDriverAction(String(driver.id), data);

    if (res.success) {
      toast.success("driver updated successfully!",
        {
          autoClose: 1000,
          onClose: () => {
            router.push("/dashboard/driver");
          },
        })
    } else {
      console.error(res.error);
      toast.error(res.message || "Something went wrong while updating driver");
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
          className="border p-2 w-full rounded"
        />
        {errors.username && (
          <p className="text-red-500 text-sm">{errors.username.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm">Phone</label>
        <input
          {...register("phone")}
          type="number"
          className="border p-2 w-full rounded"
        />
        {errors.phone && (
          <p className="text-red-500 text-sm">{errors.phone.message}</p>
        )}
      </div>
      <div>
        <label className="block text-sm">State</label>
        <input {...register("state")} className="border p-2 w-full rounded" />
        {errors.state && (
          <p className="text-red-500 text-sm">{errors.state.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm">City</label>
        <input {...register("city")} className="border p-2 w-full rounded" />
        {errors.city && (
          <p className="text-red-500 text-sm">{errors.city.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
      >
        {isSubmitting ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
