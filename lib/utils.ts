import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function sanitizePhoneNumber(input: string): string {
  // Remove non-digit characters
  let clean = input.replace(/\D/g, "");

  // Handle various prefixes
  if (clean.startsWith("62")) {
    // already 62
  } else if (clean.startsWith("0")) {
    // 0812... -> 62812...
    clean = "62" + clean.slice(1);
  } else if (clean.startsWith("8")) {
    // 812... -> 62812... (sometimes people type 812...)
    clean = "62" + clean;
  }
  // If it's something else but valid length, might be international, but task specific says "convert to standard 62"
  return clean;
}

export function formatDisplayNumber(phone: string): string {
  // Simple check for 62 format
  if (phone.startsWith("62")) {
    return `+62 ${phone.slice(2, 5)}-${phone.slice(5, 9)}-${phone.slice(9)}`;
  }
  return phone;
}

export function extractNumbers(text: string): string[] {
  // Regex to find things that look like phone numbers
  // Matches +62..., 62..., 08... followed by digits (at least 8 total digits)
  const regex = /(?:\+62|62|08)\d{8,15}/g;
  const matches = text.match(regex);
  if (!matches) return [];
  
  // Sanitize each match
  // Use Set to remove duplicates
  const uniqueNumbers = new Set(matches.map(num => sanitizePhoneNumber(num)));
  return Array.from(uniqueNumbers);
}

export function constructWaLink(phone: string, text: string, mode: "mobile" | "web" = "mobile"): string {
  const cleanPhone = sanitizePhoneNumber(phone);
  const encodedText = encodeURIComponent(text);

  if (mode === "web") {
    // https://web.whatsapp.com/send/?phone=628...&text=...
    let url = `https://web.whatsapp.com/send/?phone=${cleanPhone}`;
    if (text) url += `&text=${encodedText}`;
    return url;
  } else {
    // https://wa.me/628...?text=...
    let url = `https://wa.me/${cleanPhone}`;
    if (text) url += `?text=${encodedText}`;
    return url;
  }
}

export type ParsedLink = {
  phone: string;
  text: string;
  mode: "mobile" | "web";
};

export function parseLink(urlStr: string): ParsedLink | null {
  try {
    const url = new URL(urlStr);
    let phone = "";
    let text = "";
    let mode: "mobile" | "web" = "mobile";

    if (url.hostname === "wa.me") {
       mode = "mobile";
       // pathname /62812...
       phone = url.pathname.replace(/^\//, "");
       text = url.searchParams.get("text") || "";
    } else if (url.hostname === "web.whatsapp.com" || url.hostname === "api.whatsapp.com") {
        mode = "web";
        phone = url.searchParams.get("phone") || "";
        text = url.searchParams.get("text") || "";
    } else {
        return null;
    }

    return { phone, text, mode };

  } catch (e) {
    return null;
  }
}
