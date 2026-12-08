export const THAILAND_DESTINATION_SLUG = "thailand";

export function isThailandDestination(
  destination: { country?: string | null } | null | undefined,
): boolean {
  return destination?.country?.trim().toLowerCase() === "thailand";
}
