import { toast } from "@heroui/react";
import { clsx, type ClassValue } from "clsx";
import { formatDistanceToNow } from "date-fns";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function ErrorToast(error: { message: string; status?: number }) {
  return toast(error.status, {
    variant: "danger",
    description: error.message,
  });
}

export function handleError(error: { message: string; status?: number }) {
  if (error.status === 500) {
    throw error;
  } else {
    ErrorToast(error);
  }
}
export function timeAgo(date: string | Date) {
  return formatDistanceToNow(date, { addSuffix: true });
}

export function successToast(message: string, title?: string) {
  return toast(title || "Success", {
    variant: "success",
    description: message,
  });
}
