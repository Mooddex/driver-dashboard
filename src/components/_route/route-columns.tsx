"use client";

import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Pencil, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { route } from "@/types/interfaces";
import { handleDeleteRoute } from "@/app/actions/rout";
import { toast } from "react-toastify";

export const columns: ColumnDef<route>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "category", header: "Category" },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ getValue }) => {
      const price = getValue<number>();
      return `$${price.toFixed(2)}`;
    },
  },
  { accessorKey: "stock", header: "Stock" },
  { accessorKey: "rating.rate", header: "Rating" },
  {
    id: "actions",
    cell: ({ row }) => {
      const route = row.original;

      const handleDeleteClick = () => {
        toast.info(
          ({ closeToast }) => (
            <div>
              <p>
                Are you sure you want to delete{" "}
                <span className="font-semibold">`{route.name}`</span>?
              </p>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={async () => {
                    const success = await handleDeleteRoute(
                      String(route.id)
                    );

                    if (success) {
                      toast.success("route deleted successfully ", {
                        autoClose: 3000,
                      });
                    } else {
                      toast.error("Failed to delete route ", {
                        autoClose: 3000,
                      });
                    }

                    closeToast?.();
                  }}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Yes
                </button>
                <button
                  onClick={closeToast}
                  className="bg-gray-300 text-black px-2 py-1 rounded"
                >
                  No
                </button>
              </div>
            </div>
          ),
          { autoClose: false }
        );
      };

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0 cursor-pointer">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <Link href={`product/edit/${route.id}`}>
              <DropdownMenuItem className="flex items-center gap-2">
                <Pencil className="h-4 w-4" /> Edit
              </DropdownMenuItem>
            </Link>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-red-600 flex items-center gap-2 cursor-pointer"
              onClick={handleDeleteClick}
            >
              <Trash className="h-4 w-4" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
