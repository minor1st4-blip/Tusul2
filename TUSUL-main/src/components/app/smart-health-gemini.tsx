"use client";

import { useState } from "react";
import { Sparkles, ShieldAlert, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard, StatusBadge } from "./smart-health-ui";
import { CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { tx } from "./smart-health-data";
import type { AppLanguage } from "./app-provider";

type DiagnosisResult = {
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  riskScore: number;
  diseases: {
    nameMn: string;
    nameEn: string;
    probability: number;
    status: "low" | "medium" | "high";
  }[];
  explanationMn: string;
  explanationEn: string;
  nextStepsMn: string[];
  nextStepsEn: string[];
  emergency: boolean;
  emergencyMn?: string;
  emergencyEn?: string;
};

export function useAIDiagnosis() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function analyze(data: {
    description: string;
    symptoms: string[];
    severity: number;
    duration?: string;
    bodyZone?: string;
  }) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/ai-diagnosis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await response.json();

      if (!response.ok) throw new Error(json.error);

      setResult(json.result);
    } catch (err: any) {
      setError(err.message ?? "Алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  }

  return { loading, result, error, analyze };
}

export function AIDiagnosisResult({
  result,
  language,
}: {
  result: DiagnosisResult;
  language: AppLanguage;
}) {
  const riskTone =
    result.riskLevel === "HIGH" ? "high" : result.riskLevel === "MEDIUM" ? "medium" : "low";

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Risk overview */}
      <GlassCard className="rounded-[26px]">
        <CardHeader>
          <CardDescription>{tx(language, "AI шинжилгээний дүн", "AI Analysis Result")}</CardDescription>
          <CardTitle className="flex items-center gap-3 text-3xl">
            {result.riskScore}
            <StatusBadge tone={riskTone}>
              {result.riskLevel === "HIGH"
                ? tx(language, "Өндөр эрсдэл", "High risk")
                : result.riskLevel === "MEDIUM"
                  ? tx(language, "Дунд эрсдэл", "Moderate risk")
                  : tx(language, "Бага эрсдэл", "Low risk")}
            </StatusBadge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Disease probabilities */}
          {result.diseases.map((disease) => (
            <div
              key={disease.nameEn}
              className="space-y-2 rounded-[20px] border border-border/70 bg-background/25 p-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-foreground">
                    {tx(language, disease.nameMn, disease.nameEn)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Confidence {disease.probability}%
                  </p>
                </div>
                <StatusBadge tone={disease.status}>{disease.probability}%</StatusBadge>
              </div>
              <div className="h-2 rounded-full bg-muted">
                <div
                  className="hero-gradient h-2 rounded-full transition-all duration-700"
                  style={{ width: `${disease.probability}%` }}
                />
              </div>
            </div>
          ))}

          {/* Explanation */}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-[20px] border border-primary/30 bg-primary/8 p-4 text-sm leading-6 text-foreground">
              <p className="mb-2 text-xs text-muted-foreground">
                {tx(language, "Тайлбар", "Explanation")}
              </p>
              {tx(language, result.explanationMn, result.explanationEn)}
            </div>
            <div className="rounded-[20px] border border-border/70 bg-background/25 p-4">
              <p className="mb-2 text-xs text-muted-foreground">
                {tx(language, "Дараагийн алхмууд", "Next steps")}
              </p>
              <ul className="space-y-2">
                {(language === "mn" ? result.nextStepsMn : result.nextStepsEn).map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <div className="mt-1 rounded-full bg-primary/15 p-0.5 text-primary">
                      <Check className="h-3 w-3" />
                    </div>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </GlassCard>

      {/* Emergency warning */}
      {result.emergency && (
        <GlassCard className="border-destructive/40 rounded-[26px]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <ShieldAlert className="h-5 w-5" />
              {tx(language, "Яаралтай анхааруулга", "Emergency Warning")}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {tx(language, result.emergencyMn ?? "", result.emergencyEn ?? "")}
          </CardContent>
        </GlassCard>
      )}
    </div>
  );
}
