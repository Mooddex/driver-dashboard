"use server";

import { TAddDriverSchema, TEditDriverSchema } from "@/lib/validators";

// Get all drivers
export async function fetchDrivers() {
  const res = await fetch("https://api.mockae.com/fakeapi/users");
  if (!res.ok) throw new Error("Failed to load clients");
  return res.json();
}

// Get client by ID
export async function fetchDriverById(id: string) {
  const res = await fetch(`https://api.mockae.com/fakeapi/users/${id}`);
  if (!res.ok) throw new Error("Failed to load driver");
  return res.json();
}

// Add client
export async function addDriverAction(
  newDriver: TAddDriverSchema
) {
  const res = await fetch("https://api.mockae.com/fakeapi/users", {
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

// Edit client
export async function updateDriverAction(
  id: string,
  updatedDriver: TEditDriverSchema
) {
  try {
    const res = await fetch(`https://api.mockae.com/fakeapi/users/${id}`, {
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
    console.error("Update client error:", error);
    return { success: false, message: "Network error occurred", error };
  }
}

// Delete client
export async function deleteDriverAction(id: string) {
  const res = await fetch(`https://api.mockae.com/fakeapi/users/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    return { success: false, message: "Failed to delete driver" };
  }

  return { success: true };
}
