const skillAliases: Record<string, string> = {
  "react js": "React",
  "react.js": "React",
  "next js": "Next.js",
  nextjs: "Next.js",
  "next.js": "Next.js",
  "node js": "Node.js",
  nodejs: "Node.js",
  "node.js": "Node.js",
  tailwindcss: "Tailwind CSS",
  "tailwind css": "Tailwind CSS",
  github: "GitHub",
  n8n: "n8n",
};

export function normalizeSkill(name: string) {
  return skillAliases[name.trim().toLowerCase()] ?? name.trim();
}

export function recordKey(...parts: string[]) {
  return JSON.stringify(parts.map((part) => part.trim().replace(/\s+/g, " ").toLowerCase()));
}

export function uniqueRecords<T>(rows: readonly T[], getKey: (row: T) => string) {
  const unique = new Map<string, T>();
  for (const row of rows) {
    const key = getKey(row);
    if (!unique.has(key)) unique.set(key, row);
  }
  return [...unique.values()];
}

const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function periodStart(period: string) {
  const start = period.match(/^(?:([a-z]{3,9})\s+)?(\d{4})\b/i);
  if (!start) return 0;
  return Number(start[2]) * 12 + (start[1] ? months.indexOf(start[1].slice(0, 3).toLowerCase()) + 1 : 0);
}

export function uniqueExperience<T extends { title: string; company: string; period: string }>(rows: readonly T[]) {
  return uniqueRecords(rows, ({ title, company, period }) => recordKey(title, company, period))
    .sort((a, b) =>
      Number(/\b(present|current)\b/i.test(b.period)) - Number(/\b(present|current)\b/i.test(a.period))
      || periodStart(b.period) - periodStart(a.period)
    );
}

export function uniqueSkills<T extends { name: string; level: number; categories: readonly string[] }>(rows: readonly T[]) {
  const skills = new Map<string, T>();
  for (const skill of rows) {
    const name = normalizeSkill(skill.name);
    const key = recordKey(name);
    const previous = skills.get(key);
    skills.set(key, {
      ...(previous ?? skill),
      name: previous?.name ?? name,
      level: Math.max(previous?.level ?? skill.level, skill.level),
      categories: [...new Set([...(previous?.categories ?? []), ...skill.categories])],
    });
  }
  return [...skills.values()];
}
