export type Service = "regular" | "oneoff" | "deep";
export type Frequency = "weekly" | "fortnightly" | "monthly" | "oneoff";

export const SERVICE_LABEL: Record<Service, string> = {
  regular: "Regular clean",
  oneoff: "One-off clean",
  deep: "Deep clean",
};

/** Regular clean: fixed price per bed-bath, per frequency. */
export const REGULAR_PRICES: Record<string, { weekly: number; fortnightly: number; monthly: number }> = {
  "1-1": { weekly: 65, fortnightly: 70, monthly: 80 },
  "1-2": { weekly: 75, fortnightly: 85, monthly: 100 },
  "2-1": { weekly: 80, fortnightly: 90, monthly: 105 },
  "2-2": { weekly: 95, fortnightly: 105, monthly: 120 },
  "3-1": { weekly: 105, fortnightly: 115, monthly: 130 },
  "3-2": { weekly: 115, fortnightly: 130, monthly: 150 },
  "3-3": { weekly: 130, fortnightly: 145, monthly: 165 },
  "4-1": { weekly: 125, fortnightly: 140, monthly: 160 },
  "4-2": { weekly: 140, fortnightly: 155, monthly: 180 },
  "4-3": { weekly: 155, fortnightly: 170, monthly: 195 },
  "5-1": { weekly: 150, fortnightly: 165, monthly: 190 },
  "5-2": { weekly: 160, fortnightly: 180, monthly: 205 },
  "5-3": { weekly: 175, fortnightly: 195, monthly: 225 },
};

export const DEEP_PRICES: Record<string, number> = {
  "1-1": 140, "1-2": 160,
  "2-1": 170, "2-2": 190,
  "3-1": 210, "3-2": 240, "3-3": 270,
  "4-1": 260, "4-2": 295, "4-3": 330,
  "5-1": 300, "5-2": 335, "5-3": 370,
};

export const ONEOFF_PRICES: Record<string, number> = {
  "1-1": 85, "1-2": 100,
  "2-1": 110, "2-2": 125,
  "3-1": 140, "3-2": 155, "3-3": 175,
  "4-1": 170, "4-2": 185, "4-3": 200,
  "5-1": 200, "5-2": 215, "5-3": 235,
};

export const BEDROOM_OPTIONS = [1, 2, 3, 4, 5];
export const BATHROOM_OPTIONS = [1, 2, 3];

/** Which bed/bath combinations we currently price. */
export function isAvailable(service: Service, beds: number, baths: number): boolean {
  return getPrice(service, beds, baths, "fortnightly") !== null;
}

export function bathOptionsFor(service: Service, beds: number): number[] {
  return BATHROOM_OPTIONS.filter((b) => isAvailable(service, beds, b));
}

export function getPrice(
  service: Service,
  beds: number,
  baths: number,
  frequency: Frequency = "fortnightly"
): number | null {
  const key = `${beds}-${baths}`;
  if (service === "deep") return DEEP_PRICES[key] ?? null;
  if (service === "oneoff") return ONEOFF_PRICES[key] ?? null;
  if (frequency === "oneoff") return ONEOFF_PRICES[key] ?? null;
  const row = REGULAR_PRICES[key];
  return row ? row[frequency] : null;
}

export const FREQUENCIES: { id: Frequency; label: string; note: string }[] = [
  { id: "weekly", label: "Weekly", note: "Least build-up between visits — best value per clean" },
  { id: "fortnightly", label: "Fortnightly", note: "Most popular — the balance most homes settle on" },
  { id: "monthly", label: "Monthly", note: "More time between visits means more work, so slightly more" },
  { id: "oneoff", label: "One-off", note: "A single visit, no schedule — priced as a one-off clean" },
];
