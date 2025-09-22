"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { toast } from "react-toastify";
import { deleteDriverAction } from "@/app/actions/driver";
import { Driver } from "@/types/interfaces";



export const columns: ColumnDef<Driver>[] = [
  { accessorKey: "id",  
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          ID
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    }, },
  { accessorKey: "username", 
      header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Driver
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
   },
  {
    accessorKey: "phone",
    header: "Phone",
  },
  { accessorKey: "city", header: "City" },
  {
    id: "actions",
    cell: ({ row }) => {
      const driver = row.original;

      const handleDeleteClick = (id: string) => {
        toast.info(
          ({ closeToast }) => (
            <div>
              <p>Are you sure you want to delete {driver.username} ?</p>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={async () => {
                    const res = await deleteDriverAction(id);

                    if (res.success) {
                      toast.success("Driver deleted successfully", {
                        autoClose: 3000,
                      });
                    } else {
                      toast.error(res.message, { autoClose: 3000 });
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
            <Link href={`driver/edit/${driver.id}`}>
              <DropdownMenuItem>Edit</DropdownMenuItem>
            </Link>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => handleDeleteClick(String(driver.id))}
              className="text-red-600 flex items-center gap-2 cursor-pointer"
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
