"use server";

import { TAddDriverSchema, TEditDriverSchema } from "@/lib/validators";

const DRIVER_API = process.env.URL_PLACEHOLDER!; 

// Get all drivers
export async function fetchDrivers() {
  const res = await fetch(DRIVER_API, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load drivers");
  console.log("drivers fetched");
  return res.json();
}

// Get driver by ID
export async function fetchDriverById(id: string) {
  const res = await fetch(`${DRIVER_API}/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load driver");
  return res.json();
}

// Add driver
export async function addDriverAction(newDriver: TAddDriverSchema) {
  const res = await fetch(DRIVER_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newDriver),
  });

  if (!res.ok) {
    return { success: false, message: "Failed to create driver" };
  }

  const data = await res.json();
  return { success: true, data };
}

// Update driver
export async function updateDriverAction(id: string, updatedDriver: TEditDriverSchema) {
  try {
    const res = await fetch(`${DRIVER_API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedDriver),
    });

    if (!res.ok) {
      return { success: false, message: "Failed to update driver" };
    }

    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    console.error("Update driver error:", error);
    return { success: false, message: "Network error occurred", error };
  }
}

// Delete driver
export async function deleteDriverAction(id: string) {
  const res = await fetch(`${DRIVER_API}/${id}`, { method: "DELETE" });

  if (!res.ok) {
    return { success: false, message: "Failed to delete driver" };
  }

  return { success: true };
}
