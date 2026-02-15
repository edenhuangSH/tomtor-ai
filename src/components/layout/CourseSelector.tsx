"use client";

import { IBCourse, COURSE_SHORT_LABELS } from "@/types";
import { cn } from "@/lib/utils";

interface CourseSelectorProps {
  selected: IBCourse;
  onChange: (course: IBCourse) => void;
  size?: "sm" | "md";
}

const courses: IBCourse[] = ["AA_SL", "AA_HL", "AI_SL", "AI_HL"];

export default function CourseSelector({
  selected,
  onChange,
  size = "md",
}: CourseSelectorProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {courses.map((course) => (
        <button
          key={course}
          onClick={() => onChange(course)}
          className={cn(
            "rounded-lg font-medium transition-all duration-200 border",
            size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
            selected === course
              ? "bg-primary text-white border-primary shadow-md"
              : "bg-surface text-muted border-border hover:border-primary/30 hover:text-foreground"
          )}
        >
          {COURSE_SHORT_LABELS[course]}
        </button>
      ))}
    </div>
  );
}
