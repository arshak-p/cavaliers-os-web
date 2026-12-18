import type { NewsletterInput } from "@/lib/validation/newsletter";

export interface ServiceResult {
  ok: boolean;
  message: string;
}

/**
 * Subscribe an email to updates.
 * Mocked for now: it resolves after a short delay. When the client's API exists, replace the body
 * with `apiFetch("/newsletter", { method: "POST", body: input })`; callers do not change.
 */
export async function subscribeToNewsletter(input: NewsletterInput): Promise<ServiceResult> {
  void input;
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { ok: true, message: "Thanks, you are on the list" };
}
