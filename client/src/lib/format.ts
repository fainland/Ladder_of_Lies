import { format, parseISO, isValid } from "date-fns";

export function formatDate(dateISO: string): string {
  try {
    const date = parseISO(dateISO);
    if (!isValid(date)) {
      return dateISO;
    }
    return format(date, "MMMM d, yyyy");
  } catch {
    return dateISO;
  }
}

export function formatDateShort(dateISO: string): string {
  try {
    const date = parseISO(dateISO);
    if (!isValid(date)) {
      return dateISO;
    }
    return format(date, "MMM d, yyyy");
  } catch {
    return dateISO;
  }
}

export function formatYear(dateISO: string): string {
  try {
    const date = parseISO(dateISO);
    if (!isValid(date)) {
      return new Date().getFullYear().toString();
    }
    return format(date, "yyyy");
  } catch {
    return new Date().getFullYear().toString();
  }
}

export function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatClaimSlug(claim: { id: string; person: string; dateISO: string }): string {
  const personSlug = createSlug(claim.person);
  const dateSlug = claim.dateISO;
  return `${personSlug}-${dateSlug}`;
}

export function formatSourceDomain(url: string): string {
  try {
    const domain = new URL(url).hostname;
    return domain.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function getPersonInitials(name: string): string {
  return name
    .split(" ")
    .map(word => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).replace(/\s+\S*$/, "") + "...";
}

export function getTierColor(tier: string): string {
  switch (tier) {
    case "false":
      return "bg-destructive/10 text-destructive";
    case "misleading":
      return "bg-warning/10 text-warning";
    case "unfounded":
      return "bg-secondary/10 text-secondary-foreground";
    default:
      return "bg-muted/10 text-muted-foreground";
  }
}

export function getTierLabel(tier: string): string {
  switch (tier) {
    case "false":
      return "False";
    case "misleading":
      return "Misleading";
    case "unfounded":
      return "Unfounded";
    default:
      return tier;
  }
}
