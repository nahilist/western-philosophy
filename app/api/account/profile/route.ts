import type { User } from "@supabase/supabase-js";
import { profileUpdateSchema } from "@/lib/validations/account";
import { requireAuthenticatedUser } from "@/lib/server/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { jsonError, jsonSuccess, requestBodyErrorResponse } from "@/lib/server/http";
import { readJsonBody, RequestBodyError } from "@/lib/server/request";
import { checkRateLimit } from "@/lib/security/rate-limit";

export const dynamic = "force-dynamic";

const PROFILE_COLUMNS =
  "id, email, full_name, avatar_url, favorite_tradition, created_at, updated_at";

function sanitizeAvatarUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= 1000 && /^https?:\/\//i.test(trimmed)
    ? trimmed
    : null;
}

function fallbackFullName(user: User): string {
  for (const candidate of [
    user.user_metadata?.full_name,
    user.user_metadata?.name,
    user.email?.split("@")[0],
  ]) {
    if (typeof candidate === "string") {
      const trimmed = candidate.trim().slice(0, 100).trim();
      if (trimmed) return trimmed;
    }
  }
  return "Philosopher";
}

function fallbackFavoriteTradition(user: User): string {
  const raw = user.user_metadata?.favorite_tradition;
  if (typeof raw === "string") {
    const trimmed = raw.trim().slice(0, 50);
    if (trimmed) return trimmed;
  }
  return "Rationalism";
}

function buildFallbackProfile(user: User, now = new Date().toISOString()) {
  return {
    id: user.id,
    email: user.email?.trim() ?? "",
    full_name: fallbackFullName(user),
    avatar_url: sanitizeAvatarUrl(user.user_metadata?.avatar_url ?? user.user_metadata?.picture),
    favorite_tradition: fallbackFavoriteTradition(user),
    created_at: user.created_at ?? now,
    updated_at: user.updated_at ?? now,
  };
}

export async function GET() {
  const auth = await requireAuthenticatedUser();
  if (!auth) return jsonError("Authentication required.", "UNAUTHORIZED", 401);

  const { data, error } = await auth.supabase
    .from("profiles")
    .select(PROFILE_COLUMNS)
    .eq("id", auth.user.id)
    .maybeSingle();

  if (error) return jsonError("Unable to load profile.", "DATABASE_ERROR", 500);

  return jsonSuccess(data ?? buildFallbackProfile(auth.user));
}
export async function PATCH(request: Request) {
  try {
    const auth = await requireAuthenticatedUser();
    if (!auth) return jsonError("Authentication required.", "UNAUTHORIZED", 401);

    const rateLimit = await checkRateLimit(`account:profile:${auth.user.id}`, {
      windowSeconds: 60,
      maxRequests: 20,
    });
    if (!rateLimit.success) {
      return jsonError("Too many profile updates.", "RATE_LIMIT_EXCEEDED", 429, undefined, {
        "Retry-After": String(rateLimit.resetSeconds),
      });
    }

    const validation = profileUpdateSchema.safeParse(await readJsonBody(request, 4_096));
    if (!validation.success) {
      return jsonError(
        validation.error.issues[0]?.message ?? "Invalid profile data.",
        "VALIDATION_ERROR",
        400,
        validation.error.flatten()
      );
    }

    const now = new Date().toISOString();
    const { data, error } = await auth.supabase
      .from("profiles")
      .update({ ...validation.data, updated_at: now })
      .eq("id", auth.user.id)
      .select(PROFILE_COLUMNS)
      .maybeSingle();

    if (error) return jsonError("Unable to update profile.", "DATABASE_ERROR", 500);
    if (data) return jsonSuccess(data);

    // Provision missing profile rows (e.g., users created before the auth trigger) via admin client since authenticated lacks INSERT grant.
    const fallback = buildFallbackProfile(auth.user, now);
    if (!fallback.email) {
      return jsonError("Account email is required to create profile.", "VALIDATION_ERROR", 400);
    }

    const writer = createAdminClient() ?? auth.supabase;
    const { data: created, error: createError } = await writer
      .from("profiles")
      .upsert(
        {
          id: auth.user.id,
          email: fallback.email,
          full_name: validation.data.full_name ?? fallback.full_name,
          avatar_url: fallback.avatar_url,
          favorite_tradition: validation.data.favorite_tradition ?? fallback.favorite_tradition,
          created_at: fallback.created_at,
          updated_at: now,
        },
        { onConflict: "id" }
      )
      .select(PROFILE_COLUMNS)
      .single();

    if (!createError && created) return jsonSuccess(created);

    // shortcut: when deployed without SUPABASE_SECRET_KEY and before migration 0004 restores INSERT on profiles, persist via Auth user_metadata; remove once 0004/secret key is deployed.
    if (createError?.code === "42501") {
      const { data: updatedAuth, error: authError } = await auth.supabase.auth.updateUser({
        data: validation.data,
      });
      if (!authError && updatedAuth.user) {
        return jsonSuccess(buildFallbackProfile(updatedAuth.user, now));
      }
      console.error("[Account Profile] Auth metadata fallback failed", authError?.message);
    }

    console.error("[Account Profile] Provisioning failed", createError?.code);
    return jsonError("Unable to update profile.", "DATABASE_ERROR", 500);
  } catch (error) {
    if (error instanceof RequestBodyError) return requestBodyErrorResponse(error);
    console.error("[Account Profile] PATCH failed", error);
    return jsonError("Internal server error.", "INTERNAL_ERROR", 500);
  }
}
