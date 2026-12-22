import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, phone, email, business, city, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name,
      phone,
      email: email || null,
      business: business || null,
      package: data.package || null,
      message: city ? `City: ${city}\n\n${message}` : message,
    });
    if (error) {
      console.error("contact insert failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true }; // a bot: stored, not emailed

    const text = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "-"}`,
      `Business: ${business || "-"}`,
      `City: ${city || "-"}`,
      `Package: ${data.package || "-"}`,
      "",
      message,
    ].join("\n");
    const result = await notifyOwner(
      { subject: "New enquiry from the Promotion Hub website", text, ...(email ? { replyTo: email } : {}) },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
