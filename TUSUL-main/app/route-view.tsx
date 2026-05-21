"use client";

import type { ComponentType } from "react";

import {
  AdminPage,
  AIChatPage,
  AnalyticsPage,
  ConsultationPage,
  DashboardPage,
  DiagnosisResultsPage,
  FacilitiesPage,
  ForgotPasswordPage,
  LoginPage,
  MedicalHistoryPage,
  MedicationPage,
  MentalHealthPage,
  NotificationsPage,
  OnboardingPage,
  ReportsPage,
  SettingsPage,
  SignUpPage,
  SupportPage,
  SymptomCheckerPage,
} from "@/components/app/smart-health-pages";
import type { RouteKey } from "./route-keys";

const routeComponentMap: Record<RouteKey, ComponentType> = {
  admin: AdminPage,
  "ai-chat": AIChatPage,
  analytics: AnalyticsPage,
  consultation: ConsultationPage,
  dashboard: DashboardPage,
  "diagnosis-results": DiagnosisResultsPage,
  facilities: FacilitiesPage,
  "forgot-password": ForgotPasswordPage,
  login: LoginPage,
  "medical-history": MedicalHistoryPage,
  medication: MedicationPage,
  "mental-health": MentalHealthPage,
  notifications: NotificationsPage,
  onboarding: OnboardingPage,
  reports: ReportsPage,
  settings: SettingsPage,
  signup: SignUpPage,
  support: SupportPage,
  "symptom-checker": SymptomCheckerPage,
};

export function RouteView({ routeKey }: { routeKey: RouteKey }) {
  const Component = routeComponentMap[routeKey];
  return <Component />;
}
