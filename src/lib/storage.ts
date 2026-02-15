import { PracticeAttempt, TopicProgress, UserProfile, IBCourse, ChatMessage } from "@/types";

const KEYS = {
  profile: "tomtor_profile",
  attempts: "tomtor_attempts",
  chatHistory: "tomtor_chat_history",
} as const;

// ─── Helper ──────────────────────────────────────────────────────
function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── User Profile ────────────────────────────────────────────────
export function getProfile(): UserProfile | null {
  return getItem<UserProfile | null>(KEYS.profile, null);
}

export function saveProfile(profile: UserProfile): void {
  setItem(KEYS.profile, profile);
}

export function updateCourse(course: IBCourse): void {
  const profile = getProfile();
  if (profile) {
    saveProfile({ ...profile, course });
  }
}

// ─── Practice Attempts ───────────────────────────────────────────
export function getAttempts(): PracticeAttempt[] {
  return getItem<PracticeAttempt[]>(KEYS.attempts, []);
}

export function saveAttempt(attempt: PracticeAttempt): void {
  const attempts = getAttempts();
  attempts.push(attempt);
  setItem(KEYS.attempts, attempts);
}

export function getTopicProgress(topicId: string): TopicProgress {
  const attempts = getAttempts().filter((a) => a.topicId === topicId);
  return {
    topicId,
    attempted: attempts.length,
    correct: attempts.filter((a) => a.isCorrect).length,
    lastPracticed: attempts.length
      ? Math.max(...attempts.map((a) => a.timestamp))
      : 0,
  };
}

export function getAllProgress(): TopicProgress[] {
  const attempts = getAttempts();
  const map = new Map<string, PracticeAttempt[]>();
  for (const a of attempts) {
    if (!map.has(a.topicId)) map.set(a.topicId, []);
    map.get(a.topicId)!.push(a);
  }
  return Array.from(map.entries()).map(([topicId, topicAttempts]) => ({
    topicId,
    attempted: topicAttempts.length,
    correct: topicAttempts.filter((a) => a.isCorrect).length,
    lastPracticed: Math.max(...topicAttempts.map((a) => a.timestamp)),
  }));
}

// ─── Chat History ────────────────────────────────────────────────
export function getChatHistory(): ChatMessage[] {
  return getItem<ChatMessage[]>(KEYS.chatHistory, []);
}

export function saveChatHistory(messages: ChatMessage[]): void {
  // Keep last 50 messages
  setItem(KEYS.chatHistory, messages.slice(-50));
}

export function clearChatHistory(): void {
  setItem(KEYS.chatHistory, []);
}

// ─── Stats ───────────────────────────────────────────────────────
export function getRecentActivity(days: number = 7): PracticeAttempt[] {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return getAttempts().filter((a) => a.timestamp >= cutoff);
}

export function getStreak(): number {
  const attempts = getAttempts().sort((a, b) => b.timestamp - a.timestamp);
  if (attempts.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i <= 365; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dayStart = checkDate.getTime();
    const dayEnd = dayStart + 24 * 60 * 60 * 1000;

    const hasAttempt = attempts.some(
      (a) => a.timestamp >= dayStart && a.timestamp < dayEnd
    );

    if (hasAttempt) {
      streak++;
    } else if (i === 0) {
      // Today doesn't count against streak if no practice yet
      continue;
    } else {
      break;
    }
  }
  return streak;
}
