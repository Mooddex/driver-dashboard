"use server";

import { TAddRouteSchema, TEditRouteSchema } from "@/lib/validators";

const ROUTE_PLACEHOLDER = process.env.URL_PLACEHOLDER!;

// Get all routes
export async function fetchRoutes() {
  const res = await fetch(ROUTE_PLACEHOLDER, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load routes");
  return res.json();
}

// Get route by ID
export async function fetchRouteById(id: string) {
  const res = await fetch(`${ROUTE_PLACEHOLDER}/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load route");
  return res.json();
}

// Add route
export async function addRouteAction(newRoute: TAddRouteSchema) {
  const res = await fetch(ROUTE_PLACEHOLDER, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newRoute),
  });

  if (!res.ok) {
    return { success: false, message: "Failed to create route" };
  }

  const data = await res.json();
  return { success: true, data };
}

// Update route
export async function updateRouteAction(
  id: string,
  updatedRoute: TEditRouteSchema
) {
  try {
    const res = await fetch(`${ROUTE_PLACEHOLDER}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedRoute),
    });

    if (!res.ok) {
      return { success: false, message: "Failed to update route" };
    }

    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    console.error("Update route error:", error);
    return { success: false, message: "Network error occurred", error };
  }
}

// Delete route
export async function handleDeleteRoute(id: string) {
  const res = await fetch(`${ROUTE_PLACEHOLDER}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    return { success: false, message: "Failed to delete route" };
  }

  return { success: true };
}
