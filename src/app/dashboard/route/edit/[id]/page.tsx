import EditRouteForm from "@/components/_route/EditRouteForm";
import { fetchRouteById } from "@/app/actions/rout";

interface EditingRouteProps {
  params: Promise<{ id: string }>;
}

export default async function EditingRoutePage({
  params,
}: EditingRouteProps) {
  const { id } = await params;

  const route = await fetchRouteById(id);

  if (!route) {
    return <div className="p-6">route not found</div>;
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Edit route</h1>
      <EditRouteForm route={route} />
    </div>
  );
}
