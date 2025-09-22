import { fetchDriverById } from "@/app/actions/driver";
import EditDriverForm from "@/components/_driver/EditDriverForm";

interface editDriverProps {
  params: Promise<{ id: string }>;
}

export default async function EditDriverPage({ params }: editDriverProps) {
  const { id } = await params;
  const driver = await fetchDriverById(id);

  if (!driver) {
    return <div>No Drivers Found</div>;
  }

  return <EditDriverForm driver={driver} />;
}
