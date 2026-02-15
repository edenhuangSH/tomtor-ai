/**
 * Database type definitions for Supabase.
 * Generated from the schema in supabase/schema.sql
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string;
          email: string | null;
          avatar: string;
          role: "student" | "tutor";
          course: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email?: string | null;
          avatar?: string;
          role?: "student" | "tutor";
          course?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string | null;
          avatar?: string;
          role?: "student" | "tutor";
          course?: string | null;
          updated_at?: string;
        };
      };
      tutors: {
        Row: {
          id: string;
          profile_id: string;
          bio: string;
          specialties: string[];
          courses: string[];
          rating: number;
          review_count: number;
          years_experience: number;
          availability: "available" | "busy" | "offline";
          hourly_rate: number;
          languages: string[];
          badges: string[];
          response_time: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          bio: string;
          specialties?: string[];
          courses?: string[];
          rating?: number;
          review_count?: number;
          years_experience?: number;
          availability?: "available" | "busy" | "offline";
          hourly_rate?: number;
          languages?: string[];
          badges?: string[];
          response_time?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          bio?: string;
          specialties?: string[];
          courses?: string[];
          rating?: number;
          review_count?: number;
          years_experience?: number;
          availability?: "available" | "busy" | "offline";
          hourly_rate?: number;
          languages?: string[];
          badges?: string[];
          response_time?: string;
          updated_at?: string;
        };
      };
      student_profiles: {
        Row: {
          id: string;
          profile_id: string;
          weak_topics: string[];
          strong_topics: string[];
          preferred_languages: string[];
          study_goal: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          weak_topics?: string[];
          strong_topics?: string[];
          preferred_languages?: string[];
          study_goal?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          weak_topics?: string[];
          strong_topics?: string[];
          preferred_languages?: string[];
          study_goal?: string;
          updated_at?: string;
        };
      };
      exam_papers: {
        Row: {
          id: string;
          title: string;
          course: string;
          paper: number;
          timezone: string;
          year: number;
          pdf_url: string;
          total_marks: number;
          duration: string;
          sections: Json;
          ai_analysis: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          course: string;
          paper: number;
          timezone: string;
          year: number;
          pdf_url: string;
          total_marks: number;
          duration: string;
          sections?: Json;
          ai_analysis?: Json;
          created_at?: string;
        };
        Update: {
          title?: string;
          course?: string;
          paper?: number;
          timezone?: string;
          year?: number;
          pdf_url?: string;
          total_marks?: number;
          duration?: string;
          sections?: Json;
          ai_analysis?: Json;
        };
      };
      exam_discussions: {
        Row: {
          id: string;
          exam_id: string;
          question_number: number;
          author_name: string;
          author_avatar: string;
          author_role: "student" | "tutor";
          content: string;
          parent_id: string | null;
          likes: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          exam_id: string;
          question_number: number;
          author_name: string;
          author_avatar?: string;
          author_role?: "student" | "tutor";
          content: string;
          parent_id?: string | null;
          likes?: number;
          created_at?: string;
        };
        Update: {
          content?: string;
          likes?: number;
        };
      };
      practice_attempts: {
        Row: {
          id: string;
          profile_id: string;
          problem_id: string;
          topic_id: string;
          difficulty: string;
          user_answer: string;
          is_correct: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          problem_id: string;
          topic_id: string;
          difficulty: string;
          user_answer: string;
          is_correct: boolean;
          created_at?: string;
        };
        Update: {
          user_answer?: string;
          is_correct?: boolean;
        };
      };
      chat_messages: {
        Row: {
          id: string;
          profile_id: string;
          role: "user" | "assistant";
          content: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          role: "user" | "assistant";
          content: string;
          created_at?: string;
        };
        Update: {
          content?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: "student" | "tutor";
      availability_status: "available" | "busy" | "offline";
      difficulty_level: "easy" | "medium" | "hard";
    };
  };
}
