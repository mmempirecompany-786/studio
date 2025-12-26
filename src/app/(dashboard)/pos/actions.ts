'use server';
/**
 * This file is the single source of truth for all page server actions.
 * It is used by the page to perform all of its server-side operations.
 */
import { processVoiceOrder as processVoiceOrderFlow } from "@/ai/flows/process-voice-order";

export async function processVoiceOrder(audioDataUri: string) {
    return processVoiceOrderFlow(audioDataUri);
}
