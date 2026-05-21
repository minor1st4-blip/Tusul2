export const routeKeys = [
  "admin",
  "ai-chat",
  "analytics",
  "consultation",
  "dashboard",
  "diagnosis-results",
  "facilities",
  "forgot-password",
  "login",
  "medical-history",
  "medication",
  "mental-health",
  "notifications",
  "onboarding",
  "reports",
  "settings",
  "signup",
  "support",
  "symptom-checker",
] as const;

export type RouteKey = (typeof routeKeys)[number];

export function isRouteKey(value: string): value is RouteKey {
  return routeKeys.includes(value as RouteKey);
}
