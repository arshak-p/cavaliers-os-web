import { describe, expect, it } from "vitest";
import { finderJobs } from "@/content/data/finderJobs";
import { finderTalent } from "@/content/data/finderTalent";
import { fitScore } from "./TalentFinder";

describe("fitScore", () => {
  it("stays between 0 and 99 for every pairing", () => {
    for (const t of finderTalent) {
      for (const j of finderJobs) {
        const score = fitScore(t, j);
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(99);
      }
    }
  });

  it("ranks a freelancer with the matching skills above one without", () => {
    const job = finderJobs[0];
    const matching = { ...finderTalent[0], skills: job.skills, level: job.level, available: true };
    const unrelated = { ...finderTalent[0], skills: ["Cooking"], level: "Entry", available: false };
    expect(fitScore(matching, job)).toBeGreaterThan(fitScore(unrelated, job));
  });
});
