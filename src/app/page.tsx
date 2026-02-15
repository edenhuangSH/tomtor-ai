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
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getProfile, saveProfile, getAllProgress, getStreak, getRecentActivity } from "@/lib/storage";
import { topics } from "@/lib/topics-data";
import { UserProfile, IBCourse, COURSE_LABELS } from "@/types";
import CourseSelector from "@/components/layout/CourseSelector";

export default function Dashboard() {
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
              Welcome to TomTor AI
            </h1>
            <p className="text-muted">
              Your personal IB Math tutor — made for AISB students
            </p>
          </div>

          <div className="bg-surface rounded-2xl border border-border p-6 space-y-5 shadow-sm">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                What&apos;s your name?
              </label>
              <input
                type="text"
                value={setupName}
                onChange={(e) => setSetupName(e.target.value)}
                placeholder="Enter your first name"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                onKeyDown={(e) => e.key === "Enter" && handleSetup()}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Which IB Math course are you taking?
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
              Get Started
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
          Welcome back, {profile?.name}! 👋
        </h1>
        <p className="text-muted mt-1">
          {profile?.course ? COURSE_LABELS[profile.course] : ""} · AISB
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up">
        <StatCard
          icon={Target}
          label="Problems Solved"
          value={stats.totalAttempted}
          color="text-blue-600"
          bg="bg-blue-50"
        />
        <StatCard
          icon={TrendingUp}
          label="Accuracy"
          value={`${accuracy}%`}
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
        <StatCard
          icon={Flame}
          label="Day Streak"
          value={stats.streak}
          color="text-orange-600"
          bg="bg-orange-50"
        />
        <StatCard
          icon={BookOpen}
          label="Topics Covered"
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
          title="Browse Topics"
          description="Explore the full IB Math syllabus organized by unit"
          color="bg-primary"
        />
        <QuickAction
          href="/practice"
          icon={GraduationCap}
          title="Start Practicing"
          description="Jump into practice problems with step-by-step solutions"
          color="bg-emerald-600"
        />
        <QuickAction
          href="/chat"
          icon={MessageCircle}
          title="Ask AI Tutor"
          description="Get instant help from your personal math tutor"
          color="bg-accent-dark"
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
                ? "Ready to start your IB Math journey?"
                : stats.streak >= 3
                ? `Amazing! ${stats.streak}-day streak! 🔥`
                : "Keep up the great work!"}
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              {stats.totalAttempted === 0
                ? "Pick a topic from the syllabus and solve your first practice problem. TomTor AI will guide you every step of the way."
                : `You've solved ${stats.totalAttempted} problems across ${stats.topicsPracticed} topics. ${
                    stats.recentCount > 0
                      ? `This week alone, you practiced ${stats.recentCount} problems!`
                      : "Try to practice a few problems today!"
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
}: {
  href: string;
  icon: React.ComponentType<{ size?: number }>;
  title: string;
  description: string;
  color: string;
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
        Go <ArrowRight size={14} />
      </div>
    </Link>
  );
}
