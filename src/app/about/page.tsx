"use client";

import {
  BookOpen,
  GraduationCap,
  MessageCircle,
  BarChart3,
  FileText,
  Users,
  Sparkles,
  Globe,
  Heart,
  Lightbulb,
  Rocket,
  Target,
  Code,
  Layers,
  Brain,
  TrendingUp,
  MapPin,
  Calendar,
  Quote,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-12 pb-20">
      {/* ─── Hero Section ──────────────────────────────────── */}
      <div className="text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-accent mx-auto flex items-center justify-center mb-6 shadow-lg">
          <span className="text-primary-dark font-bold text-3xl">T</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          {t.common.appName}
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
          {t.about.heroDescription}
        </p>
        <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/10 text-primary">
            {t.about.badgeEdtech}
          </span>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700">
            {t.about.badgeAi}
          </span>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-violet-100 text-violet-700">
            {t.about.badgeIb}
          </span>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-100 text-amber-700">
            {t.about.badgeFounded}
          </span>
        </div>
      </div>

      {/* ─── Mission Statement ─────────────────────────────── */}
      <div className="bg-gradient-to-br from-primary to-primary-light rounded-2xl p-8 md:p-10 text-white animate-slide-up">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
            <Heart size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-3">{t.about.missionTitle}</h2>
            <p className="text-white/80 leading-relaxed text-base">
              {t.about.missionText}
            </p>
          </div>
        </div>
      </div>

      {/* ─── Founder Story ─────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          icon={Sparkles}
          title={t.about.founderTitle}
          subtitle={t.about.founderSubtitle}
        />

        <div className="bg-surface rounded-2xl border border-border overflow-hidden">
          {/* Founder Header */}
          <div className="bg-gradient-to-r from-primary-dark to-primary p-6 md:p-8">
            <div className="flex items-start gap-5">
              <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center text-4xl flex-shrink-0 border-2 border-white/20">
                👨‍💻
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {t.about.founderName}
                </h3>
                <p className="text-white/70 text-sm mt-1">
                  {t.about.founderRole}
                </p>
                <div className="flex items-center gap-4 mt-3 flex-wrap">
                  <span className="flex items-center gap-1.5 text-white/60 text-xs">
                    <MapPin size={12} />
                    {t.about.founderLocation}
                  </span>
                  <span className="flex items-center gap-1.5 text-white/60 text-xs">
                    <GraduationCap size={12} />
                    {t.about.founderEducation}
                  </span>
                  <span className="flex items-center gap-1.5 text-white/60 text-xs">
                    <Calendar size={12} />
                    {t.about.founderBorn}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Founder Bio */}
          <div className="p-6 md:p-8 space-y-5">
            <p className="text-foreground leading-relaxed">
              {t.about.founderBio1}
            </p>
            <p className="text-foreground leading-relaxed">
              {t.about.founderBio2}
            </p>
            <p className="text-foreground leading-relaxed">
              {t.about.founderBio3}
            </p>

            <div className="bg-accent/10 rounded-xl p-5 border border-accent/20">
              <div className="flex items-start gap-3">
                <Quote
                  size={20}
                  className="text-accent-dark flex-shrink-0 mt-1"
                />
                <div>
                  <p className="text-foreground font-medium italic leading-relaxed">
                    {t.about.founderQuote}
                  </p>
                  <p className="text-muted text-sm mt-2">{t.about.founderQuoteAttrib}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <MiniStat
                icon={Globe}
                label={t.about.labelBackground}
                value={t.about.statBackground}
              />
              <MiniStat
                icon={GraduationCap}
                label={t.about.labelStudying}
                value={t.about.statStudying}
              />
              <MiniStat
                icon={Users}
                label={t.about.labelRole}
                value={t.about.statRole}
              />
              <MiniStat
                icon={Lightbulb}
                label={t.about.labelVision}
                value={t.about.statVision}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Product Features ──────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          icon={Layers}
          title={t.about.featuresTitle}
          subtitle={t.about.featuresSubtitle}
        />

        <div className="grid md:grid-cols-2 gap-4">
          <FeatureCard
            icon={BookOpen}
            title={t.about.featureTopicBrowser}
            description={t.about.featureTopicBrowserDesc}
            color="bg-blue-600"
            href="/topics"
            exploreLabel={t.common.explore}
          />
          <FeatureCard
            icon={GraduationCap}
            title={t.about.featurePractice}
            description={t.about.featurePracticeDesc}
            color="bg-emerald-600"
            href="/practice"
            exploreLabel={t.common.explore}
          />
          <FeatureCard
            icon={MessageCircle}
            title={t.about.featureAiTutor}
            description={t.about.featureAiTutorDesc}
            color="bg-accent-dark"
            href="/chat"
            exploreLabel={t.common.explore}
          />
          <FeatureCard
            icon={BarChart3}
            title={t.about.featureDashboard}
            description={t.about.featureDashboardDesc}
            color="bg-purple-600"
            href="/"
            exploreLabel={t.common.explore}
          />
          <FeatureCard
            icon={FileText}
            title={t.about.featureExams}
            description={t.about.featureExamsDesc}
            color="bg-violet-600"
            href="/exams"
            exploreLabel={t.common.explore}
          />
          <FeatureCard
            icon={Users}
            title={t.about.featureTutorNetwork}
            description={t.about.featureTutorNetworkDesc}
            color="bg-indigo-600"
            href="/network"
            exploreLabel={t.common.explore}
          />
        </div>
      </section>

      {/* ─── Why TomTor ────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          icon={Target}
          title={t.about.whyTitle}
          subtitle={t.about.whySubtitle}
        />

        <div className="grid md:grid-cols-3 gap-4">
          <DifferentiatorCard
            icon={Brain}
            title={t.about.whyIbFirst}
            description={t.about.whyIbFirstDesc}
          />
          <DifferentiatorCard
            icon={Zap}
            title={t.about.whyAiCurriculum}
            description={t.about.whyAiCurriculumDesc}
          />
          <DifferentiatorCard
            icon={Heart}
            title={t.about.whyPrice}
            description={t.about.whyPriceDesc}
          />
          <DifferentiatorCard
            icon={Globe}
            title={t.about.whyMulticultural}
            description={t.about.whyMulticulturalDesc}
          />
          <DifferentiatorCard
            icon={TrendingUp}
            title={t.about.whyFounderFit}
            description={t.about.whyFounderFitDesc}
          />
          <DifferentiatorCard
            icon={Lightbulb}
            title={t.about.whyPedagogy}
            description={t.about.whyPedagogyDesc}
          />
        </div>
      </section>

      {/* ─── Tech Stack ────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          icon={Code}
          title={t.about.techTitle}
          subtitle={t.about.techSubtitle}
        />

        <div className="bg-surface rounded-2xl border border-border p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <TechItem label={t.about.techFramework} value="Next.js 16" />
            <TechItem label={t.about.techLanguage} value="TypeScript" />
            <TechItem label={t.about.techStyling} value="Tailwind CSS" />
            <TechItem label={t.about.techAiBackend} value="OpenAI GPT-4o" />
            <TechItem label={t.about.techMath} value="KaTeX" />
            <TechItem label={t.about.techDeployment} value="Vercel" />
            <TechItem label={t.about.techStorage} value="Local → Supabase" />
            <TechItem label={t.about.techUi} value="Lucide Icons" />
          </div>
        </div>
      </section>

      {/* ─── Roadmap ───────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          icon={Rocket}
          title={t.about.roadmapTitle}
          subtitle={t.about.roadmapSubtitle}
        />

        <div className="space-y-4">
          <RoadmapPhase
            phase={t.about.phase1}
            title={t.about.phase1Title}
            timeline={t.about.phase1Timeline}
            status="current"
            items={t.about.phase1Items as unknown as string[]}
            statusLabels={{
              current: t.about.inProgress,
              upcoming: t.about.upcoming,
              future: t.about.planned,
            }}
          />
          <RoadmapPhase
            phase={t.about.phase2}
            title={t.about.phase2Title}
            timeline={t.about.phase2Timeline}
            status="upcoming"
            items={t.about.phase2Items as unknown as string[]}
            statusLabels={{
              current: t.about.inProgress,
              upcoming: t.about.upcoming,
              future: t.about.planned,
            }}
          />
          <RoadmapPhase
            phase={t.about.phase3}
            title={t.about.phase3Title}
            timeline={t.about.phase3Timeline}
            status="upcoming"
            items={t.about.phase3Items as unknown as string[]}
            statusLabels={{
              current: t.about.inProgress,
              upcoming: t.about.upcoming,
              future: t.about.planned,
            }}
          />
          <RoadmapPhase
            phase={t.about.phase4}
            title={t.about.phase4Title}
            timeline={t.about.phase4Timeline}
            status="future"
            items={t.about.phase4Items as unknown as string[]}
            statusLabels={{
              current: t.about.inProgress,
              upcoming: t.about.upcoming,
              future: t.about.planned,
            }}
          />
        </div>
      </section>

      {/* ─── Values ────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          icon={Heart}
          title={t.about.valuesTitle}
          subtitle={t.about.valuesSubtitle}
        />

        <div className="grid md:grid-cols-2 gap-4">
          <ValueCard
            number="01"
            title={t.about.valueAccessibility}
            description={t.about.valueAccessibilityDesc}
          />
          <ValueCard
            number="02"
            title={t.about.valuePatience}
            description={t.about.valuePatienceDesc}
          />
          <ValueCard
            number="03"
            title={t.about.valueCulturalSensitivity}
            description={t.about.valueCulturalSensitivityDesc}
          />
          <ValueCard
            number="04"
            title={t.about.valueEmpowerment}
            description={t.about.valueEmpowermentDesc}
          />
        </div>
      </section>

      {/* ─── CTA ───────────────────────────────────────────── */}
      <div className="bg-gradient-to-br from-accent/10 to-primary/5 rounded-2xl p-8 text-center border border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-3">
          {t.about.ctaTitle}
        </h2>
        <p className="text-muted mb-6 max-w-lg mx-auto">
          {t.about.ctaDesc}
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Link
            href="/topics"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-light transition-all shadow-md"
          >
            <BookOpen size={18} />
            {t.about.ctaBrowseTopics}
          </Link>
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 px-6 py-3 bg-surface text-foreground border border-border rounded-xl font-semibold hover:border-primary/30 hover:shadow-md transition-all"
          >
            <MessageCircle size={18} />
            {t.about.ctaTalkToAi}
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ─────────────────────────────────────────────

function SectionHeader({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-1">
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon size={18} className="text-primary" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-foreground">
          {title}
        </h2>
      </div>
      <p className="text-muted text-sm ml-12">{subtitle}</p>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  href,
  exploreLabel,
}: {
  icon: React.ComponentType<{ size?: number }>;
  title: string;
  description: string;
  color: string;
  href: string;
  exploreLabel: string;
}) {
  return (
    <Link
      href={href}
      className="group bg-surface rounded-xl border border-border p-5 hover:shadow-md hover:border-primary/20 transition-all duration-200"
    >
      <div
        className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4",
          color
        )}
      >
        <Icon size={18} />
      </div>
      <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
      <div className="flex items-center gap-1 text-primary text-xs font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
        {exploreLabel} <ArrowRight size={12} />
      </div>
    </Link>
  );
}

function DifferentiatorCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-surface rounded-xl border border-border p-5">
      <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
        <Icon size={16} className="text-accent-dark" />
      </div>
      <h3 className="font-semibold text-foreground text-sm mb-1.5">{title}</h3>
      <p className="text-xs text-muted leading-relaxed">{description}</p>
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-background rounded-lg p-3">
      <div className="flex items-center gap-1.5 mb-1">
        <Icon size={12} className="text-muted" />
        <p className="text-[10px] text-muted uppercase tracking-wider">
          {label}
        </p>
      </div>
      <p className="text-xs font-semibold text-foreground">{value}</p>
    </div>
  );
}

function TechItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center p-3 bg-background rounded-lg">
      <p className="text-[10px] text-muted uppercase tracking-wider mb-1">
        {label}
      </p>
      <p className="text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

function RoadmapPhase({
  phase,
  title,
  timeline,
  status,
  items,
  statusLabels,
}: {
  phase: string;
  title: string;
  timeline: string;
  status: "current" | "upcoming" | "future";
  items: string[];
  statusLabels: { current: string; upcoming: string; future: string };
}) {
  const statusStyles = {
    current: {
      badge: "bg-emerald-100 text-emerald-700",
      border: "border-emerald-200",
      dot: "bg-emerald-500",
    },
    upcoming: {
      badge: "bg-blue-100 text-blue-700",
      border: "border-blue-200",
      dot: "bg-blue-400",
    },
    future: {
      badge: "bg-gray-100 text-gray-600",
      border: "border-gray-200",
      dot: "bg-gray-400",
    },
  };

  const s = statusStyles[status];

  return (
    <div
      className={cn(
        "bg-surface rounded-xl border p-5",
        status === "current" ? s.border : "border-border"
      )}
    >
      <div className="flex items-center gap-3 mb-3 flex-wrap">
        <div className={cn("w-2.5 h-2.5 rounded-full", s.dot)} />
        <span className="text-xs font-bold text-primary uppercase tracking-wider">
          {phase}
        </span>
        <h3 className="font-bold text-foreground">{title}</h3>
        <span className="text-xs text-muted">{timeline}</span>
        <span
          className={cn(
            "text-[10px] font-semibold px-2 py-0.5 rounded-full ml-auto",
            s.badge
          )}
        >
          {statusLabels[status]}
        </span>
      </div>
      <ul className="space-y-2 ml-5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <CheckCircle2
              size={14}
              className={cn(
                "flex-shrink-0 mt-0.5",
                status === "current" ? "text-emerald-500" : "text-muted/40"
              )}
            />
            <span className="text-sm text-foreground">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ValueCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-surface rounded-xl border border-border p-5 flex gap-4">
      <span className="text-3xl font-bold text-primary/15 flex-shrink-0">
        {number}
      </span>
      <div>
        <h3 className="font-bold text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
