import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "+234 8161 690 483" becomes a link phones can dial. */
export const telHref = (phone: string) => `tel:${phone.replaceAll(" ", "")}`;
