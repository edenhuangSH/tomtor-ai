"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  ArrowRight,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { topics, UNIT_COLORS } from "@/lib/topics-data";
import { getProfile, getTopicProgress } from "@/lib/storage";
import { IBCourse, COURSE_SHORT_LABELS, TopicProgress } from "@/types";
import CourseSelector from "@/components/layout/CourseSelector";
import { useTranslation } from "@/lib/i18n";

export default function PracticeLanding() {
  const { t } = useTranslation();
  const [selectedCourse, setSelectedCourse] = useState<IBCourse>("AA_SL");
  const [progressMap, setProgressMap] = useState<Map<string, TopicProgress>>(
    new Map()
  );

  useEffect(() => {
    const profile = getProfile();
    if (profile) setSelectedCourse(profile.course);

    const map = new Map<string, TopicProgress>();
    topics.forEach((t) => {
      const progress = getTopicProgress(t.id);
      if (progress.attempted > 0) map.set(t.id, progress);
    });
    setProgressMap(map);
  }, []);

  const filteredTopics = topics.filter((t) =>
    t.courses.includes(selectedCourse)
  );

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
            <GraduationCap size={20} className="text-emerald-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {t.practice.title}
          </h1>
        </div>
        <p className="text-muted">
          {t.practice.subtitle}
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

      {/* Topic Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredTopics.map((topic, idx) => {
          const colors = UNIT_COLORS[topic.unit];
          const progress = progressMap.get(topic.id);
          const hasPracticed = progress && progress.attempted > 0;

          return (
            <Link
              key={topic.id}
              href={`/practice/${topic.id}`}
              className="group bg-surface rounded-xl border border-border p-4 hover:shadow-md hover:border-primary/20 transition-all duration-200 animate-slide-up"
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    colors.bg,
                    colors.text
                  )}
                >
                  {topic.id}
                </span>
                {hasPracticed && (
                  <span className="text-[10px] font-semibold text-success bg-success/10 px-2 py-0.5 rounded-full">
                    {progress!.correct}/{progress!.attempted}
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                {topic.name}
              </h3>
              <p className="text-xs text-muted mt-1 line-clamp-2">
                {topic.description}
              </p>
              <div className="flex items-center gap-1 text-primary text-xs font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                {t.common.startPracticing} <ArrowRight size={12} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
