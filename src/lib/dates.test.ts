import { describe, expect, it } from "vitest";
import { addDays, dateOptions, formatDateAU, formatTimeAU, todayInMelbourne } from "./dates";

describe("dates", () => {
  it("uses Melbourne's date, which can be a day ahead of UTC", () => {
    // 20:00 UTC on 1 Dec is 07:00 on 2 Dec in Melbourne (AEDT, UTC+11)
    expect(todayInMelbourne(new Date("2026-12-01T20:00:00Z"))).toBe("2026-12-02");
  });

  it("adds days across month ends", () => {
    expect(addDays("2026-12-30", 3)).toBe("2027-01-02");
  });

  it("formats dates and times in Australian English", () => {
    expect(formatDateAU("2026-12-20")).toBe("Sun 20 Dec 2026");
    expect(formatTimeAU("19:30")).toBe("7:30 pm");
    expect(formatTimeAU("12:00")).toBe("12:00 pm");
    expect(formatTimeAU("00:00")).toBe("12:00 am");
  });

  it("builds date options", () => {
    const opts = dateOptions("2026-12-30", 3);
    expect(opts.map((o) => o.value)).toEqual(["2026-12-30", "2026-12-31", "2027-01-01"]);
    expect(opts.map((o) => o.label)).toEqual(["Wed 30 Dec", "Thu 31 Dec", "Fri 1 Jan 2027"]);
  });
});
