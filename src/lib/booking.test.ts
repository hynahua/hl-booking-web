import { describe, expect, it } from "vitest";
import { nightsBetween, validateBooking } from "./booking";
import { getVenue } from "./venues";

const today = "2026-12-01";
const restaurant = getVenue("vue-de-monde")!;
const hotel = getVenue("the-langham-melbourne")!;
const venue = getVenue("royal-exhibition-building")!;

const contact = { name: "Mia Chen", email: "mia@example.com", phone: "", notes: "" };

describe("validateBooking", () => {
  it("accepts a valid restaurant booking", () => {
    const r = validateBooking(
      restaurant,
      { ...contact, date: "2026-12-05", time: "19:30", guests: "4" },
      today,
    );
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data).toMatchObject({ guests: 4, date: "2026-12-05", time: "19:30" });
  });

  it("rejects past dates, bad email and too many guests", () => {
    const r = validateBooking(
      restaurant,
      { ...contact, email: "nope", date: "2026-11-30", time: "19:30", guests: "50" },
      today,
    );
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["date", "email", "guests"]);
  });

  it("requires check-out after check-in for hotels", () => {
    const r = validateBooking(
      hotel,
      { ...contact, checkIn: "2026-12-10", checkOut: "2026-12-10", guests: "2", rooms: "1" },
      today,
    );
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.checkOut).toBeDefined();
  });

  it("accepts a valid hotel booking", () => {
    const r = validateBooking(
      hotel,
      { ...contact, checkIn: "2026-12-10", checkOut: "2026-12-12", guests: "2", rooms: "1" },
      today,
    );
    expect(r.ok).toBe(true);
  });

  it("requires an event type and minimum guests for venues", () => {
    const r = validateBooking(
      venue,
      { ...contact, date: "2027-02-14", time: "18:00", guests: "5", eventType: "" },
      today,
    );
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["eventType", "guests"]);
  });
});

describe("nightsBetween", () => {
  it("counts nights", () => {
    expect(nightsBetween("2026-12-10", "2026-12-13")).toBe(3);
  });
});

describe("encodeBooking / decodeBooking", () => {
  it("round-trips a booking, including non-ASCII text", async () => {
    const { encodeBooking, decodeBooking, newRef } = await import("./booking");
    const b = {
      ref: newRef(),
      venueSlug: "attica",
      name: "陈米娅",
      email: "mia@example.com",
      phone: "",
      guests: 2,
      notes: "Window seat, please",
      date: "2026-12-20",
      time: "19:00",
      createdAt: "2026-12-01T00:00:00.000Z",
    };
    expect(decodeBooking(encodeBooking(b))).toEqual(b);
    expect(b.ref).toMatch(/^HL-[A-Z2-9]{6}$/);
  });

  it("returns undefined for junk", async () => {
    const { decodeBooking } = await import("./booking");
    expect(decodeBooking("not-a-token")).toBeUndefined();
    expect(decodeBooking(undefined)).toBeUndefined();
  });
});
