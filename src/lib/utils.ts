import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Trust score formula from the proposal
// score = 100 * (0.5*S + 0.25*(1-D) + 0.15*T + 0.10*E)
export function calculateTrustScore(metrics: {
  totalDeliveries: number;
  successfulDeliveries: number;
  disputes: number;
  avgTimeliness: number; // Normalized 0-1
  endorsements: number; // Normalized 0-1
}): number {
  const {
    totalDeliveries,
    successfulDeliveries,
    disputes,
    avgTimeliness,
    endorsements,
  } = metrics;

  if (totalDeliveries === 0) {
    return 75; // Default score for new dealers
  }

  const successRate = successfulDeliveries / totalDeliveries;
  const disputeRate = disputes / totalDeliveries;

  const score =
    100 *
    (0.5 * successRate +
      0.25 * (1 - disputeRate) +
      0.15 * avgTimeliness +
      0.1 * endorsements);

  return Math.max(0, Math.min(100, Math.round(score)));
}
