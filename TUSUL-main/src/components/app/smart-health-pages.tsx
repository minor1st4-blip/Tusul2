import { useMemo, useState } from "react";
import { Link, useNavigate } from "@/lib/router-adapter";
import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  Bot,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Fingerprint,
  Heart,
  LogIn,
  MonitorDot,
  Moon,
  MoveUpRight,
  PhoneCall,
  Pill,
  Shield,
  ShieldAlert,
  SendHorizontal,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  UserPlus,
  Video,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
} from "recharts";

import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

import { useAppPreferences } from "./app-provider";
import {
  bodyZones,
  adminNavItems,
  diseaseProbabilities,
  doctorCards,
  facilities,
  historyRecords,
  kpis,
  notificationsFeed,
  quickAlerts,
  symptomSuggestions,
  tx,
} from "./smart-health-data";
import { SmartHealthShell } from "./smart-health-shell";
import {
  EmptyState,
  ErrorState,
  GlassCard,
  MeterBar,
  PageSection,
  SecureBadge,
  SkeletonCard,
  StatCard,
  StatusBadge,
} from "./smart-health-ui";
import { useAIDiagnosis, AIDiagnosisResult } from "./smart-health-gemini";

const trendData = [
  { name: "Mon", heart: 72, stress: 44, sleep: 7.4 },
  { name: "Tue", heart: 75, stress: 52, sleep: 6.9 },
  { name: "Wed", heart: 71, stress: 49, sleep: 7.8 },
  { name: "Thu", heart: 74, stress: 58, sleep: 6.7 },
  { name: "Fri", heart: 73, stress: 42, sleep: 8.0 },
  { name: "Sat", heart: 69, stress: 35, sleep: 8.3 },
  { name: "Sun", heart: 72, stress: 41, sleep: 7.9 },
];

const compareData = [
  { name: "W1", score: 68, goal: 74 },
  { name: "W2", score: 72, goal: 76 },
  { name: "W3", score: 77, goal: 78 },
  { name: "W4", score: 82, goal: 82 },
];

type ChatMessage = {
  role: "assistant" | "user";
  textMn: string;
  textEn: string;
  metaMn?: string;
  metaEn?: string;
};

const aiChatPrompts = [
  ["Өнөөдрийн үзүүлэлт тайлбарла", "Explain today's vitals"],
  ["Эмчийн цаг товлоход тусла", "Help book a doctor"],
  ["Тайлангаа хуваалцах", "Share my report"],
  ["Шинж тэмдэг шалгах", "Check symptoms"],
] as const;

function useLanguage() {
  const { language } = useAppPreferences();
  return language;
}

function routeFrame(
  language: ReturnType<typeof useLanguage>,
  titleMn: string,
  titleEn: string,
  subtitleMn: string,
  subtitleEn: string,
  content: React.ReactNode,
) {
  return (
    <SmartHealthShell
      title={tx(language, titleMn, titleEn)}
      subtitle={tx(language, subtitleMn, subtitleEn)}
    >
      {content}
    </SmartHealthShell>
  );
}

function adminRouteFrame(
  language: ReturnType<typeof useLanguage>,
  titleMn: string,
  titleEn: string,
  subtitleMn: string,
  subtitleEn: string,
  content: React.ReactNode,
) {
  return (
    <SmartHealthShell
      title={tx(language, titleMn, titleEn)}
      subtitle={tx(language, subtitleMn, subtitleEn)}
      navItems={adminNavItems}
      brandTitle={tx(language, "Smart Health Admin", "Smart Health Admin")}
      brandSubtitle="Mongolia"
      profileName="Admin Ops"
      profileFullName="Admin Operations"
      profileVerificationLabel={tx(
        language,
        "Role-based access active",
        "Role-based access active",
      )}
      profileMeta={[
        { label: tx(language, "Түвшин", "Plan"), value: "Admin" },
        { label: tx(language, "Хандалт", "Access"), value: tx(language, "Өндөр", "High") },
      ]}
      sidebarFooter={
        <div className="surface-panel rounded-2xl border border-border/70 p-3 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">
            {tx(language, "Админ хандалт", "Admin access")}
          </p>
          <p className="mt-1">
            {tx(
              language,
              "Audit log ба AI мониторинг тусгаарлагдсан орчинд ажиллаж байна.",
              "Audit logs and AI monitoring run in an isolated workspace.",
            )}
          </p>
        </div>
      }
    >
      {content}
    </SmartHealthShell>
  );
}

export function DashboardPage() {
  const language = useLanguage();

  return routeFrame(
    language,
    "Ерөнхий хяналт",
    "Care Command Center",
    "AI туслах, бодит цагийн үзүүлэлт, эрсдэлийн төвлөрсөн самбар",
    "AI assistant, live vitals, and centralized risk visibility",
    <div className="space-y-4">
      <PageSection
        title={tx(language, "Тойм үзүүлэлтүүд", "Overview metrics")}
        description={tx(
          language,
          "Эрүүл мэндийн төлөв, бодит цагийн мэдрэгч, сүүлийн AI үнэлгээ.",
          "Health status, real-time sensors, and the latest AI evaluation.",
        )}
        action={<SecureBadge language={language} />}
      >
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
          {kpis.map((item) => (
            <StatCard
              key={item.labelEn}
              title={tx(language, item.labelMn, item.labelEn)}
              value={item.value}
              detail={tx(language, item.detailMn, item.detailEn)}
              delta={item.delta}
            />
          ))}
        </div>
      </PageSection>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
        <GlassCard className="rounded-[26px]">
          <CardHeader>
            <CardDescription>{tx(language, "AI Health Score", "AI Health Score")}</CardDescription>
            <CardTitle className="flex items-center gap-3 text-3xl">
              82
              <StatusBadge tone="medium">
                {tx(language, "Дунд эрсдэл", "Moderate risk")}
              </StatusBadge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <MetricChip label={tx(language, "Зүрх", "Heart")} value="74 bpm" />
              <MetricChip label={tx(language, "Стресс", "Stress")} value="41%" />
              <MetricChip label={tx(language, "Хүчилтөрөгч", "Oxygen")} value="96%" />
            </div>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="scoreFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="var(--color-border)"
                    vertical={false}
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="name"
                    stroke="var(--color-muted-foreground)"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 16,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="heart"
                    stroke="var(--color-primary)"
                    fill="url(#scoreFill)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </GlassCard>

        <GlassCard className="rounded-[26px]">
          <CardHeader>
            <CardDescription>{tx(language, "Бодит цагийн дохио", "Live signals")}</CardDescription>
            <CardTitle>{tx(language, "Эрсдэлийн анхааруулгууд", "Risk alerts")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickAlerts.map((alert) => (
              <div
                key={alert.titleEn}
                className="rounded-2xl border border-border/70 bg-background/25 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground">
                      {tx(language, alert.titleMn, alert.titleEn)}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {tx(language, alert.bodyMn, alert.bodyEn)}
                    </p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${alert.tone}`}>
                    AI
                  </span>
                </div>
              </div>
            ))}
            <div className="grid gap-3 pt-2 md:grid-cols-2">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </CardContent>
        </GlassCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "Body Scan", "Body Scan")}</CardDescription>
            <CardTitle>{tx(language, "Интерактив биеийн зураг", "Interactive body map")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid-dots relative mx-auto flex h-[280px] max-w-[220px] items-center justify-center rounded-[32px] border border-border/70 bg-background/30">
              <div className="relative h-[220px] w-[96px] rounded-[48px] border border-primary/40 bg-primary/10" />
              {bodyZones.map((zone) => (
                <button
                  key={zone.key}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-primary/40 bg-panel px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-[var(--shadow-glow)]"
                  style={{ top: zone.top, left: zone.left }}
                >
                  <span className="h-2 w-2 rounded-full bg-primary soft-pulse" />
                  {tx(language, zone.labelMn, zone.labelEn)}
                </button>
              ))}
            </div>
          </CardContent>
        </GlassCard>

        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "Vitals", "Vitals")}</CardDescription>
            <CardTitle>{tx(language, "Бодит цагийн үзүүлэлт", "Real-time vitals")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <MeterBar label={tx(language, "Зүрхний ачаалал", "Cardiac load")} value={72} />
            <MeterBar label={tx(language, "Стрессийн индекс", "Stress index")} value={41} />
            <MeterBar
              label={tx(language, "Амьсгалын эрсдэл", "Respiratory risk")}
              value={67}
              tone="status-high"
            />
          </CardContent>
        </GlassCard>

        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "Recent Activity", "Recent Activity")}</CardDescription>
            <CardTitle>
              {tx(language, "Сүүлийн үйлдлийн timeline", "Recent activity timeline")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {historyRecords.map((record) => (
              <div key={record.date} className="flex items-start gap-3">
                <div className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
                <div className="flex-1 rounded-2xl bg-muted/35 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-foreground">{record.date}</p>
                    <StatusBadge
                      tone={
                        record.risk === "High"
                          ? "high"
                          : record.risk === "Medium"
                            ? "medium"
                            : "low"
                      }
                    >
                      {tx(language, record.riskMn, record.risk)}
                    </StatusBadge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {tx(language, record.symptomsMn, record.symptomsEn)}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </GlassCard>
      </div>
    </div>,
  );
}

export function AIChatPage() {
  const language = useLanguage();
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      textMn:
        "Сайн байна уу, Naraa. Шинж тэмдэг, үзүүлэлт, эмчийн цаг эсвэл тайлангийн талаар асуугаарай.",
      textEn: "Hello, Naraa. Ask about symptoms, vitals, appointments, or reports.",
      metaMn: "AI туслах",
      metaEn: "AI assistant",
    },
    {
      role: "assistant",
      textMn:
        "Өнөөдрийн зүрхний хэм тогтвортой байна. Амьсгалын эрсдэлийн дохио хэвээр тул ханиалгах, амьсгал давчдах шинж нэмэгдсэн эсэхийг шалгая.",
      textEn:
        "Your heart rate is stable today. Respiratory risk signals remain active, so let's check whether cough or shortness of breath has increased.",
      metaMn: "Эрүүл мэндийн тойм",
      metaEn: "Health summary",
    },
  ]);

  const sendMessage = (value = draft) => {
    const message = value.trim();

    if (!message) return;

    setMessages((items) => [
      ...items,
      { role: "user", textMn: message, textEn: message },
      {
        role: "assistant",
        textMn:
          "Ойлголоо. Илүү зөв чиглүүлэхийн тулд шинж тэмдэг хэзээнээс эхэлсэн, эрчим нь 1-10 дотор хэд, халууралт байгаа эсэхийг бичнэ үү.",
        textEn:
          "Got it. To guide you better, share when it started, severity from 1-10, and whether you have a fever.",
        metaMn: "Дараагийн асуулт",
        metaEn: "Next question",
      },
    ]);
    setDraft("");
  };

  return (
    <SmartHealthShell
      title={tx(language, "AI чат", "AI Chat")}
      subtitle={tx(
        language,
        "AI туслахтай шууд харилцах дэлгэц",
        "Full chat screen with AI assistant",
      )}
      rightRail={false}
    >
      <section className="surface-panel-strong flex min-h-[calc(100vh-9.5rem)] flex-col overflow-hidden rounded-[26px] border border-border/80">
        <div className="flex flex-col gap-4 border-b border-border/70 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">
                {tx(language, "AI туслах", "AI assistant")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {tx(
                  language,
                  "Эмчийн зөвлөгөөг орлохгүй, чиглүүлэх туслах",
                  "Guidance only, not a replacement for a doctor",
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {aiChatPrompts.map(([mn, en]) => (
              <button
                key={en}
                className="rounded-full border border-border/70 bg-background/30 px-3 py-2 text-xs font-semibold text-muted-foreground transition hover:border-primary hover:text-primary"
                onClick={() => sendMessage(tx(language, mn, en))}
              >
                {tx(language, mn, en)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[780px] rounded-[22px] px-4 py-3 text-sm leading-relaxed shadow-[var(--shadow-card)]",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "border border-border/70 bg-background/35 text-foreground",
                  )}
                >
                  {message.metaMn && message.role === "assistant" && (
                    <p className="mb-2 text-xs font-semibold uppercase text-primary">
                      {tx(language, message.metaMn, message.metaEn ?? message.metaMn)}
                    </p>
                  )}
                  <p>{tx(language, message.textMn, message.textEn)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border/70 p-4">
            <div className="flex gap-2">
              <Input
                className="h-12 rounded-2xl border-border/70 bg-panel"
                placeholder={tx(language, "Асуух зүйлээ бичнэ үү", "Type your question")}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
              />
              <Button
                size="icon"
                className="h-12 w-12 shrink-0 rounded-2xl"
                onClick={() => sendMessage()}
                aria-label="send chat message"
              >
                <SendHorizontal />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SmartHealthShell>
  );
}

export function SymptomCheckerPage() {
  const language = useLanguage();
  const [severity, setSeverity] = useState(6);
  const [description, setDescription] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([
    tx(language, "Ханиалгах", "Cough"),
    tx(language, "Амьсгал давчдах", "Shortness of breath"),
  ]);
  const { loading, result, error, analyze } = useAIDiagnosis();

  const suggestions = useMemo(
    () => symptomSuggestions.map(([mn, en]) => tx(language, mn, en)),
    [language],
  );

  const durations = [
    tx(language, "6 цаг", "6 hours"),
    tx(language, "1 өдөр", "1 day"),
    tx(language, "3 өдөр", "3 days"),
    tx(language, "1 долоо хоног", "1 week"),
  ];

  return routeFrame(
    language,
    "Шинж тэмдгийн AI шалгалт",
    "AI Symptom Assistant",
    "Текст, бүс сонголт, severity болон duration ашиглан урьдчилсан үнэлгээ гаргана",
    "Text, body zones, severity, and duration for pre-assessment",
    <div className="grid gap-4 xl:grid-cols-[1.25fr_0.95fr]">
      <div className="space-y-4">
        <GlassCard className="rounded-[26px]">
          <CardHeader>
            <CardDescription>{tx(language, "AI Core", "AI Core")}</CardDescription>
            <CardTitle>
              {tx(language, "Шинж тэмдгээ оруулна уу", "Describe your symptoms")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {tx(language, "Тайлбар", "Description")}
              </label>
              <textarea
                className="min-h-[160px] w-full rounded-[24px] border border-border/70 bg-panel p-5 text-sm leading-relaxed outline-none focus:ring-2 focus:ring-ring"
                placeholder={tx(
                  language,
                  "Сүүлийн 2 хоног цээжээр хөндүүрлэж, амьсгал давчдаж байна...",
                  "Chest tightness and shortness of breath for the last 2 days...",
                )}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground">
                  {tx(language, "Smart suggestions", "Smart suggestions")}
                </label>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((item) => (
                    <button
                      key={item}
                      onClick={() =>
                        !selectedSymptoms.includes(item) &&
                        setSelectedSymptoms((prev) => [...prev, item])
                      }
                      className="rounded-full border border-border/70 bg-muted/40 px-3 py-1.5 text-sm text-foreground transition hover:border-primary hover:text-primary"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground">
                  {tx(language, "Сонгосон шинжүүд", "Selected symptoms")}
                </label>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-sm text-accent-foreground"
                    >
                      {item}
                      <button
                        onClick={() =>
                          setSelectedSymptoms((prev) => prev.filter((value) => value !== item))
                        }
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-3 rounded-[24px] border border-border/70 bg-background/20 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-foreground">
                    {tx(language, "Severity", "Severity")}
                  </p>
                  <span className="text-sm text-primary">{severity}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={severity}
                  onChange={(event) => setSeverity(Number(event.target.value))}
                  className="w-full accent-[var(--color-primary)]"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{tx(language, "Хөнгөн", "Mild")}</span>
                  <span>{tx(language, "Хүнд", "Severe")}</span>
                </div>
              </div>

              <div className="space-y-3 rounded-[24px] border border-border/70 bg-background/20 p-4">
                <p className="font-medium text-foreground">
                  {tx(language, "Үргэлжилсэн хугацаа", "Duration")}
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {durations.map((item) => (
                    <button
                      key={item}
                      onClick={() => setSelectedDuration(item)}
                      className={`rounded-2xl border px-3 py-2 transition ${
                        selectedDuration === item
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border/70 bg-muted/35 text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button
              variant="hero"
              size="lg"
              className="w-full justify-center text-base"
              disabled={loading || !description}
              onClick={() =>
                analyze({
                  description,
                  symptoms: selectedSymptoms,
                  severity,
                  duration: selectedDuration,
                })
              }
            >
              <Sparkles className="mr-1 h-4 w-4" />
              {loading
                ? tx(language, "Шинжилж байна...", "Analyzing...")
                : tx(language, "AI-аар шинжлэх", "Analyze with AI")}
            </Button>
          </CardContent>
        </GlassCard>

        {error && (
          <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        {result && <AIDiagnosisResult result={result} language={language} />}
      </div>

      <div className="space-y-4">
        <GlassCard className="rounded-[26px]">
          <CardHeader>
            <CardDescription>
              {tx(language, "Clickable body zones", "Clickable body zones")}
            </CardDescription>
            <CardTitle>
              {tx(language, "Хүний биеийн интерактив зураг", "Interactive body scan")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid-dots relative mx-auto h-[360px] rounded-[32px] border border-border/70 bg-background/25">
              <div className="absolute left-1/2 top-[8%] h-12 w-12 -translate-x-1/2 rounded-full border border-primary/40 bg-primary/12" />
              <div className="absolute left-1/2 top-[20%] h-[180px] w-[110px] -translate-x-1/2 rounded-[44px] border border-primary/40 bg-primary/10" />
              <div className="absolute left-[30%] top-[28%] h-[110px] w-7 rounded-full border border-primary/30 bg-primary/6" />
              <div className="absolute right-[30%] top-[28%] h-[110px] w-7 rounded-full border border-primary/30 bg-primary/6" />
              <div className="absolute left-[42%] bottom-[10%] h-[120px] w-8 rounded-full border border-primary/30 bg-primary/6" />
              <div className="absolute right-[42%] bottom-[10%] h-[120px] w-8 rounded-full border border-primary/30 bg-primary/6" />
              {bodyZones.map((zone) => (
                <button
                  key={zone.key}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-primary/40 bg-panel px-3 py-1.5 text-xs font-semibold shadow-[var(--shadow-glow)]"
                  style={{ top: zone.top, left: zone.left }}
                >
                  <span className="h-2 w-2 rounded-full bg-primary soft-pulse" />
                  {tx(language, zone.labelMn, zone.labelEn)}
                </button>
              ))}
            </div>
          </CardContent>
        </GlassCard>

        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "Voice & assist", "Voice & assist")}</CardDescription>
            <CardTitle>{tx(language, "Дуу хоолойн оролт", "Voice input")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" size="lg" className="w-full justify-between rounded-2xl">
              <span>{tx(language, "Шинж тэмдгийг яриагаар хэлэх", "Dictate symptoms")}</span>
              <AudioLines className="text-primary" />
            </Button>
            <p className="text-sm text-muted-foreground">
              {tx(
                language,
                "Монгол, English хэлний hybrid яриаг таньж бүтэцлэнэ.",
                "Recognizes mixed Mongolian and English symptom narration.",
              )}
            </p>
          </CardContent>
        </GlassCard>
      </div>
    </div>,
  );
}

export function DiagnosisResultsPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "AI урьдчилсан дүн",
    "AI Diagnostic Results",
    "Магадлал, confidence, тайлбар, дараагийн алхам",
    "Probability, confidence, explanations, and next steps",
    <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
      <GlassCard className="rounded-[26px]">
        <CardHeader>
          <CardDescription>{tx(language, "AI output", "AI output")}</CardDescription>
          <CardTitle className="flex flex-wrap items-center gap-3">
            {tx(language, "Өвчний магадлалын жагсаалт", "Disease probability list")}
            <StatusBadge tone="high">{tx(language, "Өндөр эрсдэл", "High risk")}</StatusBadge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {diseaseProbabilities.map((item, index) => (
            <div
              key={item.nameEn}
              className="space-y-2 rounded-[24px] border border-border/70 bg-background/25 p-4"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-foreground">
                    {tx(language, item.nameMn, item.nameEn)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {tx(language, "Confidence", "Confidence")} {item.value}%
                  </p>
                </div>
                <StatusBadge tone={item.status as "low" | "medium" | "high"}>
                  {item.value}%
                </StatusBadge>
              </div>
              <div className="h-2 rounded-full bg-muted">
                <div
                  className={
                    item.status === "high"
                      ? "hero-gradient h-2 rounded-full alert-pulse"
                      : "hero-gradient h-2 rounded-full"
                  }
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}

          <div className="grid gap-4 md:grid-cols-2">
            <GlassCard className="border-primary/30 bg-primary/8">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">
                  {tx(language, "Ерөнхий тайлбар", "Simple explanation")}
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground">
                  {tx(
                    language,
                    "Амьсгалын замын халдварын шинж өндөр байна. Цээжээр дарж өвдөх, хүчилтөрөгч буурах дохио илэрсэн.",
                    "Signs point strongly to a respiratory infection, with chest tightness and reduced oxygen indicators.",
                  )}
                </p>
              </CardContent>
            </GlassCard>
            <GlassCard>
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">
                  {tx(language, "Дэлгэрэнгүй", "Detailed explanation")}
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground">
                  {tx(
                    language,
                    "AI модель нь vital trends, symptom cluster, өмнөх түүх, орчны агаарын чанарын өгөгдлийг хамтатган үнэлэв.",
                    "The AI model combined vital trends, symptom clusters, medical history, and local air-quality context.",
                  )}
                </p>
              </CardContent>
            </GlassCard>
          </div>
        </CardContent>
      </GlassCard>

      <div className="space-y-4">
        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "Next steps", "Next steps")}</CardDescription>
            <CardTitle>{tx(language, "Дараагийн алхам", "What to do next")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <ChecklistItem>
              {tx(
                language,
                "2 цагийн дотор эмчтэй видео зөвлөгөө товло",
                "Book a doctor video consultation within 2 hours",
              )}
            </ChecklistItem>
            <ChecklistItem>
              {tx(
                language,
                "Pulse oximeter-оор 30 минут тутамд шалга",
                "Check oxygen saturation every 30 minutes",
              )}
            </ChecklistItem>
            <ChecklistItem>
              {tx(
                language,
                "Амьсгал давчдал нэмэгдвэл яаралтай тусламж руу ханд",
                "Seek emergency care if breathing difficulty worsens",
              )}
            </ChecklistItem>
          </CardContent>
        </GlassCard>

        <GlassCard className="border-destructive/35">
          <CardHeader>
            <CardDescription>{tx(language, "Emergency watch", "Emergency watch")}</CardDescription>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <ShieldAlert className="h-5 w-5" />
              {tx(language, "Яаралтай анхааруулга", "Emergency warning")}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {tx(
              language,
              "Хүчилтөрөгч 92%-иас доош буувал яаралтай тусламжийн төвтэй холбоо барина уу.",
              "If oxygen drops below 92%, contact emergency services immediately.",
            )}
          </CardContent>
        </GlassCard>
      </div>
    </div>,
  );
}

export function MedicalHistoryPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Эмнэлгийн түүх",
    "Medical History",
    "Timeline, хүснэгт, фильтер, тайлангийн дэлгэрэнгүй",
    "Timeline, tables, filters, and detailed reports",
    <PageSection
      title={tx(language, "Өмнөх үзлэгүүд", "Past assessments")}
      description={tx(
        language,
        "Date, risk, symptoms, and report actions.",
        "Date, risk, symptoms, and report actions.",
      )}
      action={
        <Button variant="outline">
          <SlidersHorizontal className="mr-2 h-4 w-4" />
          {tx(language, "Шүүх", "Filter")}
        </Button>
      }
    >
      <div className="overflow-hidden rounded-[26px] border border-border/70 surface-panel">
        <div className="grid grid-cols-[1.2fr_0.8fr_1.6fr_0.8fr] gap-3 border-b border-border/70 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <span>{tx(language, "Огноо", "Date")}</span>
          <span>{tx(language, "Эрсдэл", "Risk")}</span>
          <span>{tx(language, "Шинж тэмдэг", "Symptoms")}</span>
          <span>{tx(language, "Үйлдэл", "Action")}</span>
        </div>
        {historyRecords.map((record) => (
          <div
            key={record.date}
            className="grid grid-cols-[1.2fr_0.8fr_1.6fr_0.8fr] gap-3 border-b border-border/50 px-4 py-4 text-sm last:border-b-0"
          >
            <span>{record.date}</span>
            <div>
              <StatusBadge
                tone={record.risk === "High" ? "high" : record.risk === "Medium" ? "medium" : "low"}
              >
                {tx(language, record.riskMn, record.risk)}
              </StatusBadge>
            </div>
            <span className="text-muted-foreground">
              {tx(language, record.symptomsMn, record.symptomsEn)}
            </span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                {tx(language, "Нээх", "Open")}
              </Button>
              <Button variant="ghost" size="sm">
                {tx(language, "Засах", "Edit")}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </PageSection>,
  );
}

export function AnalyticsPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Эрүүл мэндийн аналитик",
    "Health Analytics",
    "7 хоног, 30 хоног, зорилгын tracking, харьцуулалт",
    "Weekly/monthly trends, goal tracking, and comparisons",
    <div className="space-y-4">
      <Tabs defaultValue="weekly">
        <TabsList className="surface-panel rounded-2xl border border-border/70 p-1">
          <TabsTrigger value="weekly">{tx(language, "7 хоног", "Weekly")}</TabsTrigger>
          <TabsTrigger value="monthly">{tx(language, "30 хоног", "Monthly")}</TabsTrigger>
        </TabsList>
        <TabsContent value="weekly" className="space-y-4">
          <div className="grid gap-4 xl:grid-cols-2">
            <ChartCard title={tx(language, "Зүрх ба стресс", "Heart & stress trends")}>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={trendData}>
                  <CartesianGrid
                    stroke="var(--color-border)"
                    vertical={false}
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="name"
                    stroke="var(--color-muted-foreground)"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 16,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="heart"
                    stroke="var(--color-primary)"
                    strokeWidth={3}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="stress"
                    stroke="var(--color-chart-4)"
                    strokeWidth={3}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title={tx(language, "Нойр ба зорилго", "Sleep & goals")}>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={compareData}>
                  <CartesianGrid
                    stroke="var(--color-border)"
                    vertical={false}
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="name"
                    stroke="var(--color-muted-foreground)"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 16,
                    }}
                  />
                  <Bar dataKey="score" fill="var(--color-primary)" radius={[10, 10, 0, 0]} />
                  <Bar dataKey="goal" fill="var(--color-chart-2)" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </TabsContent>
        <TabsContent value="monthly">
          <ChartCard title={tx(language, "Сар тутмын амралтын чанар", "Monthly recovery trend")}>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={trendData}>
                <CartesianGrid
                  stroke="var(--color-border)"
                  vertical={false}
                  strokeDasharray="3 3"
                />
                <XAxis
                  dataKey="name"
                  stroke="var(--color-muted-foreground)"
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 16,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="sleep"
                  stroke="var(--color-chart-2)"
                  fill="var(--color-chart-2)"
                  fillOpacity={0.24}
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>
      </Tabs>
    </div>,
  );
}

export function MentalHealthPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Сэтгэцийн эрүүл мэнд",
    "Mental Health",
    "Mood tracker, daily check-in, AI wellness insights",
    "Mood tracker, daily check-in, AI wellness insights",
    <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
      <GlassCard>
        <CardHeader>
          <CardDescription>{tx(language, "Daily check-in", "Daily check-in")}</CardDescription>
          <CardTitle>{tx(language, "Өнөөдрийн сэтгэл зүй", "Today's mental wellness")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-5 gap-3">
            {[
              ["😣", "Хэт ачаалал", "Overloaded"],
              ["😕", "Түгшүүр", "Anxious"],
              ["😐", "Тогтуун", "Neutral"],
              ["🙂", "Тайван", "Calm"],
              ["😄", "Эрчтэй", "Energized"],
            ].map(([emoji, mn, en]) => (
              <button
                key={en}
                className="surface-panel rounded-2xl border border-border/70 p-4 text-center transition hover:border-primary hover:scale-[1.02]"
              >
                <div className="text-2xl">{emoji}</div>
                <div className="mt-2 text-xs text-muted-foreground">{tx(language, mn, en)}</div>
              </button>
            ))}
          </div>
          <ChartCard title={tx(language, "Стрессийн аналитик", "Stress analytics")} compact>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={trendData}>
                <CartesianGrid
                  stroke="var(--color-border)"
                  vertical={false}
                  strokeDasharray="3 3"
                />
                <XAxis
                  dataKey="name"
                  stroke="var(--color-muted-foreground)"
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 16,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="stress"
                  stroke="var(--color-chart-4)"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </CardContent>
      </GlassCard>
      <GlassCard>
        <CardHeader>
          <CardDescription>{tx(language, "AI coach", "AI coach")}</CardDescription>
          <CardTitle>{tx(language, "Зөвлөмж", "Suggestions")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <ChecklistItem>
            {tx(
              language,
              "8 минутын guided breathing хийх",
              "Run an 8-minute guided breathing session",
            )}
          </ChecklistItem>
          <ChecklistItem>
            {tx(
              language,
              "Орой 22:30-с өмнө унтах зорилт тавих",
              "Target sleep before 22:30 tonight",
            )}
          </ChecklistItem>
          <ChecklistItem>
            {tx(
              language,
              "Өдрийн турш 3 богино stretch reminder идэвхжүүлэх",
              "Enable 3 stretch reminders during the day",
            )}
          </ChecklistItem>
        </CardContent>
      </GlassCard>
    </div>,
  );
}

export function MedicationPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Эмчилгээ ба эм",
    "Treatment & Medication",
    "Info-only medication UI, dosage guidance, side effects, saved list",
    "Info-only medication UI, dosage guidance, side effects, saved list",
    <div className="grid gap-4 lg:grid-cols-3">
      {[
        {
          name: "Salbutamol",
          doseMn: "2 шахалт шаардлагатай үед",
          doseEn: "2 puffs as needed",
          noteMn: "Зөвхөн мэдээллийн зорилготой",
          noteEn: "For informational purposes only",
        },
        {
          name: "Paracetamol",
          doseMn: "500mg, 6-8 цагийн зайтай",
          doseEn: "500mg every 6-8 hours",
          noteMn: "Элэгний өвчтэй бол эмчээс асуу",
          noteEn: "Ask a doctor if you have liver conditions",
        },
        {
          name: "Cetirizine",
          doseMn: "10mg өдөрт 1 удаа",
          doseEn: "10mg once daily",
          noteMn: "Нойрмоглох магадлалтай",
          noteEn: "May cause drowsiness",
        },
      ].map((item) => (
        <GlassCard key={item.name}>
          <CardHeader>
            <CardDescription>{tx(language, "Medication info", "Medication info")}</CardDescription>
            <CardTitle>{item.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-2xl bg-muted/35 p-3 text-foreground">
              {tx(language, item.doseMn, item.doseEn)}
            </div>
            <p className="text-muted-foreground">{tx(language, item.noteMn, item.noteEn)}</p>
            <div className="flex gap-2">
              <Button variant="hero" className="flex-1">
                {tx(language, "Хадгалах", "Save")}
              </Button>
              <Button variant="outline" className="flex-1">
                {tx(language, "Анхааруулга", "Warnings")}
              </Button>
            </div>
          </CardContent>
        </GlassCard>
      ))}
    </div>,
  );
}

export function ConsultationPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Эмчтэй зөвлөгөө",
    "Doctor Consultation",
    "Specialty matching, booking, chat/video",
    "Specialty matching, booking, chat/video",
    <div className="space-y-5">
      <div className="grid gap-5 2xl:grid-cols-[minmax(0,1.45fr)_minmax(360px,0.75fr)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          {doctorCards.map((doctor) => (
            <GlassCard key={doctor.name} className="overflow-hidden">
              <CardHeader className="p-6 pb-4">
                <CardDescription className="min-h-5">
                  {tx(language, doctor.specialtyMn, doctor.specialtyEn)}
                </CardDescription>
                <CardTitle className="text-xl leading-tight">{doctor.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 p-6 pt-0 text-sm text-muted-foreground">
                <div className="flex items-start justify-between gap-4">
                  <span>{tx(language, "Үнэлгээ", "Rating")}</span>
                  <span className="text-foreground">{doctor.rating}</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span>{tx(language, "Туршлага", "Experience")}</span>
                  <span className="text-right text-foreground">
                    {tx(language, doctor.experienceMn, doctor.experienceEn)}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span>{tx(language, "Боломжит цаг", "Availability")}</span>
                  <span className="text-right text-foreground">
                    {tx(language, doctor.availabilityMn, doctor.availabilityEn)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button variant="outline" className="h-11 px-3">
                    <PhoneCall className="h-4 w-4" />
                    {tx(language, "Чат", "Chat")}
                  </Button>
                  <Button variant="hero" className="h-11 px-3">
                    <Video className="h-4 w-4" />
                    {tx(language, "Видео", "Video")}
                  </Button>
                </div>
              </CardContent>
            </GlassCard>
          ))}
        </div>
        <GlassCard>
          <CardHeader>
            <CardDescription>
              {tx(language, "Appointment booking", "Appointment booking")}
            </CardDescription>
            <CardTitle>{tx(language, "Цаг товлох", "Book appointment")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-7 gap-2 text-center text-sm">
              {Array.from({ length: 14 }, (_, index) => index + 10).map((day) => (
                <button
                  key={day}
                  className="rounded-2xl border border-border/70 bg-muted/35 px-2 py-3 transition hover:border-primary hover:text-primary"
                >
                  <div className="text-xs text-muted-foreground">Apr</div>
                  <div className="font-semibold">{day}</div>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["09:30", "10:00", "14:00", "15:30", "16:00", "18:00"].map((slot) => (
                <button
                  key={slot}
                  className="rounded-2xl border border-border/70 bg-background/25 px-3 py-2 text-sm transition hover:border-primary hover:text-primary"
                >
                  {slot}
                </button>
              ))}
            </div>
          </CardContent>
        </GlassCard>
      </div>
    </div>,
  );
}

export function FacilitiesPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Ойролцоох үйлчилгээ",
    "Nearby Hospitals & Pharmacies",
    "Interactive map, ratings, availability, and directions",
    "Interactive map, ratings, availability, and directions",
    <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <GlassCard>
        <CardHeader>
          <CardDescription>{tx(language, "Map view", "Map view")}</CardDescription>
          <CardTitle>
            {tx(language, "Улаанбаатар эрүүл мэндийн зураглал", "Ulaanbaatar healthcare map")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid-dots relative h-[420px] rounded-[28px] border border-border/70 bg-background/30">
            {facilities.map((facility, index) => (
              <button
                key={facility.name}
                className="absolute rounded-full border border-primary/40 bg-panel px-3 py-2 text-xs font-semibold shadow-[var(--shadow-glow)] transition hover:scale-105"
                style={{ top: `${20 + index * 24}%`, left: `${24 + index * 19}%` }}
              >
                {facility.name}
              </button>
            ))}
          </div>
        </CardContent>
      </GlassCard>
      <div className="space-y-4">
        {facilities.map((facility) => (
          <GlassCard key={facility.name}>
            <CardHeader>
              <CardDescription>{tx(language, facility.typeMn, facility.typeEn)}</CardDescription>
              <CardTitle>{facility.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>{tx(language, "Зай", "Distance")}</span>
                <span className="text-foreground">{facility.distance}</span>
              </div>
              <div className="flex justify-between">
                <span>{tx(language, "Төлөв", "Status")}</span>
                <span className="text-foreground">
                  {tx(language, facility.statusMn, facility.statusEn)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>{tx(language, "Үнэлгээ", "Rating")}</span>
                <span className="text-foreground">{facility.rating}</span>
              </div>
              <Button variant="outline" className="w-full justify-between">
                {tx(language, "Чиглэл авах", "Get directions")}
                <MoveUpRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </GlassCard>
        ))}
      </div>
    </div>,
  );
}

export function ReportsPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Тайлан ба баримт",
    "Reports & Documents",
    "Download PDF, visual summary, and doctor sharing",
    "Download PDF, visual summary, and doctor sharing",
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "PDF exports", "PDF exports")}</CardDescription>
            <CardTitle>{tx(language, "Тайлан татах", "Download reports")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="hero" className="w-full justify-between">
              PDF Summary <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="w-full justify-between">
              {tx(language, "Эмчтэй хуваалцах", "Share with doctor")}{" "}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </GlassCard>
        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "Visual summary", "Visual summary")}</CardDescription>
            <CardTitle>{tx(language, "Сүүлийн AI дүгнэлт", "Latest AI summary")}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {tx(
              language,
              "Амьсгалын эрсдэл өндөр хэвээр, stress trend сайжирсан, sleep quality 8%-иар өссөн.",
              "Respiratory risk remains elevated, stress is improving, and sleep quality is up by 8%.",
            )}
          </CardContent>
        </GlassCard>
        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "Secure sharing", "Secure sharing")}</CardDescription>
            <CardTitle>{tx(language, "Privacy badge", "Privacy badge")}</CardTitle>
          </CardHeader>
          <CardContent>
            <SecureBadge language={language} />
          </CardContent>
        </GlassCard>
      </div>
      <EmptyState
        language={language}
        titleMn="Шинэ хуваалцсан тайлан алга"
        titleEn="No new shared reports"
        bodyMn="Эмчтэй хуваалцсан шинэ документ энд харагдана."
        bodyEn="Newly shared documents with doctors will appear here."
      />
    </div>,
  );
}

export function NotificationsPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Мэдэгдлийн төв",
    "Notifications Center",
    "Risk alerts, reminders, and system updates",
    "Risk alerts, reminders, and system updates",
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "Alert feed", "Alert feed")}</CardDescription>
            <CardTitle>{tx(language, "Сүүлийн мэдэгдлүүд", "Latest notifications")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notificationsFeed.map((item) => (
              <div
                key={item.titleEn}
                className="rounded-2xl border border-border/70 bg-background/25 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground">
                      {tx(language, item.titleMn, item.titleEn)}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {tx(language, item.categoryMn, item.categoryEn)}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </GlassCard>
        <ErrorState language={language} />
      </div>
    </div>,
  );
}

export function SettingsPage() {
  const language = useLanguage();
  const { theme, toggleTheme, toggleLanguage, language: currentLanguage } = useAppPreferences();
  return routeFrame(
    language,
    "Тохиргоо",
    "Settings",
    "Profile, theme, language, privacy, push notifications",
    "Profile, theme, language, privacy, push notifications",
    <div className="grid gap-4 xl:grid-cols-2">
      <GlassCard>
        <CardHeader>
          <CardDescription>{tx(language, "Preferences", "Preferences")}</CardDescription>
          <CardTitle>{tx(language, "Ерөнхий тохиргоо", "General settings")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <SettingRow
            label={tx(language, "Хэл", "Language")}
            value={currentLanguage.toUpperCase()}
            onClick={toggleLanguage}
          />
          <SettingRow label={tx(language, "Theme", "Theme")} value={theme} onClick={toggleTheme} />
          <SettingRow
            label={tx(language, "Push notifications", "Push notifications")}
            value="Enabled"
          />
          <SettingRow label={tx(language, "Biometric login", "Biometric login")} value="Face ID" />
        </CardContent>
      </GlassCard>
      <GlassCard>
        <CardHeader>
          <CardDescription>{tx(language, "Privacy", "Privacy")}</CardDescription>
          <CardTitle>{tx(language, "Нууцлал ба хамгаалалт", "Privacy & security")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <ChecklistItem>
            {tx(language, "Role-based admin access enabled", "Role-based admin access enabled")}
          </ChecklistItem>
          <ChecklistItem>
            {tx(language, "Session timeout warning enabled", "Session timeout warning enabled")}
          </ChecklistItem>
          <ChecklistItem>
            {tx(language, "End-to-end doctor report sharing", "End-to-end doctor report sharing")}
          </ChecklistItem>
        </CardContent>
      </GlassCard>
    </div>,
  );
}

export function SupportPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Тусламж ба дэмжлэг",
    "Help & Support",
    "FAQ, support contact, and AI help assistant",
    "FAQ, support contact, and AI help assistant",
    <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
      <GlassCard>
        <CardHeader>
          <CardDescription>{tx(language, "FAQ", "FAQ")}</CardDescription>
          <CardTitle>{tx(language, "Түгээмэл асуулт", "Frequently asked questions")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            ["AI дүн нь онош мөн үү?", "Is AI output a diagnosis?"],
            ["E-Mongolia нэвтрэлт хэрхэн ажиллах вэ?", "How will E-Mongolia login work?"],
            ["Тайланг эмчтэй яаж хуваалцах вэ?", "How do I share reports with a doctor?"],
          ].map(([mn, en]) => (
            <div
              key={en}
              className="rounded-2xl border border-border/70 bg-background/25 px-4 py-3 text-sm text-foreground"
            >
              {tx(language, mn, en)}
            </div>
          ))}
        </CardContent>
      </GlassCard>
      <GlassCard>
        <CardHeader>
          <CardDescription>{tx(language, "Support", "Support")}</CardDescription>
          <CardTitle>{tx(language, "Тусламж авах", "Contact support")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input
            placeholder={tx(language, "support@smarthealth.mn", "support@smarthealth.mn")}
            className="h-11 rounded-2xl"
          />
          <textarea
            className="min-h-[140px] w-full rounded-[24px] border border-border/70 bg-panel p-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            placeholder={tx(language, "Асуудлаа тайлбарлана уу", "Describe your issue")}
          />
          <Button variant="hero" className="w-full">
            {tx(language, "AI туслахаас асуух", "Ask AI assistant")}
          </Button>
        </CardContent>
      </GlassCard>
    </div>,
  );
}

export function AdminPage() {
  const language = useLanguage();
  return adminRouteFrame(
    language,
    "Админ удирдлага",
    "Admin Control Panel",
    "Хэрэглэгчийн апп-аас тусгаарласан хяналт, лог, AI мониторинг",
    "Isolated oversight for users, logs, and AI monitoring",
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={tx(language, "Идэвхтэй хэрэглэгч", "Active users")}
          value="12,420"
          detail={tx(language, "Сүүлийн 24 цаг", "Last 24 hours")}
          delta="+12%"
        />
        <StatCard
          title={tx(language, "AI latency", "AI latency")}
          value="1.9s"
          detail={tx(language, "Монгол хэлний pipeline", "Mongolian language pipeline")}
          delta="-8%"
        />
        <StatCard
          title={tx(language, "Alerts resolved", "Alerts resolved")}
          value="94%"
          detail={tx(language, "Clinical escalation queue", "Clinical escalation queue")}
          delta="+4%"
        />
        <StatCard
          title={tx(language, "System logs", "System logs")}
          value="32"
          detail={tx(language, "Requires review", "Requires review")}
          delta="Live"
        />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <ChartCard title={tx(language, "AI performance monitoring", "AI performance monitoring")}>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={compareData}>
              <CartesianGrid stroke="var(--color-border)" vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                stroke="var(--color-muted-foreground)"
                tickLine={false}
                axisLine={false}
              />
              <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 16,
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="var(--color-primary)"
                strokeWidth={3}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="goal"
                stroke="var(--color-chart-2)"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <GlassCard>
          <CardHeader>
            <CardDescription>{tx(language, "System logs", "System logs")}</CardDescription>
            <CardTitle>{tx(language, "Сүүлийн лог", "Recent logs")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="rounded-2xl bg-muted/35 p-3">
              09:42 · API timeout recovered automatically
            </div>
            <div className="rounded-2xl bg-muted/35 p-3">
              08:11 · New admin role request pending review
            </div>
            <div className="rounded-2xl bg-muted/35 p-3">
              07:55 · AI symptom model v2.4 deployed
            </div>
          </CardContent>
        </GlassCard>
      </div>
    </div>,
  );
}

export function OnboardingPage() {
  const language = useLanguage();
  return routeFrame(
    language,
    "Профайл тохируулах",
    "Profile Setup Wizard",
    "Multi-step onboarding for health personalization",
    "Multi-step onboarding for health personalization",
    <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
      <GlassCard className="rounded-[26px]">
        <CardHeader>
          <CardDescription>{tx(language, "Step 2 of 4", "Step 2 of 4")}</CardDescription>
          <CardTitle>{tx(language, "Эхний профайл мэдээлэл", "Initial health profile")}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <Input placeholder={tx(language, "Нас", "Age")} className="h-12 rounded-2xl" />
          <Input placeholder={tx(language, "Хүйс", "Gender")} className="h-12 rounded-2xl" />
          <Input placeholder={tx(language, "Жин", "Weight")} className="h-12 rounded-2xl" />
          <Input placeholder={tx(language, "Өндөр", "Height")} className="h-12 rounded-2xl" />
          <Input
            placeholder={tx(language, "Архаг өвчин", "Existing conditions")}
            className="h-12 rounded-2xl md:col-span-2"
          />
          <Input
            placeholder={tx(language, "Амьдралын хэв маяг", "Lifestyle habits")}
            className="h-12 rounded-2xl md:col-span-2"
          />
          <div className="md:col-span-2 flex gap-3">
            <Button variant="outline" size="lg" className="flex-1">
              {tx(language, "Буцах", "Back")}
            </Button>
            <Button variant="hero" size="lg" className="flex-1">
              {tx(language, "Үргэлжлүүлэх", "Continue")}
            </Button>
          </div>
        </CardContent>
      </GlassCard>
      <GlassCard className="rounded-[26px] border-success/40">
        <CardHeader>
          <CardDescription>{tx(language, "Success state", "Success state")}</CardDescription>
          <CardTitle className="flex items-center gap-2 text-success">
            <Check className="h-5 w-5" />
            {tx(language, "Profile synced", "Profile synced")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            {tx(
              language,
              "AI personalization бэлэн боллоо. Дараагийн алхмаар risk baseline тооцно.",
              "AI personalization is ready. The next step will calculate your risk baseline.",
            )}
          </p>
          <div className="rounded-2xl bg-success/15 px-4 py-3 text-success-foreground">
            {tx(language, "Wearable төхөөрөмж холбох боломжтой", "Wearable connection available")}
          </div>
        </CardContent>
      </GlassCard>
    </div>,
  );
}

function AuthShell({
  titleMn,
  titleEn,
  subtitleMn,
  subtitleEn,
  children,
}: {
  titleMn: string;
  titleEn: string;
  subtitleMn: string;
  subtitleEn: string;
  children: React.ReactNode;
}) {
  const { language, theme, toggleLanguage, toggleTheme } = useAppPreferences();
  return (
    <div className="grid min-h-screen gap-4 overflow-x-hidden bg-background p-4 sm:p-6 lg:p-8 xl:grid-cols-[minmax(0,1fr)_minmax(380px,480px)]">
      <div className="surface-panel-strong min-w-0 rounded-[28px] border border-border/80 p-6 md:p-8 lg:p-10">
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="icon" onClick={toggleLanguage}>
            <MonitorDot className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={toggleTheme}>
            {theme === "dark" ? <Moon className="h-4 w-4" /> : <Heart className="h-4 w-4" />}
          </Button>
        </div>
        <div className="mt-8 max-w-2xl space-y-7 md:mt-12">
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
            Smart Health Mongolia
          </p>
          <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl xl:text-6xl">
            {tx(language, titleMn, titleEn)}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {tx(language, subtitleMn, subtitleEn)}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <MetricChip label={tx(language, "AI туслах", "AI assistant")} value="24/7" />
            <MetricChip label={tx(language, "Auth", "Auth")} value="E-Mon" />
            <MetricChip
              label={tx(language, "Mode", "Mode")}
              value={tx(language, "Хос хэл", "Bilingual")}
            />
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/20 px-4 py-2 transition hover:border-primary hover:text-primary"
            >
              <LogIn className="h-4 w-4" />
              {tx(language, "Нэвтрэх", "Login")}
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/20 px-4 py-2 transition hover:border-primary hover:text-primary"
            >
              <UserPlus className="h-4 w-4" />
              {tx(language, "Бүртгүүлэх", "Sign up")}
            </Link>
          </div>
        </div>
      </div>
      <div className="flex min-w-0 items-center justify-center">
        <div className="surface-panel w-full max-w-[520px] rounded-[28px] border border-border/80 p-6 md:p-8 lg:p-10">
          {children}
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  const language = useLanguage();
  const navigate = useNavigate();
  return (
    <AuthShell
      titleMn="AI эрүүл мэндийн платформд нэвтрэх"
      titleEn="Sign in to your AI healthcare workspace"
      subtitleMn="E-Mongolia баталгаажуулалттай үндсэн нэвтрэлт, email fallback болон biometric login UI."
      subtitleEn="Primary E-Mongolia authentication with email fallback and biometric-ready UI."
    >
      <div className="space-y-5">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
            {tx(language, "Нэвтрэх", "Login")}
          </p>
          <h2 className="mt-2 text-3xl font-bold text-foreground">
            {tx(language, "Тавтай морил", "Welcome back")}
          </h2>
        </div>
        <div className="grid gap-3 rounded-[24px] border border-border/70 bg-background/20 p-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-3 text-foreground">
            <Shield className="h-4 w-4 text-primary" />
            {tx(
              language,
              "Patient access ба Admin access тусдаа байна.",
              "Patient access and Admin access are separated.",
            )}
          </div>
          <Link to="/admin" className="inline-flex items-center gap-2 text-primary">
            <BadgeCheck className="h-4 w-4" />
            {tx(language, "Админ самбар руу шилжих", "Go to admin panel")}
          </Link>
        </div>
        <Button
          variant="hero"
          size="lg"
          className="w-full justify-center"
          onClick={() => navigate({ to: "/dashboard" })}
        >
          {tx(language, "E-Mongolia-р нэвтрэх", "Continue with E-Mongolia")}
        </Button>
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          {tx(language, "эсвэл", "or")}
          <span className="h-px flex-1 bg-border" />
        </div>
        <Input className="h-12 rounded-2xl" placeholder={tx(language, "Email", "Email")} />
        <Input
          className="h-12 rounded-2xl"
          type="password"
          placeholder={tx(language, "Нууц үг", "Password")}
        />
        <div className="flex items-center justify-between text-sm">
          <Link to="/forgot-password" className="text-primary">
            {tx(language, "OTP баталгаажуулалт", "OTP verification")}
          </Link>
          <Link to="/forgot-password" className="text-muted-foreground hover:text-primary">
            {tx(language, "Нууц үг мартсан", "Forgot password")}
          </Link>
        </div>
        <Button
          variant="outline"
          size="lg"
          className="w-full justify-center"
          onClick={() => navigate({ to: "/dashboard" })}
        >
          {tx(language, "Email-ээр нэвтрэх", "Sign in with email")}
        </Button>
        <div className="rounded-2xl bg-accent/50 px-4 py-3 text-sm text-accent-foreground">
          <span className="inline-flex items-center gap-2">
            <Fingerprint className="h-4 w-4" />
            {tx(
              language,
              "Mobile дээр biometric login enabled төлөвтэй харагдана.",
              "Biometric login is shown as enabled on mobile.",
            )}
          </span>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          {tx(language, "Аккаунтгүй юу?", "No account yet?")}{" "}
          <Link to="/signup" className="text-primary">
            {tx(language, "Бүртгүүлэх", "Create account")}
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

export function SignUpPage() {
  const language = useLanguage();
  const navigate = useNavigate();
  return (
    <AuthShell
      titleMn="Шинэ хэрэглэгчийн бүртгэл"
      titleEn="Create your healthcare account"
      subtitleMn="Анхны onboarding-тай холбогдсон бүртгэлийн урсгал."
      subtitleEn="Registration flow connected to first-time onboarding."
    >
      <div className="space-y-4">
        <h2 className="text-3xl font-bold">{tx(language, "Бүртгүүлэх", "Sign up")}</h2>
        <div className="rounded-[24px] border border-border/70 bg-background/20 p-4 text-sm text-muted-foreground">
          <p className="flex items-center gap-2 text-foreground">
            <UserPlus className="h-4 w-4 text-primary" />
            {tx(
              language,
              "Бүртгэл үүсгэсний дараа onboarding шууд эхэлнэ.",
              "Onboarding starts immediately after account creation.",
            )}
          </p>
        </div>
        <Input className="h-12 rounded-2xl" placeholder={tx(language, "Овог нэр", "Full name")} />
        <Input className="h-12 rounded-2xl" placeholder={tx(language, "Email", "Email")} />
        <Input className="h-12 rounded-2xl" placeholder={tx(language, "Утас", "Phone")} />
        <Input
          className="h-12 rounded-2xl"
          type="password"
          placeholder={tx(language, "Нууц үг", "Password")}
        />
        <Button
          variant="hero"
          size="lg"
          className="w-full"
          onClick={() => navigate({ to: "/onboarding" })}
        >
          {tx(
            language,
            "Бүртгэл үүсгээд onboarding эхлүүлэх",
            "Create account and start onboarding",
          )}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          {tx(language, "Өмнө нь бүртгэлтэй юу?", "Already have an account?")}{" "}
          <Link to="/login" className="text-primary">
            {tx(language, "Нэвтрэх", "Login")}
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const language = useLanguage();
  const navigate = useNavigate();
  return (
    <AuthShell
      titleMn="Нууц үг сэргээх"
      titleEn="Reset your password"
      subtitleMn="OTP баталгаажуулалт болон email fallback UI."
      subtitleEn="OTP verification and email fallback UI."
    >
      <div className="space-y-4">
        <h2 className="text-3xl font-bold">{tx(language, "Сэргээх хүсэлт", "Recovery request")}</h2>
        <Input
          className="h-12 rounded-2xl"
          placeholder={tx(
            language,
            "Email эсвэл регистртэй холбоотой дугаар",
            "Email or linked number",
          )}
        />
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <Input key={index} className="h-12 rounded-2xl text-center" maxLength={1} />
          ))}
        </div>
        <Button
          variant="hero"
          size="lg"
          className="w-full"
          onClick={() => navigate({ to: "/login" })}
        >
          {tx(language, "OTP шалгаад үргэлжлүүлэх", "Verify OTP and continue")}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          {tx(language, "Нэвтрэх дэлгэц рүү буцах", "Back to login")}{" "}
          <Link to="/login" className="text-primary">
            {tx(language, "Нэвтрэх", "Login")}
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

function MetricChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-background/25 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-lg font-semibold text-foreground">{value}</p>
    </div>
  );
}

function ChecklistItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-muted/30 px-4 py-3">
      <div className="mt-1 rounded-full bg-primary/15 p-1 text-primary">
        <Check className="h-3 w-3" />
      </div>
      <div>{children}</div>
    </div>
  );
}

function ChartCard({
  title,
  children,
  compact = false,
}: {
  title: string;
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <GlassCard>
      <CardHeader className={compact ? "pb-2" : undefined}>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className={compact ? "pt-0" : undefined}>{children}</CardContent>
    </GlassCard>
  );
}

function SettingRow({
  label,
  value,
  onClick,
}: {
  label: string;
  value: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-2xl border border-border/70 bg-background/25 px-4 py-3 text-left transition hover:border-primary"
    >
      <span className="text-foreground">{label}</span>
      <span className="text-muted-foreground">{value}</span>
    </button>
  );
}
