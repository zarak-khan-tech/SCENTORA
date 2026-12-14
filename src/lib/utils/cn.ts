export type ClassValue = string | number | null | false | undefined;

/** Joins truthy class names — a tiny dependency-free `clsx`. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
