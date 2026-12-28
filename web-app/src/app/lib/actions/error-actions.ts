"use server";
import { fetchClient } from "@/app/lib/fetchClient";

export async function triggerError(code: number) {
  return await fetchClient(`/test/errors?code=${code}`, "GET");
}

export async function authError() {
  return await fetchClient<string>(`/test/auth`, "GET");
}
