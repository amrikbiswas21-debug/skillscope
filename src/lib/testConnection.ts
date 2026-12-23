import { supabase } from "./supabase";

export async function testConnection() {
  const { error } = await supabase
    .from("profiles")
    .select("*")
    .limit(1);

  if (error) {
    console.error("Supabase error:", error.message);
    return false;
  }

  console.log("SkillScope connected to Supabase!");
  return true;
}