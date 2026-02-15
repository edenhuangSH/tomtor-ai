"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  MessageCircle,
  GraduationCap,
  TrendingUp,
  Target,
  Flame,
  ArrowRight,
  Sparkles,
  FileText,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getProfile, saveProfile, getAllProgress, getStreak, getRecentActivity } from "@/lib/storage";
import { topics } from "@/lib/topics-data";
import { UserProfile, IBCourse, COURSE_LABELS } from "@/types";
import CourseSelector from "@/components/layout/CourseSelector";
import { useTranslation, tpl } from "@/lib/i18n";

export default function Dashboard() {
  const { t } = useTranslation();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [showSetup, setShowSetup] = useState(false);
  const [setupName, setSetupName] = useState("");
  const [setupCourse, setSetupCourse] = useState<IBCourse>("AA_SL");
  const [stats, setStats] = useState({
    totalAttempted: 0,
    totalCorrect: 0,
    topicsPracticed: 0,
    streak: 0,
    recentCount: 0,
  });

  useEffect(() => {
    const p = getProfile();
    if (p && p.setupComplete) {
      setProfile(p);
      loadStats();
    } else {
      setShowSetup(true);
    }
  }, []);

  function loadStats() {
    const allProgress = getAllProgress();
    const streak = getStreak();
    const recent = getRecentActivity(7);
    setStats({
      totalAttempted: allProgress.reduce((s, p) => s + p.attempted, 0),
      totalCorrect: allProgress.reduce((s, p) => s + p.correct, 0),
      topicsPracticed: allProgress.length,
      streak,
      recentCount: recent.length,
    });
  }

  function handleSetup() {
    if (!setupName.trim()) return;
    const newProfile: UserProfile = {
      name: setupName.trim(),
      course: setupCourse,
      setupComplete: true,
    };
    saveProfile(newProfile);
    setProfile(newProfile);
    setShowSetup(false);
  }

  // Onboarding screen
  if (showSetup) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full animate-fade-in">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-accent mx-auto flex items-center justify-center mb-4">
              <span className="text-primary-dark font-bold text-2xl">T</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {t.onboarding.welcome}
            </h1>
            <p className="text-muted">
              {t.onboarding.subtitle}
            </p>
          </div>

          <div className="bg-surface rounded-2xl border border-border p-6 space-y-5 shadow-sm">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t.onboarding.whatsYourName}
              </label>
              <input
                type="text"
                value={setupName}
                onChange={(e) => setSetupName(e.target.value)}
                placeholder={t.onboarding.enterFirstName}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                onKeyDown={(e) => e.key === "Enter" && handleSetup()}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t.onboarding.whichCourse}
              </label>
              <CourseSelector selected={setupCourse} onChange={setSetupCourse} />
            </div>

            <button
              onClick={handleSetup}
              disabled={!setupName.trim()}
              className={cn(
                "w-full py-3 rounded-xl font-semibold text-white transition-all duration-200",
                setupName.trim()
                  ? "bg-primary hover:bg-primary-light shadow-md hover:shadow-lg"
                  : "bg-muted/30 cursor-not-allowed"
              )}
            >
              {t.onboarding.getStarted}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const accuracy =
    stats.totalAttempted > 0
      ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100)
      : 0;

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          {tpl(t.dashboard.welcomeBack, { name: profile?.name || "" })}
        </h1>
        <p className="text-muted mt-1">
          {profile?.course ? COURSE_LABELS[profile.course] : ""} · {t.common.aisb}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up">
        <StatCard
          icon={Target}
          label={t.dashboard.problemsSolved}
          value={stats.totalAttempted}
          color="text-blue-600"
          bg="bg-blue-50"
        />
        <StatCard
          icon={TrendingUp}
          label={t.dashboard.accuracy}
          value={`${accuracy}%`}
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
        <StatCard
          icon={Flame}
          label={t.dashboard.dayStreak}
          value={stats.streak}
          color="text-orange-600"
          bg="bg-orange-50"
        />
        <StatCard
          icon={BookOpen}
          label={t.dashboard.topicsCovered}
          value={`${stats.topicsPracticed}/${topics.length}`}
          color="text-purple-600"
          bg="bg-purple-50"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        <QuickAction
          href="/topics"
          icon={BookOpen}
          title={t.dashboard.browseTopics}
          description={t.dashboard.browseTopicsDesc}
          color="bg-primary"
          goLabel={t.common.go}
        />
        <QuickAction
          href="/practice"
          icon={GraduationCap}
          title={t.dashboard.startPracticing}
          description={t.dashboard.startPracticingDesc}
          color="bg-emerald-600"
          goLabel={t.common.go}
        />
        <QuickAction
          href="/chat"
          icon={MessageCircle}
          title={t.dashboard.askAiTutor}
          description={t.dashboard.askAiTutorDesc}
          color="bg-accent-dark"
          goLabel={t.common.go}
        />
      </div>

      {/* New Feature Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <QuickAction
          href="/exams"
          icon={FileText}
          title={t.dashboard.practiceExams}
          description={t.dashboard.practiceExamsDesc}
          color="bg-violet-600"
          goLabel={t.common.go}
        />
        <QuickAction
          href="/network"
          icon={Users}
          title={t.dashboard.tutorNetwork}
          description={t.dashboard.tutorNetworkDesc}
          color="bg-indigo-600"
          goLabel={t.common.go}
        />
      </div>

      {/* Motivational Section */}
      <div className="bg-gradient-to-br from-primary to-primary-light rounded-2xl p-6 md:p-8 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">
              {stats.totalAttempted === 0
                ? t.dashboard.readyToStart
                : stats.streak >= 3
                ? tpl(t.dashboard.amazingStreak, { streak: stats.streak })
                : t.dashboard.keepUpGreatWork}
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              {stats.totalAttempted === 0
                ? t.dashboard.readyToStartDesc
                : `${tpl(t.dashboard.solvedStats, {
                    attempted: stats.totalAttempted,
                    topics: stats.topicsPracticed,
                  })}${
                    stats.recentCount > 0
                      ? tpl(t.dashboard.thisWeekPracticed, { count: stats.recentCount })
                      : t.dashboard.tryPracticeToday
                  }`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────────

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  bg,
}: {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  value: string | number;
  color: string;
  bg: string;
}) {
  return (
    <div className="bg-surface rounded-2xl border border-border p-4 md:p-5">
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", bg)}>
        <Icon size={18} />
      </div>
      <p className={cn("text-2xl font-bold", color)}>{value}</p>
      <p className="text-xs text-muted mt-1">{label}</p>
    </div>
  );
}

function QuickAction({
  href,
  icon: Icon,
  title,
  description,
  color,
  goLabel,
}: {
  href: string;
  icon: React.ComponentType<{ size?: number }>;
  title: string;
  description: string;
  color: string;
  goLabel: string;
}) {
  return (
    <Link
      href={href}
      className="group bg-surface rounded-2xl border border-border p-5 hover:shadow-md transition-all duration-200 hover:border-primary/20"
    >
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4", color)}>
        <Icon size={18} />
      </div>
      <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
      <div className="flex items-center gap-1 text-primary text-sm font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
        {goLabel} <ArrowRight size={14} />
      </div>
    </Link>
  );
}
