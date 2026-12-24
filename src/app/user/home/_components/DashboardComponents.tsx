"use client";

import { UnifiedDashboard } from "@/components/custom/Dashboard_Components/Unified";
import type { Note, Presentation } from "@/app/types";
import type { User } from "@supabase/supabase-js";

interface Props {
  className?: string;
  presentations: Presentation[];
  user: User | null;
  notes: Note[];
}

export default function Dashboard({ className, presentations, notes }: Props) {
  return <UnifiedDashboard className={className} resources={[]} notes={notes} presentations={presentations} />;
}
