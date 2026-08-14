import { supabase } from "../../../config/supabase.js";

export const createUser = async (userData) => {
  const { data, error } = await supabase
    .from("users")
    .insert([userData])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};