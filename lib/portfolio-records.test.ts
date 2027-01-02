import { describe, expect, it } from "vitest";
import { recordKey, uniqueExperience, uniqueRecords, uniqueSkills } from "./portfolio-records";

describe("portfolio record normalization", () => {
  it("uses one normalized identity and keeps the first record", () => {
    const rows = [{ degree: "MSc  Physics", id: 2 }, { degree: "msc physics ", id: 3 }];
    expect(uniqueRecords(rows, ({ degree }) => recordKey(degree))).toEqual([rows[0]]);
  });

  it("places the current role first and keeps separate periods", () => {
    const roles = [
      { company: "Example", title: "Analyst", period: "Jan 2022 - June 2023" },
      { company: "Example", title: "Analyst", period: "Apr 2026 - Present" },
      { company: "Other", title: "Developer", period: "Sept 2023 - Mar 2026" },
      { company: " example ", title: "Analyst", period: "APR 2026 - PRESENT" },
    ];
    expect(uniqueExperience(roles)).toEqual([roles[1], roles[2], roles[0]]);
  });

  it("merges skill aliases and keeps categories from both records", () => {
    expect(uniqueSkills([
      { name: "Next JS", level: 85, categories: ["Frontend"] },
      { name: "Next.js", level: 90, categories: ["Frontend", "Backend"] },
      { name: "React Native", level: 75, categories: ["Mobile"] },
      { name: "React JS", level: 95, categories: ["Frontend"] },
    ])).toEqual([
      { name: "Next.js", level: 90, categories: ["Frontend", "Backend"] },
      { name: "React Native", level: 75, categories: ["Mobile"] },
      { name: "React", level: 95, categories: ["Frontend"] },
    ]);
  });
});
