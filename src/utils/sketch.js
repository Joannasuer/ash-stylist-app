import { supabase } from "./supabase";
// src/utils/sketch.js

// Generate a fashion sketch via Pollinations.ai (free, no API key)
export async function generateSketch(prompt, designOptions, userProfile) {
  const fabric = designOptions?.fabric || "silk";
  const silhouette = designOptions?.silhouette || "fitted";

  const fullPrompt = [
    "high-fashion couture sketch",
    `${silhouette} silhouette`,
    `${fabric} fabric`,
    prompt,
    "editorial fashion illustration",
    "elegant runway pose",
    "black and white pencil rendering",
    "minimalist white background",
    "professional croquis style",
  ].join(", ");

  const seed = Math.floor(Math.random() * 1_000_000);
  const url =
    "https://image.pollinations.ai/prompt/" +
    encodeURIComponent(fullPrompt) +
    `?width=600&height=800&model=flux&nologo=true&seed=${seed}`;

  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error();
  const blob = await response.blob();
  if (!blob.type.startsWith("image/") || blob.size > 12000000) throw Error();
  const bitmap = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext("2d").drawImage(bitmap, 0, 0);
  bitmap.close();
  return canvas.toDataURL("image/png");
}

// Save a generated sketch to the user's history
export async function saveSketchToDatabase(
  userId,
  prompt,
  designOptions,
  imageUrl,
) {
  try {
    const { data, error } = await supabase
      .from("sketches")
      .insert({
        user_id: userId,
        prompt,
        design_options: designOptions,
        image_url: imageUrl,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Failed to save sketch:", error);
    return null;
  }
}

// Load the user's sketch history
export async function getUserSketches(userId, limit = 10) {
  try {
    const { data, error } = await supabase
      .from("sketches")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Failed to load sketches:", error);
    throw error;
  }
}
