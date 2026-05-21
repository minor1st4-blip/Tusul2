import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useLocation } from "@/lib/router-adapter";
import {
  Bell,
  Bot,
  ChevronLeft,
  Globe,
  Menu,
  MoonStar,
  Search,
  SunMedium,
  UserCircle2,
  WifiOff,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { useAppPreferences } from "./app-provider";
import { navItems as defaultNavItems, tx, type NavItem } from "./smart-health-data";
import { SecureBadge } from "./smart-health-ui";

export function SmartHealthShell({
  title,
  subtitle,
  children,
  navItems = defaultNavItems,
  brandTitle = "Smart Health",
  brandSubtitle = "Mongolia",
  profileName = "Naraa B.",
  profileFullName = "Naraa Batbayar",
  profileVerificationLabel,
  profileMeta,
  sidebarFooter,
  rightRail,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  navItems?: NavItem[];
  brandTitle?: string;
  brandSubtitle?: string;
  profileName?: string;
  profileFullName?: string;
  profileVerificationLabel?: string;
  profileMeta?: Array<{ label: string; value: string }>;
  sidebarFooter?: ReactNode;
  rightRail?: ReactNode | false;
}) {
  const location = useLocation();
  const { language, theme, toggleLanguage, toggleTheme } = useAppPreferences();
  const [collapsed, setCollapsed] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const resolvedProfileVerificationLabel =
    profileVerificationLabel ?? tx(language, "E-Mongolia баталгаажсан", "E-Mongolia verified");
  const resolvedProfileMeta = profileMeta ?? [
    { label: tx(language, "Түвшин", "Plan"), value: "Pro Care" },
    { label: tx(language, "Биометр", "Biometric"), value: "Enabled" },
  ];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => setIsOnline(window.navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  const sidebarWidth = useMemo(() => (collapsed ? "md:w-[90px]" : "md:w-[280px]"), [collapsed]);

  return (
    <div className="min-h-screen bg-background/80 text-foreground">
      <div className="mx-auto flex min-h-screen max-w-[1720px] gap-4 px-3 py-3 sm:px-4 lg:px-5">
        <aside
          className={cn(
            "surface-sidebar hidden shrink-0 rounded-[26px] border border-sidebar-border/80 p-4 md:flex md:flex-col",
            sidebarWidth,
          )}
        >
          <div className="flex items-center justify-between gap-3 pb-5">
            <div className={cn("min-w-0", collapsed && "hidden")}>
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                {brandTitle}
              </p>
              <h1 className="text-xl font-bold text-gradient-brand">{brandSubtitle}</h1>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCollapsed((value) => !value)}
              aria-label="toggle sidebar"
            >
              <ChevronLeft className={cn("transition-transform", collapsed && "rotate-180")} />
            </Button>
          </div>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => {
              const label = tx(language, item.labelMn, item.labelEn);
              const Icon = item.icon;
              const active = location.pathname === item.to;
              return (
                <Link key={item.to} to={item.to} className="block">
                  <Button
                    variant="sidebar"
                    data-active={active}
                    className={cn(
                      "h-11 w-full justify-start rounded-2xl px-3",
                      collapsed && "justify-center px-0",
                    )}
                  >
                    <Icon className={cn("h-4 w-4", active && "text-primary")} />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </Button>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-3 pt-4">
            {!collapsed && <SecureBadge language={language} />}
            {sidebarFooter ?? (
              <div className="surface-panel rounded-2xl border border-border/70 p-3 text-sm text-muted-foreground">
                <p className="font-semibold text-foreground">
                  {tx(language, "Сессийн таймер", "Session timer")}
                </p>
                <p className="mt-1">
                  {tx(
                    language,
                    "14 минутын дараа дахин баталгаажуулна",
                    "Re-authentication in 14 minutes",
                  )}
                </p>
              </div>
            )}
          </div>
        </aside>

        <div className="flex min-h-[calc(100vh-1.5rem)] flex-1 flex-col gap-4">
          <header
            className="surface-panel sticky top-3 z-20 rounded-[26px] border border-border/80 px-4 py-3"
            aria-label={title}
          >
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="shrink-0 md:hidden"
                  onClick={() => setCollapsed((value) => !value)}
                >
                  <Menu />
                </Button>
                <span className="sr-only">
                  {title}. {subtitle}
                </span>
                <div className="relative w-full max-w-2xl">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    className="h-11 rounded-2xl border-border/70 bg-panel pl-10"
                    placeholder={tx(
                      language,
                      "Өвчтөн, онош, эмч хайх",
                      "Search patients, diagnoses, doctors",
                    )}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleLanguage}
                  aria-label="toggle language"
                >
                  <Globe />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleTheme}
                  aria-label="toggle theme"
                >
                  {theme === "dark" ? <SunMedium /> : <MoonStar />}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="relative"
                  aria-label="notifications"
                >
                  <Bell />
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary soft-pulse" />
                </Button>
                <div className="relative">
                  <Button
                    variant="outline"
                    className="h-11 rounded-2xl px-3"
                    onClick={() => setIsProfileOpen((value) => !value)}
                  >
                    <UserCircle2 className="h-5 w-5 text-primary" />
                    <span className="hidden sm:inline-flex">{profileName}</span>
                  </Button>
                  {isProfileOpen && (
                    <div className="surface-panel-strong absolute right-0 top-14 z-30 w-64 rounded-2xl border border-border/70 p-4 shadow-[var(--shadow-glow)]">
                      <p className="font-semibold text-foreground">{profileFullName}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {resolvedProfileVerificationLabel}
                      </p>
                      <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                        {resolvedProfileMeta.map((item) => (
                          <div key={item.label} className="flex items-center justify-between">
                            <span>{item.label}</span>
                            <span className="text-foreground">{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          {!isOnline && (
            <div className="surface-panel flex items-center gap-3 rounded-2xl border border-warning/40 px-4 py-3 text-sm text-warning-foreground">
              <WifiOff className="h-4 w-4" />
              <span>
                {tx(
                  language,
                  "Оффлайн горим идэвхтэй. Сүүлийн синк хийгдсэн өгөгдөл харагдаж байна.",
                  "Offline mode active. Showing the latest synced data.",
                )}
              </span>
            </div>
          )}

          <main
            className={cn(
              "flex-1 pb-16",
              rightRail && "grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]",
            )}
          >
            <div className="space-y-4">{children}</div>
            {rightRail}
          </main>
        </div>
      </div>

      <Link
        to="/ai-chat"
        className="surface-panel-strong fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full border border-border/80 text-primary shadow-[var(--shadow-glow)] transition-transform hover:scale-105"
        aria-label="floating chatbot"
      >
        <Bot className="h-6 w-6" />
      </Link>
    </div>
  );
}
