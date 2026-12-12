import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";
import { formatRupees, packages } from "@/lib/site-data";

describe("growth packages", () => {
  it("lists the five packages at the owner's prices", () => {
    expect(packages.map((p) => [p.name, p.videosPerMonth, p.videosPerWeek, p.price])).toEqual([
      ["Bronze", 8, 2, 20000],
      ["Silver", 12, 3, 25000],
      ["Gold", 16, 4, 30000],
      ["Diamond", 20, 5, 35000],
      ["Platinum", 24, 6, 40000],
    ]);
  });

  it("shows prices in rupees", () => {
    expect(formatRupees(30000)).toBe("₹30,000");
  });
});

describe("contact form rules", () => {
  const valid = {
    name: "Arun Kumar",
    phone: "88255 16550",
    email: "",
    business: "",
    package: "",
    message: "Need videos for my shop",
    trap: "",
  };

  it("accepts an enquiry without an email", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a missing name, a bad phone and a bad email", () => {
    expect(contactSchema.safeParse({ ...valid, name: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});
