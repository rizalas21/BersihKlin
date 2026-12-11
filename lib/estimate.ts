import { addOnOptions, calculatorServices, frequencyOptions, packageOptions } from "@/data/services";

export interface EstimateInput {
  serviceId: string;
  packageId: string;
  frequencyId: string;
  area: number;
  rooms: number;
  bathrooms: number;
  addOnIds: string[];
}

export interface EstimateResult {
  serviceName: string;
  packageName: string;
  frequencyName: string;
  addOnNames: string[];
  perVisitLow: number;
  perVisitHigh: number;
  visitsPerMonth: number;
  monthlyLow: number;
  monthlyHigh: number;
  teamSize: number;
  durationHours: number;
}

export const AREA_MIN = 20;
export const AREA_MAX = 600;

const roundToFiveThousand = (value: number): number => Math.round(value / 5000) * 5000;

export const formatRupiah = (value: number): string => `Rp ${value.toLocaleString("id-ID")}`;

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const service = calculatorServices.find((s) => s.id === input.serviceId) ?? calculatorServices[0];
  const pack = packageOptions.find((p) => p.id === input.packageId) ?? packageOptions[0];
  const frequency = frequencyOptions.find((f) => f.id === input.frequencyId) ?? frequencyOptions[0];
  const addOns = addOnOptions.filter((a) => input.addOnIds.includes(a.id));
  const area = Math.min(AREA_MAX, Math.max(AREA_MIN, input.area));

  const base = Math.max(
    service.minimumPrice,
    area * service.pricePerMeter + input.rooms * 20000 + input.bathrooms * 35000,
  );
  const addOnTotal = addOns.reduce((sum, item) => sum + item.price, 0);
  const perVisit = base * pack.multiplier * (1 - frequency.discount) + addOnTotal;
  const perVisitLow = roundToFiveThousand(perVisit);
  const perVisitHigh = roundToFiveThousand(perVisit * 1.15);

  const teamSize = area <= 80 ? 2 : area <= 200 ? 3 : area <= 350 ? 4 : 6;
  const durationHours = Math.max(
    2,
    Math.ceil((area * service.minutesPerMeter * pack.multiplier + addOns.length * 40) / (teamSize * 60)),
  );

  return {
    serviceName: service.name,
    packageName: pack.name,
    frequencyName: frequency.name,
    addOnNames: addOns.map((a) => a.name),
    perVisitLow,
    perVisitHigh,
    visitsPerMonth: frequency.visitsPerMonth,
    monthlyLow: perVisitLow * frequency.visitsPerMonth,
    monthlyHigh: perVisitHigh * frequency.visitsPerMonth,
    teamSize,
    durationHours,
  };
}
