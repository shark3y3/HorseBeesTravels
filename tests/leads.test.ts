import test from "node:test";
import assert from "node:assert/strict";
import { enquirySchema, normalisePhone } from "../src/lib/leads/schema.ts";

test("normalisePhone accepts international formats", () => {
  assert.equal(normalisePhone("+44 (20) 7946-0958"), "+442079460958");
  assert.equal(normalisePhone("020 7946 0958"), "+02079460958");
});

test("normalisePhone rejects invalid phone values", () => {
  assert.equal(normalisePhone("123"), "");
  assert.equal(normalisePhone("call me at 1234567890"), "");
});

test("enquiry schema accepts a valid lead", () => {
  const result = enquirySchema.safeParse({
    firstName: "Ada",
    lastName: "Lovelace",
    email: "ada@example.com",
    phone: "+44 20 7946 0958",
    company: "",
    services: ["holidays"],
    destination: "Bali",
    travelStart: "",
    travelEnd: "",
    datesFlexible: true,
    travellers: "2",
    budgetRange: "3-5 lakh",
    message: "A quiet itinerary.",
    consent: true,
    honeypot: "",
    renderedAt: new Date().toISOString(),
    turnstileToken: "test-token",
  });
  assert.equal(result.success, true);
});

test("enquiry schema rejects missing consent and services", () => {
  const result = enquirySchema.safeParse({
    firstName: "Ada",
    lastName: "Lovelace",
    email: "ada@example.com",
    phone: "+44 20 7946 0958",
    services: [],
    datesFlexible: false,
    consent: false,
    honeypot: "",
    renderedAt: new Date().toISOString(),
    turnstileToken: "test-token",
  });
  assert.equal(result.success, false);
});
