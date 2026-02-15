"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronRight,
  CheckCircle2,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { topics, getTopicsByUnit, UNIT_COLORS } from "@/lib/topics-data";
import { getProfile, getTopicProgress } from "@/lib/storage";
import { IBCourse, COURSE_SHORT_LABELS, Topic, TopicProgress } from "@/types";
import CourseSelector from "@/components/layout/CourseSelector";
import { useTranslation } from "@/lib/i18n";

export default function TopicsPage() {
  const { t } = useTranslation();
  const [selectedCourse, setSelectedCourse] = useState<IBCourse>("AA_SL");
  const [progressMap, setProgressMap] = useState<Map<string, TopicProgress>>(
    new Map()
  );

  useEffect(() => {
    const profile = getProfile();
    if (profile) setSelectedCourse(profile.course);

    // Load progress for all topics
    const map = new Map<string, TopicProgress>();
    topics.forEach((t) => {
      const progress = getTopicProgress(t.id);
      if (progress.attempted > 0) {
        map.set(t.id, progress);
      }
    });
    setProgressMap(map);
  }, []);

  const topicsByUnit = getTopicsByUnit();
  const filteredByUnit = new Map<number, Topic[]>();

  topicsByUnit.forEach((unitTopics, unit) => {
    const filtered = unitTopics.filter((t) =>
      t.courses.includes(selectedCourse)
    );
    if (filtered.length > 0) {
      filteredByUnit.set(unit, filtered);
    }
  });

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <BookOpen size={20} className="text-primary" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {t.topics.title}
          </h1>
        </div>
        <p className="text-muted">
          {t.topics.subtitle}
        </p>
      </div>

      {/* Course Filter */}
      <div className="bg-surface rounded-2xl border border-border p-4 flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2 text-sm text-muted">
          <Filter size={16} />
          <span className="font-medium">{t.common.course}:</span>
        </div>
        <CourseSelector
          selected={selectedCourse}
          onChange={setSelectedCourse}
          size="sm"
        />
      </div>

      {/* Units */}
      <div className="space-y-8">
        {Array.from(filteredByUnit.entries())
          .sort(([a], [b]) => a - b)
          .map(([unit, unitTopics], idx) => {
            const colors = UNIT_COLORS[unit];
            return (
              <div
                key={unit}
                className="animate-slide-up"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {/* Unit Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold",
                      colors.accent
                    )}
                  >
                    {unit}
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {unitTopics[0].unitName}
                  </h2>
                  <span className="text-xs text-muted bg-background px-2 py-1 rounded-full">
                    {unitTopics.length} {unitTopics.length !== 1 ? t.topics.topics : t.topics.topic}
                  </span>
                </div>

                {/* Topic Cards */}
                <div className="grid md:grid-cols-2 gap-3">
                  {unitTopics.map((topic) => (
                    <TopicCard
                      key={topic.id}
                      topic={topic}
                      colors={colors}
                      progress={progressMap.get(topic.id)}
                      selectedCourse={selectedCourse}
                      doneLabel={t.topics.done}
                    />
                  ))}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

function TopicCard({
  topic,
  colors,
  progress,
  selectedCourse,
  doneLabel,
}: {
  topic: Topic;
  colors: { bg: string; text: string; border: string };
  progress?: TopicProgress;
  selectedCourse: IBCourse;
  doneLabel: string;
}) {
  const hasPracticed = progress && progress.attempted > 0;
  const accuracy =
    progress && progress.attempted > 0
      ? Math.round((progress.correct / progress.attempted) * 100)
      : 0;

  return (
    <Link
      href={`/practice/${topic.id}?course=${selectedCourse}`}
      className={cn(
        "group bg-surface rounded-xl border p-4 hover:shadow-md transition-all duration-200",
        colors.border,
        "hover:border-primary/30"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={cn(
                "text-xs font-semibold px-2 py-0.5 rounded-full",
                colors.bg,
                colors.text
              )}
            >
              {topic.id}
            </span>
            {hasPracticed && (
              <CheckCircle2
                size={14}
                className="text-success flex-shrink-0"
              />
            )}
          </div>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
            {topic.name}
          </h3>
          <p className="text-xs text-muted mt-1 line-clamp-2">
            {topic.description}
          </p>

          {/* Subtopics preview */}
          <div className="flex flex-wrap gap-1 mt-2">
            {topic.subtopics.slice(0, 3).map((st) => (
              <span
                key={st}
                className="text-[10px] text-muted bg-background px-1.5 py-0.5 rounded"
              >
                {st}
              </span>
            ))}
            {topic.subtopics.length > 3 && (
              <span className="text-[10px] text-muted">
                +{topic.subtopics.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          {hasPracticed && (
            <div className="text-right">
              <p className="text-xs font-semibold text-success">{accuracy}%</p>
              <p className="text-[10px] text-muted">
                {progress!.attempted} {doneLabel}
              </p>
            </div>
          )}
          <ChevronRight
            size={16}
            className="text-muted group-hover:text-primary transition-colors"
          />
        </div>
      </div>

      {/* Course badges */}
      <div className="flex gap-1 mt-3 pt-3 border-t border-border/50">
        {topic.courses.map((c) => (
          <span
            key={c}
            className={cn(
              "text-[10px] px-1.5 py-0.5 rounded",
              c === selectedCourse
                ? "bg-primary text-white"
                : "bg-background text-muted"
            )}
          >
            {COURSE_SHORT_LABELS[c]}
          </span>
        ))}
      </div>
    </Link>
  );
}
