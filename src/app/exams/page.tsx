"use client";

import Link from "next/link";
import {
  FileText,
  Download,
  Clock,
  Award,
  ChevronRight,
  BarChart3,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { examPapers } from "@/lib/exam-data";
import { COURSE_SHORT_LABELS } from "@/types";
import { useTranslation } from "@/lib/i18n";

export default function ExamsPage() {
  const { t } = useTranslation();

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
            <FileText size={20} className="text-violet-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {t.exams.title}
          </h1>
        </div>
        <p className="text-muted">
          {t.exams.subtitle}
        </p>
      </div>

      {/* Exam Cards */}
      <div className="space-y-4">
        {examPapers.map((exam) => {
          const diffColors = {
            easy: "bg-emerald-100 text-emerald-700",
            medium: "bg-amber-100 text-amber-700",
            hard: "bg-red-100 text-red-700",
          };

          return (
            <Link
              key={exam.id}
              href={`/exams/${exam.id}`}
              className="group block bg-surface rounded-2xl border border-border p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-200 animate-slide-up"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Left: Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary text-white">
                      {COURSE_SHORT_LABELS[exam.course]}
                    </span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
                      {t.exams.paper} {exam.paper}
                    </span>
                    <span className="text-xs text-muted">
                      {exam.timezone} · {exam.year}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {exam.title}
                  </h2>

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
                      <BarChart3 size={14} />
                      {exam.sections.reduce(
                        (sum, s) => sum + s.questions.length,
                        0
                      )}{" "}
                      {t.common.questions}
                    </span>
                  </div>
                </div>

                {/* Right: Difficulty & Arrow */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1",
                        diffColors[exam.aiAnalysis.overallDifficulty]
                      )}
                    >
                      <AlertTriangle size={12} />
                      {exam.aiAnalysis.overallDifficulty.toUpperCase()}
                    </span>
                  </div>
                  <ChevronRight
                    size={20}
                    className="text-muted group-hover:text-primary transition-colors"
                  />
                </div>
              </div>

              {/* Topic Distribution Preview */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-1 overflow-hidden">
                  {exam.aiAnalysis.topicDistribution
                    .slice(0, 5)
                    .map((td, i) => (
                      <div
                        key={td.topic}
                        className="flex-shrink-0"
                        style={{
                          width: `${Math.max(td.percentage, 8)}%`,
                          minWidth: "60px",
                        }}
                      >
                        <div
                          className={cn(
                            "h-2 rounded-full",
                            i === 0
                              ? "bg-blue-400"
                              : i === 1
                              ? "bg-emerald-400"
                              : i === 2
                              ? "bg-amber-400"
                              : i === 3
                              ? "bg-purple-400"
                              : "bg-rose-400"
                          )}
                        />
                        <p className="text-[10px] text-muted mt-1 truncate">
                          {td.topic.split("(")[0].trim()}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Coming Soon Notice */}
      <div className="bg-surface rounded-2xl border border-dashed border-border p-6 text-center">
        <div className="w-12 h-12 rounded-xl bg-muted/10 flex items-center justify-center mx-auto mb-3">
          <Download size={20} className="text-muted" />
        </div>
        <h3 className="font-semibold text-foreground mb-1">{t.exams.morePapersComing}</h3>
        <p className="text-sm text-muted max-w-md mx-auto">
          {t.exams.morePapersDesc}
        </p>
      </div>
    </div>
  );
}
