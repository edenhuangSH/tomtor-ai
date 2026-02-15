"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  FileText,
  BarChart3,
  BookOpen,
  MessageSquare,
  Lightbulb,
  AlertTriangle,
  Clock,
  Award,
  TrendingUp,
  ThumbsUp,
  ChevronDown,
  ChevronUp,
  Star,
  Target,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getExamById, getDiscussionsForExam } from "@/lib/exam-data";
import { ExamDiscussion, Difficulty, COURSE_SHORT_LABELS } from "@/types";
import MathRenderer from "@/components/MathRenderer";
import { useTranslation, tpl } from "@/lib/i18n";

type Tab = "overview" | "analysis" | "questions" | "discussion";

export default function ExamDetailPage() {
  const { t } = useTranslation();
  const params = useParams();
  const examId = params.examId as string;
  const exam = getExamById(examId);
  const discussions = getDiscussionsForExam(examId);

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(
    new Set()
  );

  if (!exam) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted">{t.exams.examNotFound}</p>
        <Link
          href="/exams"
          className="text-primary hover:underline text-sm mt-2 inline-block"
        >
          ← {t.exams.backToExams}
        </Link>
      </div>
    );
  }

  function toggleQuestion(qNum: number) {
    setExpandedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(qNum)) next.delete(qNum);
      else next.add(qNum);
      return next;
    });
  }

  const tabs: { id: Tab; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
    { id: "overview", label: t.exams.overview, icon: FileText },
    { id: "analysis", label: t.exams.aiAnalysis, icon: BarChart3 },
    { id: "questions", label: t.exams.questionsTab, icon: BookOpen },
    { id: "discussion", label: t.exams.discussion, icon: MessageSquare },
  ];

  const diffColors: Record<Difficulty, string> = {
    easy: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
    hard: "bg-red-100 text-red-700",
  };

  const barColors = [
    "bg-blue-500",
    "bg-emerald-500",
    "bg-amber-500",
    "bg-purple-500",
    "bg-rose-500",
    "bg-cyan-500",
    "bg-orange-500",
  ];

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
      {/* Back Nav */}
      <Link
        href="/exams"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
      >
        <ArrowLeft size={16} />
        {t.exams.backToExams}
      </Link>

      {/* Exam Header */}
      <div className="bg-surface rounded-2xl border border-border p-6 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary text-white">
                {COURSE_SHORT_LABELS[exam.course]}
              </span>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
                {t.exams.paper} {exam.paper}
              </span>
              <span
                className={cn(
                  "text-xs font-semibold px-2 py-0.5 rounded-full",
                  diffColors[exam.aiAnalysis.overallDifficulty]
                )}
              >
                {exam.aiAnalysis.overallDifficulty.toUpperCase()} {t.exams.difficulty}
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-foreground">
              {exam.title}
            </h1>
            <div className="flex items-center gap-4 mt-3 text-sm text-muted">
              <span className="flex items-center gap-1">
                <Award size={14} />
                {exam.totalMarks} {t.common.marks}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {exam.duration}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen size={14} />
                {exam.sections.reduce(
                  (sum, s) => sum + s.questions.length,
                  0
                )}{" "}
                {t.common.questions}
              </span>
            </div>
          </div>

          {/* Download Button */}
          <a
            href={exam.pdfUrl}
            download
            className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-light transition-all shadow-md hover:shadow-lg flex-shrink-0"
          >
            <Download size={18} />
            {t.exams.downloadPdf}
          </a>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface rounded-xl border border-border p-1 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex-1 justify-center",
                activeTab === tab.id
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted hover:text-foreground hover:bg-surface-hover"
              )}
            >
              <Icon size={16} />
              {tab.label}
              {tab.id === "discussion" && (
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded-full",
                    activeTab === tab.id
                      ? "bg-white/20"
                      : "bg-primary/10 text-primary"
                  )}
                >
                  {discussions.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {/* ─── Overview Tab ──────────────────────────────────── */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* PDF Preview */}
            <div className="bg-surface rounded-2xl border border-border overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <FileText size={16} />
                  {t.exams.examPaperPreview}
                </h3>
                <a
                  href={exam.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary font-medium hover:underline"
                >
                  {t.exams.openInNewTab}
                </a>
              </div>
              <div className="bg-gray-100 flex items-center justify-center">
                <iframe
                  src={exam.pdfUrl}
                  className="w-full h-[600px]"
                  title="Exam PDF"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-surface rounded-xl border border-border p-4">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center mb-2">
                  <Award size={16} className="text-blue-600" />
                </div>
                <p className="text-xl font-bold text-foreground">
                  {exam.totalMarks}
                </p>
                <p className="text-xs text-muted">{t.exams.totalMarks}</p>
              </div>
              <div className="bg-surface rounded-xl border border-border p-4">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center mb-2">
                  <Target size={16} className="text-emerald-600" />
                </div>
                <p className="text-xl font-bold text-foreground">
                  {exam.aiAnalysis.difficultyBreakdown.easy}
                </p>
                <p className="text-xs text-muted">{t.exams.easyMarks}</p>
              </div>
              <div className="bg-surface rounded-xl border border-border p-4">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center mb-2">
                  <Zap size={16} className="text-amber-600" />
                </div>
                <p className="text-xl font-bold text-foreground">
                  {exam.aiAnalysis.difficultyBreakdown.medium}
                </p>
                <p className="text-xs text-muted">{t.exams.mediumMarks}</p>
              </div>
              <div className="bg-surface rounded-xl border border-border p-4">
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center mb-2">
                  <AlertTriangle size={16} className="text-red-600" />
                </div>
                <p className="text-xl font-bold text-foreground">
                  {exam.aiAnalysis.difficultyBreakdown.hard}
                </p>
                <p className="text-xs text-muted">{t.exams.hardMarks}</p>
              </div>
            </div>
          </div>
        )}

        {/* ─── AI Analysis Tab ───────────────────────────────── */}
        {activeTab === "analysis" && (
          <div className="space-y-6">
            {/* Topic Distribution */}
            <div className="bg-surface rounded-2xl border border-border p-6">
              <h3 className="font-bold text-foreground flex items-center gap-2 mb-4">
                <BarChart3 size={18} className="text-primary" />
                {t.exams.topicDistribution}
              </h3>
              <div className="space-y-3">
                {exam.aiAnalysis.topicDistribution.map((td, i) => (
                  <div key={td.topic}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-foreground font-medium">
                        {td.topic}
                      </span>
                      <span className="text-sm text-muted">
                        {td.marks} {t.common.marks} ({td.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-background rounded-full h-3">
                      <div
                        className={cn("h-3 rounded-full transition-all", barColors[i % barColors.length])}
                        style={{ width: `${td.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Insights */}
            <div className="bg-surface rounded-2xl border border-border p-6">
              <h3 className="font-bold text-foreground flex items-center gap-2 mb-4">
                <Lightbulb size={18} className="text-amber-500" />
                {t.exams.keyInsights}
              </h3>
              <div className="space-y-3">
                {exam.aiAnalysis.keyInsights.map((insight, i) => (
                  <div
                    key={i}
                    className="flex gap-3 p-3 bg-amber-50/50 rounded-xl border border-amber-100"
                  >
                    <span className="text-amber-500 font-bold text-sm flex-shrink-0">
                      {i + 1}.
                    </span>
                    <p className="text-sm text-foreground leading-relaxed">
                      {insight}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Study Recommendations */}
            <div className="bg-surface rounded-2xl border border-border p-6">
              <h3 className="font-bold text-foreground flex items-center gap-2 mb-4">
                <TrendingUp size={18} className="text-emerald-500" />
                {t.exams.studyRecommendations}
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {exam.aiAnalysis.studyRecommendations.map((rec, i) => (
                  <div
                    key={i}
                    className="flex gap-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100"
                  >
                    <Star
                      size={14}
                      className="text-emerald-500 flex-shrink-0 mt-0.5"
                    />
                    <p className="text-sm text-foreground">{rec}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Mistakes */}
            <div className="bg-surface rounded-2xl border border-border p-6">
              <h3 className="font-bold text-foreground flex items-center gap-2 mb-4">
                <AlertTriangle size={18} className="text-red-500" />
                {t.exams.commonMistakes}
              </h3>
              <div className="space-y-2">
                {exam.aiAnalysis.commonMistakes.map((mistake, i) => (
                  <div
                    key={i}
                    className="flex gap-3 p-3 bg-red-50/50 rounded-xl border border-red-100"
                  >
                    <span className="text-red-400 text-sm flex-shrink-0">
                      ✗
                    </span>
                    <p className="text-sm text-foreground">{mistake}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Time Management */}
            <div className="bg-surface rounded-2xl border border-border p-6">
              <h3 className="font-bold text-foreground flex items-center gap-2 mb-4">
                <Clock size={18} className="text-blue-500" />
                {t.exams.timeManagementTips}
              </h3>
              <div className="space-y-2">
                {exam.aiAnalysis.timeManagementTips.map((tip, i) => (
                  <div
                    key={i}
                    className="flex gap-3 p-3 bg-blue-50/50 rounded-xl border border-blue-100"
                  >
                    <Clock
                      size={14}
                      className="text-blue-400 flex-shrink-0 mt-0.5"
                    />
                    <p className="text-sm text-foreground">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── Questions Tab ─────────────────────────────────── */}
        {activeTab === "questions" && (
          <div className="space-y-4">
            {exam.sections.map((section) => (
              <div key={section.name} className="space-y-3">
                <h3 className="font-bold text-foreground text-lg">
                  {section.name}
                </h3>
                {section.questions.map((q) => (
                  <div
                    key={q.number}
                    className="bg-surface rounded-xl border border-border overflow-hidden"
                  >
                    <button
                      onClick={() => toggleQuestion(q.number)}
                      className="w-full p-4 flex items-center justify-between hover:bg-surface-hover transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <span className="text-primary text-sm font-bold">
                            {q.number}
                          </span>
                        </div>
                        <div className="text-left">
                          <p className="font-medium text-foreground text-sm">
                            {q.topic}
                          </p>
                          <p className="text-xs text-muted">{q.subtopic}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "text-[10px] font-semibold px-2 py-0.5 rounded-full",
                            diffColors[q.difficulty]
                          )}
                        >
                          {q.difficulty}
                        </span>
                        <span className="text-xs text-muted font-medium">
                          {q.marks} {t.common.marks}
                        </span>
                        {expandedQuestions.has(q.number) ? (
                          <ChevronUp size={16} className="text-muted" />
                        ) : (
                          <ChevronDown size={16} className="text-muted" />
                        )}
                      </div>
                    </button>

                    {expandedQuestions.has(q.number) && (
                      <div className="px-4 pb-4 pt-0 border-t border-border animate-fade-in">
                        <p className="text-sm text-foreground mt-3 leading-relaxed">
                          {q.description}
                        </p>
                        <div className="mt-3">
                          <p className="text-xs font-semibold text-muted mb-2">
                            {t.exams.keyConcepts}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {q.keyConceptsTested.map((concept) => (
                              <span
                                key={concept}
                                className="text-[11px] px-2 py-1 rounded-full bg-primary/5 text-primary font-medium"
                              >
                                {concept}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="mt-3 flex gap-2">
                          <Link
                            href="/chat"
                            className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
                          >
                            <MessageSquare size={12} />
                            {t.exams.askAiAbout}
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* ─── Discussion Tab ────────────────────────────────── */}
        {activeTab === "discussion" && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-4 border border-primary/10">
              <p className="text-sm text-foreground">
                {t.exams.discussionBanner}
              </p>
            </div>

            {discussions.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare
                  size={32}
                  className="text-muted/30 mx-auto mb-3"
                />
                <p className="text-muted">
                  {t.exams.noDiscussions}
                </p>
              </div>
            ) : (
              discussions.map((disc) => (
                <DiscussionThread key={disc.id} discussion={disc} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Discussion Thread Component ────────────────────────────────

function DiscussionThread({ discussion }: { discussion: ExamDiscussion }) {
  const { t } = useTranslation();
  const [showReplies, setShowReplies] = useState(true);

  return (
    <div className="bg-surface rounded-xl border border-border overflow-hidden">
      {/* Main Post */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-lg">
            {discussion.author.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm text-foreground">
                {discussion.author.name}
              </span>
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full font-medium",
                  discussion.author.role === "tutor"
                    ? "bg-primary/10 text-primary"
                    : "bg-accent/10 text-accent-dark"
                )}
              >
                {discussion.author.role}
              </span>
              <span className="text-[10px] text-muted">
                Q{discussion.questionNumber}
              </span>
              <span className="text-[10px] text-muted">
                · {formatTimeAgo(discussion.timestamp, t)}
              </span>
            </div>
            <div className="text-sm text-foreground leading-relaxed">
              <MathRenderer content={discussion.content} className="text-sm" />
            </div>
            <div className="flex items-center gap-4 mt-2">
              <button className="flex items-center gap-1 text-xs text-muted hover:text-primary transition-colors">
                <ThumbsUp size={12} />
                {discussion.likes}
              </button>
              {discussion.replies.length > 0 && (
                <button
                  onClick={() => setShowReplies(!showReplies)}
                  className="text-xs text-primary font-medium hover:underline"
                >
                  {showReplies ? t.exams.hideReplies : t.exams.showReplies} {discussion.replies.length}{" "}
                  {discussion.replies.length === 1 ? t.exams.reply : t.exams.replies}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Replies */}
      {showReplies && discussion.replies.length > 0 && (
        <div className="border-t border-border bg-background/50 px-4 py-3 space-y-3">
          {discussion.replies.map((reply) => (
            <ReplyItem key={reply.id} reply={reply} depth={1} />
          ))}
        </div>
      )}
    </div>
  );
}

function ReplyItem({
  reply,
  depth,
}: {
  reply: ExamDiscussion;
  depth: number;
}) {
  const { t } = useTranslation();
  const [showNested, setShowNested] = useState(true);

  return (
    <div className={cn("pl-4", depth > 1 && "pl-6")}>
      <div className="flex items-start gap-3 border-l-2 border-border pl-3">
        <div className="w-7 h-7 rounded-full bg-primary/5 flex items-center justify-center flex-shrink-0 text-sm">
          {reply.author.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-xs text-foreground">
              {reply.author.name}
            </span>
            <span
              className={cn(
                "text-[9px] px-1 py-0.5 rounded font-medium",
                reply.author.role === "tutor"
                  ? "bg-primary/10 text-primary"
                  : "bg-accent/10 text-accent-dark"
              )}
            >
              {reply.author.role}
            </span>
            <span className="text-[10px] text-muted">
              · {formatTimeAgo(reply.timestamp, t)}
            </span>
          </div>
          <div className="text-sm text-foreground leading-relaxed">
            <MathRenderer content={reply.content} className="text-sm" />
          </div>
          <div className="flex items-center gap-4 mt-1.5">
            <button className="flex items-center gap-1 text-[11px] text-muted hover:text-primary transition-colors">
              <ThumbsUp size={10} />
              {reply.likes}
            </button>
            {reply.replies.length > 0 && (
              <button
                onClick={() => setShowNested(!showNested)}
                className="text-[11px] text-primary font-medium hover:underline"
              >
                {showNested ? t.exams.hideReplies : t.exams.showReplies} {reply.replies.length}{" "}
                {reply.replies.length === 1 ? t.exams.reply : t.exams.replies}
              </button>
            )}
          </div>

          {showNested &&
            reply.replies.map((nested) => (
              <ReplyItem key={nested.id} reply={nested} depth={depth + 1} />
            ))}
        </div>
      </div>
    </div>
  );
}

// ─── Helpers ────────────────────────────────────────────────────
function formatTimeAgo(timestamp: number, t: { exams: { justNow: string; hoursAgo: string; daysAgo: string; weeksAgo: string } }): string {
  const diff = Date.now() - timestamp;
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return t.exams.justNow;
  if (hours < 24) return tpl(t.exams.hoursAgo, { n: hours });
  const days = Math.floor(hours / 24);
  if (days < 7) return tpl(t.exams.daysAgo, { n: days });
  return tpl(t.exams.weeksAgo, { n: Math.floor(days / 7) });
}
