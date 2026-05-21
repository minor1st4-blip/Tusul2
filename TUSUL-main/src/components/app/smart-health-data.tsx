import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Bell,
  BrainCircuit,
  Building2,
  FileHeart,
  Gauge,
  HeartPulse,
  LayoutDashboard,
  LifeBuoy,
  MapPinned,
  Pill,
  Settings,
  ShieldCheck,
  Stethoscope,
  UserCog,
} from "lucide-react";

import type { AppLanguage } from "./app-provider";

export function tx(language: AppLanguage, mn: string, en: string) {
  return language === "mn" ? mn : en;
}

export type NavItem = {
  to: string;
  icon: LucideIcon;
  labelMn: string;
  labelEn: string;
};

export const navItems: NavItem[] = [
  { to: "/dashboard", icon: LayoutDashboard, labelMn: "Хянах самбар", labelEn: "Dashboard" },
  {
    to: "/symptom-checker",
    icon: BrainCircuit,
    labelMn: "Шинж тэмдэг",
    labelEn: "Symptom Checker",
  },
  { to: "/diagnosis-results", icon: Gauge, labelMn: "AI дүн", labelEn: "AI Results" },
  { to: "/medical-history", icon: FileHeart, labelMn: "Түүх", labelEn: "Medical History" },
  { to: "/analytics", icon: Activity, labelMn: "Аналитик", labelEn: "Analytics" },
  {
    to: "/mental-health",
    icon: HeartPulse,
    labelMn: "Сэтгэцийн эрүүл мэнд",
    labelEn: "Mental Health",
  },
  { to: "/medication", icon: Pill, labelMn: "Эмчилгээ", labelEn: "Medication" },
  { to: "/consultation", icon: Stethoscope, labelMn: "Эмч", labelEn: "Consultation" },
  { to: "/facilities", icon: MapPinned, labelMn: "Эмнэлэг ба эмийн сан", labelEn: "Facilities" },
  { to: "/reports", icon: ShieldCheck, labelMn: "Тайлан", labelEn: "Reports" },
  { to: "/notifications", icon: Bell, labelMn: "Мэдэгдэл", labelEn: "Notifications" },
  { to: "/settings", icon: Settings, labelMn: "Тохиргоо", labelEn: "Settings" },
  { to: "/support", icon: LifeBuoy, labelMn: "Тусламж", labelEn: "Support" },
];

export const adminNavItems: NavItem[] = [
  { to: "/admin", icon: UserCog, labelMn: "Админ самбар", labelEn: "Admin Panel" },
  {
    to: "/dashboard",
    icon: LayoutDashboard,
    labelMn: "Хэрэглэгчийн хэсэг",
    labelEn: "Patient App",
  },
];

export const kpis = [
  {
    value: "82",
    delta: "+6%",
    labelMn: "AI Health Score",
    labelEn: "AI Health Score",
    detailMn: "Сүүлийн 7 хоногт сайжирсан",
    detailEn: "Improved in the last 7 days",
  },
  {
    value: "74 bpm",
    delta: "Live",
    labelMn: "Зүрхний хэм",
    labelEn: "Heart Rate",
    detailMn: "Тогтвортой хэвийн түвшин",
    detailEn: "Stable normal range",
  },
  {
    value: "96%",
    delta: "+1%",
    labelMn: "Хүчилтөрөгч",
    labelEn: "Oxygen",
    detailMn: "Одоогийн ханалт",
    detailEn: "Current saturation",
  },
  {
    value: "Medium",
    delta: "2 alerts",
    labelMn: "Эрсдэлийн түвшин",
    labelEn: "Risk Level",
    detailMn: "Ханиад/астмын хяналт",
    detailEn: "Cold/asthma monitoring",
  },
];

export const quickAlerts = [
  {
    tone: "status-high",
    titleMn: "Амьсгалын эрсдэлийн анхааруулга",
    titleEn: "Respiratory risk alert",
    bodyMn: "Ханиалгах ба амьсгал давчдах шинж нэмэгдсэн тул эмчтэй холбогдохыг зөвлөж байна.",
    bodyEn: "Coughing and shortness of breath have increased; doctor review is recommended.",
  },
  {
    tone: "status-medium",
    titleMn: "Ус уух сануулга",
    titleEn: "Hydration reminder",
    bodyMn: "Өнөөдрийн усны зорилгын 62%-д хүрсэн байна.",
    bodyEn: "You have reached 62% of today’s hydration goal.",
  },
  {
    tone: "status-info",
    titleMn: "Уулзалтын сануулга",
    titleEn: "Appointment reminder",
    bodyMn: "Маргааш 10:30-д уушгины эмчтэй онлайн уулзалттай.",
    bodyEn: "You have a pulmonology video appointment tomorrow at 10:30.",
  },
];

export const bodyZones = [
  { key: "head", top: "12%", left: "48%", labelMn: "Толгой", labelEn: "Head" },
  { key: "chest", top: "34%", left: "50%", labelMn: "Цээж", labelEn: "Chest" },
  { key: "abdomen", top: "52%", left: "50%", labelMn: "Хэвлий", labelEn: "Abdomen" },
  { key: "arm", top: "38%", left: "28%", labelMn: "Гар", labelEn: "Arm" },
  { key: "leg", top: "78%", left: "48%", labelMn: "Хөл", labelEn: "Leg" },
];

export const symptomSuggestions = [
  ["Халуурах", "Fever"],
  ["Толгой өвдөх", "Headache"],
  ["Амьсгал давчдах", "Shortness of breath"],
  ["Хоолой өвдөх", "Sore throat"],
  ["Ядрах", "Fatigue"],
  ["Зүрх дэлсэх", "Palpitations"],
];

export const diseaseProbabilities = [
  { nameMn: "Амьсгалын замын халдвар", nameEn: "Respiratory infection", value: 78, status: "high" },
  { nameMn: "Астмын сэдрэл", nameEn: "Asthma flare", value: 54, status: "medium" },
  { nameMn: "Харшлын урвал", nameEn: "Allergic response", value: 31, status: "low" },
];

export const historyRecords = [
  {
    date: "2026-04-21",
    risk: "High",
    riskMn: "Өндөр",
    symptomsMn: "Ханиалгах, амьсгал давчдах",
    symptomsEn: "Cough, shortness of breath",
  },
  {
    date: "2026-04-18",
    risk: "Medium",
    riskMn: "Дунд",
    symptomsMn: "Толгой өвдөх, халуурах",
    symptomsEn: "Headache, fever",
  },
  {
    date: "2026-04-13",
    risk: "Low",
    riskMn: "Бага",
    symptomsMn: "Ядаргаа",
    symptomsEn: "Fatigue",
  },
];

export const doctorCards = [
  {
    name: "Dr. Naran Bat",
    specialtyMn: "Уушгины эмч",
    specialtyEn: "Pulmonologist",
    rating: 4.9,
    experienceMn: "12 жил",
    experienceEn: "12 years",
    availabilityMn: "Өнөөдөр 14:00",
    availabilityEn: "Today 14:00",
  },
  {
    name: "Dr. Saruul Erdene",
    specialtyMn: "Дотор",
    specialtyEn: "Internal medicine",
    rating: 4.8,
    experienceMn: "9 жил",
    experienceEn: "9 years",
    availabilityMn: "Маргааш 09:30",
    availabilityEn: "Tomorrow 09:30",
  },
  {
    name: "Dr. Enkhjin Oyuna",
    specialtyMn: "Сэтгэл засал",
    specialtyEn: "Mental wellness",
    rating: 4.7,
    experienceMn: "7 жил",
    experienceEn: "7 years",
    availabilityMn: "Онлайн бэлэн",
    availabilityEn: "Online now",
  },
];

export const facilities = [
  {
    name: "Intermed Hospital",
    typeMn: "Эмнэлэг",
    typeEn: "Hospital",
    distance: "2.1 km",
    statusMn: "Нээлттэй",
    statusEn: "Open",
    rating: 4.8,
  },
  {
    name: "SOS Medica",
    typeMn: "Клиник",
    typeEn: "Clinic",
    distance: "3.4 km",
    statusMn: "24/7",
    statusEn: "24/7",
    rating: 4.6,
  },
  {
    name: "Monos Pharmacy",
    typeMn: "Эмийн сан",
    typeEn: "Pharmacy",
    distance: "0.8 km",
    statusMn: "22:00 хүртэл",
    statusEn: "Open until 22:00",
    rating: 4.5,
  },
];

export const notificationsFeed = [
  {
    categoryMn: "Эрсдэл",
    categoryEn: "Risk",
    titleMn: "Хүчилтөрөгчийн түвшин буурах хандлагатай байна",
    titleEn: "Oxygen saturation is trending downward",
    time: "5m ago",
  },
  {
    categoryMn: "Сануулга",
    categoryEn: "Reminder",
    titleMn: "Оройн эмээ 21:00 цагт ууна",
    titleEn: "Take evening medication at 21:00",
    time: "1h ago",
  },
  {
    categoryMn: "Систем",
    categoryEn: "System",
    titleMn: "AI загвар шинэчлэгдэж оношилгооны тайлбар сайжирлаа",
    titleEn: "AI model updated with better diagnostic explanations",
    time: "Yesterday",
  },
];
