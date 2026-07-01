import { describe, it, expect } from "vitest";
import { convertToDisplayTime } from "../app/utils/convertToDisplayTime";
import calculateAvgReviews from "../app/utils/calculateAvgReviews";
import { times } from "../data/times";
import type { Review } from "@prisma/client";

const review = (rating: number) => ({ rating } as Review);

describe("convertToDisplayTime", () => {
  it("maps midnight, noon, and evening slots to 12-hour labels", () => {
    expect(convertToDisplayTime("00:00:00.000Z")).toBe("12:00 AM");
    expect(convertToDisplayTime("12:00:00.000Z")).toBe("12:00 PM");
    expect(convertToDisplayTime("14:30:00.000Z")).toBe("2:30 PM");
    expect(convertToDisplayTime("21:30:00.000Z")).toBe("9:30 PM");
  });
});

describe("calculateAvgReviews", () => {
  it("returns 0 when there are no reviews", () => {
    expect(calculateAvgReviews([])).toBe(0);
  });

  it("averages ratings and formats to one decimal", () => {
    expect(calculateAvgReviews([review(4), review(5)])).toBe("4.5");
    expect(calculateAvgReviews([review(5), review(5), review(4)])).toBe("4.7");
  });
});

describe("times data", () => {
  it("covers the full day in 30-minute slots", () => {
    expect(times).toHaveLength(48);
    for (const t of times) {
      expect(t.time).toMatch(/^\d{2}:\d{2}:00\.000Z$/);
      expect(Array.isArray(t.searchTimes)).toBe(true);
    }
  });
});
