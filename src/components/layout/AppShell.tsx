"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  TrendingUp,
  Award,
  User,
  MessageCircle,
  LayoutDashboard,
  Settings,
  LogOut,
} from "lucide-react";
import { SafiLogo } from "@/components/brand/SafiLogo";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useApp } from "@/context/AppProviders";
import { motion } from "framer-motion";
import { employee } from "@/data/mockData";
import { cn } from "@/lib/utils";

const traineeNav = [
  { href: "/dashboard", icon: Home, labelKey: "dashboard" as const },
  { href: "/library", icon: BookOpen, labelKey: "library" as const },
  { href: "/progress", icon: TrendingUp, labelKey: "progress" as const },
  { href: "/certificates", icon: Award, labelKey: "certificates" as const },
  { href: "/profile", icon: User, labelKey: "profile" as const },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t, locale, role, setAuthenticated } = useApp();
  const name = locale === "ar" ? employee.nameAr : employee.name;

  const extraLinks =
    role === "manager"
      ? [{ href: "/manager", icon: LayoutDashboard, label: t.manager }]
      : role === "admin"
        ? [
            { href: "/manager", icon: LayoutDashboard, label: t.manager },
            { href: "/admin", icon: Settings, label: t.admin },
          ]
        : [];

  return (
    <div className="min-h-screen bg-cream flex">
      <aside className="hidden lg:flex flex-col w-64 border-e border-chocolate/10 bg-white/60 backdrop-blur-xl fixed inset-y-0 start-0 z-40">
        <div className="p-6 border-b border-chocolate/10">
          <SafiLogo size="sm" />
          <p className="text-[10px] text-chocolate/50 mt-2 tracking-wide">{t.tagline}</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {traineeNav.map(({ href, icon: Icon, labelKey }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  active
                    ? "bg-chocolate text-white shadow-md"
                    : "text-chocolate/70 hover:bg-chocolate/5"
                )}
              >
                <Icon className="w-5 h-5" />
                {t[labelKey]}
              </Link>
            );
          })}
          {extraLinks.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                pathname === href
                  ? "bg-turquoise text-white"
                  : "text-chocolate/70 hover:bg-chocolate/5"
              )}
            >
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          ))}
          <Link
            href="/coach"
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all mt-4 border border-dashed border-turquoise/40",
              pathname === "/coach"
                ? "bg-turquoise/20 text-chocolate"
                : "text-chocolate/70 hover:bg-turquoise/10"
            )}
          >
            <MessageCircle className="w-5 h-5 text-turquoise" />
            {t.coach}
          </Link>
        </nav>
        <div className="p-4 border-t border-chocolate/10">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={employee.photo}
              alt=""
              className="w-10 h-10 rounded-full object-cover ring-2 ring-turquoise/30"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{name}</p>
              <p className="text-xs text-chocolate/50">{employee.xp} XP</p>
            </div>
          </div>
          <LanguageToggle />
          <button
            onClick={() => setAuthenticated(false)}
            className="mt-3 flex items-center gap-2 text-xs text-chocolate/50 hover:text-chocolate w-full"
          >
            <LogOut className="w-4 h-4" />
            {t.logout}
          </button>
        </div>
      </aside>

      <div className="flex-1 lg:ms-64 flex flex-col min-h-screen">
        <header className="lg:hidden sticky top-0 z-30 glass-card border-b border-chocolate/10 px-4 py-3 flex items-center justify-between">
          <SafiLogo size="sm" />
          <LanguageToggle />
        </header>
        <main className="flex-1 p-4 lg:p-8 pb-24 lg:pb-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 glass-card border-t border-chocolate/10 safe-area-pb">
        <div className="flex justify-around items-center py-2 px-1">
          {traineeNav.map(({ href, icon: Icon, labelKey }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} className="flex flex-col items-center py-2 px-3 relative">
                {active && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -top-1 w-8 h-1 bg-turquoise rounded-full"
                  />
                )}
                <Icon
                  className={cn("w-5 h-5", active ? "text-turquoise" : "text-chocolate/40")}
                />
                <span
                  className={cn(
                    "text-[10px] mt-1 font-medium",
                    active ? "text-chocolate" : "text-chocolate/40"
                  )}
                >
                  {t[labelKey]}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
