"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  MessageCircle,
  GraduationCap,
  FileText,
  Users,
  Info,
  Menu,
  X,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useTranslation, type Locale } from "@/lib/i18n";

type NavKey = "dashboard" | "topics" | "practice" | "exams" | "tutors" | "aiTutor" | "about";

const navItems: { href: string; labelKey: NavKey; icon: typeof LayoutDashboard }[] = [
  { href: "/", labelKey: "dashboard", icon: LayoutDashboard },
  { href: "/topics", labelKey: "topics", icon: BookOpen },
  { href: "/practice", labelKey: "practice", icon: GraduationCap },
  { href: "/exams", labelKey: "exams", icon: FileText },
  { href: "/network", labelKey: "tutors", icon: Users },
  { href: "/chat", labelKey: "aiTutor", icon: MessageCircle },
  { href: "/about", labelKey: "about", icon: Info },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, locale, setLocale } = useTranslation();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const toggleLanguage = () => {
    setLocale(locale === "en" ? "zh" : "en");
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 md:hidden bg-primary text-white p-2 rounded-lg shadow-lg"
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-primary-dark flex flex-col z-40 transition-transform duration-300",
          "md:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo / Brand */}
        <div className="p-6 border-b border-white/10">
          <Link href="/" onClick={() => setMobileOpen(false)}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <span className="text-primary-dark font-bold text-lg">T</span>
              </div>
              <div>
                <h1 className="text-white font-bold text-lg tracking-tight">
                  {t.common.appName}
                </h1>
                <p className="text-white/50 text-xs">{t.common.tagline}</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/60 hover:bg-white/8 hover:text-white/90"
                )}
              >
                <Icon size={18} strokeWidth={active ? 2.5 : 2} />
                {t.nav[item.labelKey]}
                {active && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Language Switcher */}
        <div className="px-3 pb-2">
          <button
            onClick={toggleLanguage}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:bg-white/8 hover:text-white/90 transition-all duration-200"
          >
            <Globe size={18} />
            <span className="flex-1 text-left">{t.language.label}</span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white/80">
              {locale === "en" ? t.language.zh : t.language.en}
            </span>
          </button>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <div className="bg-white/5 rounded-xl p-4">
            <p className="text-accent text-xs font-semibold mb-1">{t.common.aisbEdition}</p>
            <p className="text-white/40 text-xs leading-relaxed">
              {t.common.aisbCustomized}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
