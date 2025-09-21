import { Package } from "lucide-react";
import ActionButton from "./ActionButton";

export default function AddProductButton() {
    return(
        <ActionButton
            actionName="Add New Route"
            description="Create new Route entry"
            link="/dashboard/route/new"
            icon={Package}
            style="flex items-center gap-3 p-4 dark:bg-gray-800 rounded-lg bg-green-50 text-green-600 hover:scale-105 transition cursor-pointer"
          />
    )
}