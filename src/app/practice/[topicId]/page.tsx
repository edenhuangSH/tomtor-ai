"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getTopicById, UNIT_COLORS } from "@/lib/topics-data";
import { generateProblem } from "@/lib/ai";
import { saveAttempt, getTopicProgress } from "@/lib/storage";
import { Difficulty, Problem, Topic, TopicProgress } from "@/types";
import MathRenderer from "@/components/MathRenderer";
import { useTranslation } from "@/lib/i18n";

export default function PracticeSession() {
  const { t } = useTranslation();
  const params = useParams();
  const topicId = params.topicId as string;

  const [topic, setTopic] = useState<Topic | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [showSolution, setShowSolution] = useState(false);
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const [progress, setProgress] = useState<TopicProgress | null>(null);
  const [problemCount, setProblemCount] = useState(0);

  useEffect(() => {
    const t = getTopicById(topicId);
    if (t) {
      setTopic(t);
      const p = generateProblem(t, difficulty);
      setProblem(p);
      setProgress(getTopicProgress(topicId));
    }
  }, [topicId]);

  function newProblem(diff?: Difficulty) {
    if (!topic) return;
    const d = diff || difficulty;
    setProblem(generateProblem(topic, d));
    setUserAnswer("");
    setShowSolution(false);
    setResult(null);
    setProblemCount((c) => c + 1);
  }

  function changeDifficulty(d: Difficulty) {
    setDifficulty(d);
    newProblem(d);
  }

  function checkAnswer() {
    if (!problem || !userAnswer.trim()) return;

    // Simple check — normalize answers for comparison
    const normalize = (s: string) =>
      s.toLowerCase().replace(/\s+/g, "").replace(/[()]/g, "");
    const isCorrect = normalize(userAnswer) === normalize(problem.answer);

    setResult(isCorrect ? "correct" : "incorrect");
    setShowSolution(true);

    // Save attempt
    saveAttempt({
      problemId: problem.id,
      topicId: problem.topicId,
      difficulty: problem.difficulty,
      userAnswer: userAnswer.trim(),
      isCorrect,
      timestamp: Date.now(),
    });

    // Refresh progress
    setProgress(getTopicProgress(topicId));
  }

  function revealSolution() {
    if (!problem) return;
    setShowSolution(true);

    // Save as skipped (incorrect)
    saveAttempt({
      problemId: problem.id,
      topicId: problem.topicId,
      difficulty: problem.difficulty,
      userAnswer: "(revealed)",
      isCorrect: false,
      timestamp: Date.now(),
    });

    setProgress(getTopicProgress(topicId));
  }

  const difficultyLabels: Record<Difficulty, string> = {
    easy: t.practice.easy,
    medium: t.practice.medium,
    hard: t.practice.hard,
  };

  if (!topic) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted">{t.practice.topicNotFound}</p>
        <Link href="/practice" className="text-primary hover:underline text-sm mt-2 inline-block">
          ← {t.practice.backToTopics}
        </Link>
      </div>
    );
  }

  const colors = UNIT_COLORS[topic.unit];
  const accuracy =
    progress && progress.attempted > 0
      ? Math.round((progress.correct / progress.attempted) * 100)
      : 0;

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-6">
      {/* Back Nav */}
      <Link
        href="/practice"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
      >
        <ArrowLeft size={16} />
        {t.practice.backToTopics}
      </Link>

      {/* Topic Header */}
      <div className="bg-surface rounded-2xl border border-border p-5 animate-fade-in">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={cn(
                  "text-xs font-bold px-2 py-0.5 rounded-full",
                  colors.bg,
                  colors.text
                )}
              >
                {t.practice.unit} {topic.unit}
              </span>
              <span className="text-xs text-muted">{topic.unitName}</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-foreground">
              {topic.name}
            </h1>
            <p className="text-sm text-muted mt-1">{topic.description}</p>
          </div>

          {progress && progress.attempted > 0 && (
            <div className="text-right flex-shrink-0">
              <p className="text-2xl font-bold text-success">{accuracy}%</p>
              <p className="text-xs text-muted">
                {progress.correct}/{progress.attempted}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Difficulty Selector */}
      <div className="flex items-center gap-2">
        <Zap size={16} className="text-muted" />
        <span className="text-sm font-medium text-muted">{t.practice.difficulty}:</span>
        {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
          <button
            key={d}
            onClick={() => changeDifficulty(d)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all",
              difficulty === d
                ? d === "easy"
                  ? "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-300"
                  : d === "medium"
                  ? "bg-amber-100 text-amber-700 ring-1 ring-amber-300"
                  : "bg-red-100 text-red-700 ring-1 ring-red-300"
                : "bg-surface text-muted border border-border hover:bg-surface-hover"
            )}
          >
            {difficultyLabels[d]}
          </button>
        ))}
      </div>

      {/* Problem Card */}
      {problem && (
        <div className="bg-surface rounded-2xl border border-border overflow-hidden animate-slide-up">
          {/* Problem */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary text-xs font-bold">Q</span>
              </div>
              <span className="text-sm font-medium text-muted">
                {t.practice.problem} #{problemCount + 1}
              </span>
            </div>

            <div className="text-foreground text-base leading-relaxed">
              <MathRenderer content={problem.question} />
            </div>
          </div>

          {/* Answer Input */}
          <div className="px-6 pb-6 space-y-3">
            {!showSolution && (
              <>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder={t.practice.typeYourAnswer}
                    className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                    onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
                  />
                  <button
                    onClick={checkAnswer}
                    disabled={!userAnswer.trim()}
                    className={cn(
                      "px-5 py-3 rounded-xl font-semibold text-sm text-white transition-all",
                      userAnswer.trim()
                        ? "bg-primary hover:bg-primary-light"
                        : "bg-muted/30 cursor-not-allowed"
                    )}
                  >
                    {t.practice.check}
                  </button>
                </div>

                <button
                  onClick={revealSolution}
                  className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
                >
                  <Lightbulb size={14} />
                  {t.practice.showSolution}
                </button>
              </>
            )}

            {/* Result */}
            {result && (
              <div
                className={cn(
                  "flex items-center gap-3 p-4 rounded-xl animate-fade-in",
                  result === "correct"
                    ? "bg-emerald-50 border border-emerald-200"
                    : "bg-red-50 border border-red-200"
                )}
              >
                {result === "correct" ? (
                  <CheckCircle2 size={20} className="text-emerald-600 flex-shrink-0" />
                ) : (
                  <XCircle size={20} className="text-red-600 flex-shrink-0" />
                )}
                <div>
                  <p
                    className={cn(
                      "font-semibold text-sm",
                      result === "correct" ? "text-emerald-700" : "text-red-700"
                    )}
                  >
                    {result === "correct" ? t.practice.correct : t.practice.notQuiteRight}
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {t.practice.theAnswerIs} <strong>{problem.answer}</strong>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Solution */}
          {showSolution && (
            <div className="border-t border-border">
              <button
                onClick={() => setShowSolution(!showSolution)}
                className="w-full px-6 py-3 flex items-center justify-between text-sm font-medium text-primary hover:bg-surface-hover transition"
              >
                <span>{t.practice.stepByStepSolution}</span>
                {showSolution ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>
              <div className="px-6 pb-6 animate-fade-in">
                <MathRenderer
                  content={problem.solution}
                  className="text-sm"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Next Problem */}
      {showSolution && (
        <button
          onClick={() => newProblem()}
          className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-white rounded-2xl font-semibold hover:bg-primary-light transition-all shadow-md hover:shadow-lg animate-fade-in"
        >
          <RefreshCw size={18} />
          {t.practice.nextProblem}
        </button>
      )}
    </div>
  );
}
