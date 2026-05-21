import type { ReactNode } from "react";
import { CheckCircle2, LockKeyhole, TriangleAlert } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import type { AppLanguage } from "./app-provider";
import { tx } from "./smart-health-data";

export function PageSection({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4 page-enter">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{title}</h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{description}</p>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function GlassCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Card className={cn("surface-panel interactive-lift border-border/70", className)}>
      {children}
    </Card>
  );
}

export function StatCard({
  title,
  value,
  detail,
  delta,
}: {
  title: string;
  value: string;
  detail: string;
  delta: string;
}) {
  return (
    <GlassCard className="relative overflow-hidden orbital-glow">
      <CardHeader className="pb-3">
        <CardDescription>{title}</CardDescription>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-3xl font-bold">{value}</CardTitle>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            {delta}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{detail}</p>
      </CardContent>
    </GlassCard>
  );
}

export function MeterBar({
  label,
  value,
  tone = "status-info",
}: {
  label: string;
  value: number;
  tone?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-foreground">{label}</span>
        <span className="text-muted-foreground">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted">
        <div
          className={cn("h-2 rounded-full hero-gradient", tone === "status-high" && "alert-pulse")}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function StatusBadge({
  tone,
  children,
}: {
  tone: "low" | "medium" | "high" | "info";
  children: ReactNode;
}) {
  const toneClass = {
    low: "status-low",
    medium: "status-medium",
    high: "status-high",
    info: "status-info",
  }[tone];

  return (
    <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-semibold", toneClass)}>
      {children}
    </span>
  );
}

export function SecureBadge({ language }: { language: AppLanguage }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-panel px-3 py-1 text-xs text-muted-foreground">
      <LockKeyhole className="h-3.5 w-3.5 text-primary" />
      <span>
        {tx(language, "Шифрлэгдсэн, нууцлал хамгаалагдсан", "Encrypted & privacy protected")}
      </span>
    </div>
  );
}

export function EmptyState({
  language,
  titleMn,
  titleEn,
  bodyMn,
  bodyEn,
}: {
  language: AppLanguage;
  titleMn: string;
  titleEn: string;
  bodyMn: string;
  bodyEn: string;
}) {
  return (
    <GlassCard className="border-dashed">
      <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
        <div className="rounded-full bg-accent p-4 text-accent-foreground">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-foreground">{tx(language, titleMn, titleEn)}</p>
          <p className="max-w-md text-sm text-muted-foreground">{tx(language, bodyMn, bodyEn)}</p>
        </div>
      </CardContent>
    </GlassCard>
  );
}

export function ErrorState({ language }: { language: AppLanguage }) {
  return (
    <GlassCard className="border-destructive/30">
      <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
        <div className="rounded-full bg-destructive/15 p-4 text-destructive">
          <TriangleAlert className="h-6 w-6" />
        </div>
        <p className="font-semibold text-foreground">
          {tx(language, "Сүлжээний алдаа илэрлээ", "Network issue detected")}
        </p>
        <p className="max-w-md text-sm text-muted-foreground">
          {tx(
            language,
            "AI үйлчилгээтэй холболт удааширсан тул кэшлэгдсэн сүүлийн тайланг харуулж байна.",
            "The AI service is delayed, so the latest cached report is being shown.",
          )}
        </p>
      </CardContent>
    </GlassCard>
  );
}

export function SkeletonCard() {
  return (
    <div className="surface-panel rounded-2xl border border-border/60 p-6">
      <div className="space-y-3 animate-pulse">
        <div className="h-4 w-24 rounded-full bg-muted" />
        <div className="h-10 w-36 rounded-2xl bg-muted" />
        <div className="h-3 w-full rounded-full bg-muted" />
      </div>
    </div>
  );
}
