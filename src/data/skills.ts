import type { SkillGroup, Skills } from "@/types";

export const SKILLS: Skills = {
  programming: ["Dart", "Kotlin", "Blade","TypeScript", "JavaScript", "PHP"],
  framework: ["Flutter", "Laravel", "Next.js", "React", "Tailwind CSS", "Firebase", "Supabase", "SQLite", "Hive", "Git & GitHub", "REST API"]
};


export const SKILL_GROUPS: SkillGroup[] = [
  { label: "Languages", items: ["Dart", "Kotlin", "TypeScript", "JavaScript", "PHP"] },
  { label: "Frameworks", items: ["Flutter", "React", "Next.js", "Laravel", "Blade", "Tailwind CSS"] },
];

export const TOOLS: string[] = ["Git & GitHub", "Firebase", "Supabase", "SQLite", "Hive", "REST API"];
