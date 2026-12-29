/**
 * Kill switch for scheduled/cron OpenAI spend (article generation, etc.).
 * Must be exactly "true" to run automation. Unset or any other value = off.
 * Does not gate manual admin generate or on-demand Listen/TTS.
 */
export function isAiAutomationEnabled(): boolean {
  return process.env.AI_AUTOMATION_ENABLED === "true";
}
