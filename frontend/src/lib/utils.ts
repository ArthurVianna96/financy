import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getInitials(name: string | undefined): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const firstName = parts[0];
  const lastName = parts.length > 1 ? parts[parts.length - 1] : null;
  const firstInitial = firstName[0] ?? "";
  const lastInitial = lastName ? lastName[0] : "";
  return (firstInitial + lastInitial).toUpperCase() || "?";
}
