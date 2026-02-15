"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Star,
  Clock,
  Globe,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Award,
  MessageCircle,
  Zap,
  Heart,
  Filter,
  Search,
  BadgeCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { tutors, matchTutors, getDefaultStudentProfile } from "@/lib/tutor-data";
import { getProfile } from "@/lib/storage";
import {
  Tutor,
  TutorMatch,
  IBCourse,
  COURSE_SHORT_LABELS,
  TutorSpecialty,
} from "@/types";
import { useTranslation, tpl } from "@/lib/i18n";

type ViewMode = "matches" | "browse";

export default function NetworkPage() {
  const { t } = useTranslation();
  const [viewMode, setViewMode] = useState<ViewMode>("matches");
  const [matches, setMatches] = useState<TutorMatch[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSpecialty, setFilterSpecialty] = useState<TutorSpecialty | "all">(
    "all"
  );
  const [filterAvailability, setFilterAvailability] = useState<string>("all");
  const [expandedTutor, setExpandedTutor] = useState<string | null>(null);
  const [studentCourse, setStudentCourse] = useState<IBCourse>("AA_HL");

  useEffect(() => {
    const profile = getProfile();
    const course = profile?.course || "AA_HL";
    const name = profile?.name || "Student";
    setStudentCourse(course);

    const studentProfile = getDefaultStudentProfile(course, name);
    const results = matchTutors(studentProfile);
    setMatches(results);
  }, []);

  const allSpecialties: TutorSpecialty[] = [
    "Algebra",
    "Functions",
    "Trigonometry",
    "Statistics",
    "Calculus",
    "Vectors",
    "Complex Numbers",
    "Proof",
  ];

  // Filter tutors for browse mode
  const filteredTutors = tutors.filter((tutor) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (
        !tutor.name.toLowerCase().includes(q) &&
        !tutor.bio.toLowerCase().includes(q) &&
        !tutor.specialties.some((s) => s.toLowerCase().includes(q))
      ) {
        return false;
      }
    }
    if (filterSpecialty !== "all" && !tutor.specialties.includes(filterSpecialty)) {
      return false;
    }
    if (filterAvailability !== "all" && tutor.availability !== filterAvailability) {
      return false;
    }
    return true;
  });

  const availabilityLabels: Record<string, string> = {
    all: t.common.all,
    available: t.network.available,
    busy: t.network.busy,
    offline: t.network.offline,
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
            <Users size={20} className="text-indigo-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {t.network.title}
          </h1>
        </div>
        <p className="text-muted">
          {t.network.subtitle}
        </p>
      </div>

      {/* View Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setViewMode("matches")}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
            viewMode === "matches"
              ? "bg-primary text-white shadow-md"
              : "bg-surface text-muted border border-border hover:border-primary/30"
          )}
        >
          <Sparkles size={16} />
          {t.network.yourMatches}
        </button>
        <button
          onClick={() => setViewMode("browse")}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
            viewMode === "browse"
              ? "bg-primary text-white shadow-md"
              : "bg-surface text-muted border border-border hover:border-primary/30"
          )}
        >
          <Users size={16} />
          {t.network.browseAll}
        </button>
      </div>

      {/* ─── Matches View ──────────────────────────────────── */}
      {viewMode === "matches" && (
        <div className="space-y-4">
          {/* Match Info Banner */}
          <div className="bg-gradient-to-r from-indigo-50 to-violet-50 rounded-xl p-4 border border-indigo-100">
            <div className="flex items-start gap-3">
              <Sparkles size={18} className="text-indigo-500 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {tpl(t.network.personalizedMatches, { course: COURSE_SHORT_LABELS[studentCourse] })}
                </p>
                <p className="text-xs text-muted mt-1">
                  {t.network.matchesDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Match Cards */}
          {matches.map((match, idx) => (
            <TutorCard
              key={match.tutor.id}
              tutor={match.tutor}
              matchScore={match.matchScore}
              matchReasons={match.matchReasons}
              rank={idx + 1}
              isExpanded={expandedTutor === match.tutor.id}
              onToggle={() =>
                setExpandedTutor(
                  expandedTutor === match.tutor.id ? null : match.tutor.id
                )
              }
            />
          ))}
        </div>
      )}

      {/* ─── Browse View ───────────────────────────────────── */}
      {viewMode === "browse" && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="bg-surface rounded-xl border border-border p-4 space-y-3">
            {/* Search */}
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.network.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
              />
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-xs text-muted">
                <Filter size={14} />
                {t.network.specialty}:
              </div>
              <button
                onClick={() => setFilterSpecialty("all")}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs font-medium transition-all",
                  filterSpecialty === "all"
                    ? "bg-primary text-white"
                    : "bg-background text-muted hover:text-foreground"
                )}
              >
                {t.common.all}
              </button>
              {allSpecialties.map((s) => (
                <button
                  key={s}
                  onClick={() =>
                    setFilterSpecialty(filterSpecialty === s ? "all" : s)
                  }
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-medium transition-all",
                    filterSpecialty === s
                      ? "bg-primary text-white"
                      : "bg-background text-muted hover:text-foreground"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-xs text-muted">
                <Zap size={14} />
                {t.network.status}:
              </div>
              {["all", "available", "busy", "offline"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterAvailability(status)}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-medium transition-all",
                    filterAvailability === status
                      ? "bg-primary text-white"
                      : "bg-background text-muted hover:text-foreground"
                  )}
                >
                  {availabilityLabels[status] || status}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <p className="text-sm text-muted">
            {tpl(t.network.tutorsFound, {
              count: filteredTutors.length,
              s: filteredTutors.length !== 1 ? "s" : "",
            })}
          </p>

          {/* Tutor Cards */}
          {filteredTutors.map((tutor) => (
            <TutorCard
              key={tutor.id}
              tutor={tutor}
              isExpanded={expandedTutor === tutor.id}
              onToggle={() =>
                setExpandedTutor(
                  expandedTutor === tutor.id ? null : tutor.id
                )
              }
            />
          ))}

          {filteredTutors.length === 0 && (
            <div className="text-center py-12">
              <Users size={32} className="text-muted/30 mx-auto mb-3" />
              <p className="text-muted">
                {t.network.noTutorsMatch}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Tutor Card Component ───────────────────────────────────────

function TutorCard({
  tutor,
  matchScore,
  matchReasons,
  rank,
  isExpanded,
  onToggle,
}: {
  tutor: Tutor;
  matchScore?: number;
  matchReasons?: string[];
  rank?: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const { t } = useTranslation();

  const availabilityColors = {
    available: "bg-emerald-500",
    busy: "bg-amber-500",
    offline: "bg-gray-400",
  };

  const availabilityLabels: Record<string, string> = {
    available: t.network.available,
    busy: t.network.busy,
    offline: t.network.offline,
  };

  return (
    <div
      className={cn(
        "bg-surface rounded-xl border border-border overflow-hidden transition-all animate-slide-up",
        isExpanded ? "shadow-md border-primary/20" : "hover:shadow-sm"
      )}
      style={rank ? { animationDelay: `${(rank - 1) * 60}ms` } : undefined}
    >
      <button
        onClick={onToggle}
        className="w-full p-4 md:p-5 text-left"
      >
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="relative">
            <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center text-2xl">
              {tutor.avatar}
            </div>
            <div
              className={cn(
                "absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-surface",
                availabilityColors[tutor.availability]
              )}
            />
            {rank && rank <= 3 && (
              <div className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                <span className="text-[10px] font-bold text-primary-dark">
                  {rank}
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              <h3 className="font-bold text-foreground">{tutor.name}</h3>
              {tutor.badges.includes("IB Examiner") && (
                <BadgeCheck size={16} className="text-primary" />
              )}
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full font-medium",
                  tutor.availability === "available"
                    ? "bg-emerald-100 text-emerald-700"
                    : tutor.availability === "busy"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-gray-100 text-gray-600"
                )}
              >
                {availabilityLabels[tutor.availability]}
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs text-muted mb-2">
              <span className="flex items-center gap-1">
                <Star size={12} className="text-amber-500 fill-amber-500" />
                {tutor.rating} ({tutor.reviewCount} {t.network.reviews})
              </span>
              <span className="flex items-center gap-1">
                <Award size={12} />
                {tutor.yearsExperience} {t.network.yrsExp}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {tutor.responseTime}
              </span>
            </div>

            {/* Specialties */}
            <div className="flex flex-wrap gap-1 mb-2">
              {tutor.specialties.map((s) => (
                <span
                  key={s}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-primary/5 text-primary font-medium"
                >
                  {s}
                </span>
              ))}
              {tutor.courses.map((c) => (
                <span
                  key={c}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent-dark font-medium"
                >
                  {COURSE_SHORT_LABELS[c]}
                </span>
              ))}
            </div>

            {/* Match Score & Reasons */}
            {matchScore !== undefined && matchReasons && (
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <div className="w-16 h-2 bg-background rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        matchScore >= 80
                          ? "bg-emerald-500"
                          : matchScore >= 60
                          ? "bg-amber-500"
                          : "bg-red-400"
                      )}
                      style={{ width: `${matchScore}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-foreground">
                    {matchScore}%
                  </span>
                </div>
                {matchReasons.slice(0, 2).map((r) => (
                  <span
                    key={r}
                    className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded"
                  >
                    ✓ {r}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right side */}
          <div className="flex flex-col items-end gap-2 flex-shrink-0">
            <p className="text-lg font-bold text-foreground">
              ${tutor.hourlyRate}
              <span className="text-xs text-muted font-normal">{t.network.perHour}</span>
            </p>
            {isExpanded ? (
              <ChevronUp size={16} className="text-muted" />
            ) : (
              <ChevronDown size={16} className="text-muted" />
            )}
          </div>
        </div>
      </button>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="px-5 pb-5 border-t border-border pt-4 animate-fade-in">
          <p className="text-sm text-foreground leading-relaxed mb-4">
            {tutor.bio}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            <div className="bg-background rounded-lg p-3">
              <p className="text-[10px] text-muted uppercase tracking-wider mb-1">
                {t.network.languages}
              </p>
              <div className="flex items-center gap-1">
                <Globe size={12} className="text-muted" />
                <p className="text-xs text-foreground font-medium">
                  {tutor.languages.join(", ")}
                </p>
              </div>
            </div>
            <div className="bg-background rounded-lg p-3">
              <p className="text-[10px] text-muted uppercase tracking-wider mb-1">
                {t.network.rating}
              </p>
              <div className="flex items-center gap-1">
                <Star
                  size={12}
                  className="text-amber-500 fill-amber-500"
                />
                <p className="text-xs text-foreground font-medium">
                  {tutor.rating} / 5.0
                </p>
              </div>
            </div>
            <div className="bg-background rounded-lg p-3">
              <p className="text-[10px] text-muted uppercase tracking-wider mb-1">
                {t.network.response}
              </p>
              <div className="flex items-center gap-1">
                <Clock size={12} className="text-muted" />
                <p className="text-xs text-foreground font-medium">
                  {tutor.responseTime}
                </p>
              </div>
            </div>
            <div className="bg-background rounded-lg p-3">
              <p className="text-[10px] text-muted uppercase tracking-wider mb-1">
                {t.network.experience}
              </p>
              <div className="flex items-center gap-1">
                <Award size={12} className="text-muted" />
                <p className="text-xs text-foreground font-medium">
                  {tutor.yearsExperience} {t.common.years}
                </p>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tutor.badges.map((badge) => (
              <span
                key={badge}
                className="text-xs px-3 py-1.5 rounded-full bg-accent/10 text-accent-dark font-medium flex items-center gap-1.5"
              >
                <BadgeCheck size={12} />
                {badge}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-light transition-all shadow-md">
              <MessageCircle size={16} />
              {t.network.contactTutor}
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-surface border border-border rounded-xl text-sm font-medium text-muted hover:text-primary hover:border-primary/30 transition-all">
              <Heart size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
