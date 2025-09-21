"use server";

import {  TAddRouteSchema, TEditRouteSchema } from "@/lib/validators";

//  Get all routes
export async function fetchRoutes() {
  const res = await fetch("https://api.mockae.com/fakeapi/products");
  if (!res.ok) throw new Error("Failed to load routes");
  return res.json();
}

//  Get product by ID
export async function fetchRouteById(id: string) {
  const res = await fetch(`https://api.mockae.com/fakeapi/products/${id}`);
  if (!res.ok) throw new Error("Failed to load routes");
  return res.json();
}

// Add product
export async function addRouteAction(newRoute: TAddRouteSchema) {
  const res = await fetch("https://api.mockae.com/fakeapi/products", {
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

// Update product
export async function updateRouteAction(
  id: string,
  updatedRoute: TEditRouteSchema
) {
  try {
    const res = await fetch(`https://api.mockae.com/fakeapi/products/${id}`, {
      method: "PUT",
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

//  Delete product
export async function handleDeleteRoute(id: string) {
  const res = await fetch(`https://api.mockae.com/fakeapi/products/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    return { success: false, message: "Failed to delete route" };
  }

  return { success: true };
}
