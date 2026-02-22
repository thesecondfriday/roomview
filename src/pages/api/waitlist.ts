import type { APIRoute } from "astro";
import { supabase } from "../../lib/supabase";

export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
  const formData = await request.formData();
  const email = formData.get("email")?.toString().trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return redirect("/#waitlist", 303);
  }

  const { error } = await supabase
    .from("waitlist")
    .upsert({ email }, { onConflict: "email" });

  if (error) {
    console.error("Supabase waitlist insert error:", error.message);
    return redirect("/#waitlist", 303);
  }

  return redirect("/waitlist/thanks", 303);
};
