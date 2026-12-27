import { z } from 'zod';

export const videoInputSchema = z.object({
  prompt: z.string().trim().min(10, 'Describe your scene in at least 10 characters.').max(2000, 'Keep your prompt under 2,000 characters.'),
  model: z.enum(['text2video', 'sora']),
  aspectRatio: z.enum(['16:9', '9:16', '1:1']),
  style: z.enum(['Cinematic', 'Realistic', 'Animation', 'Dreamlike']),
});
export type VideoInput = z.infer<typeof videoInputSchema>;
export type VideoResult = { success: true; url: string } | { success: false; error: string };
export type Creation = VideoInput & { id: string; url: string };
export function buildVideoPrompt(input: VideoInput) {
  return `${input.prompt.trim()}\n\nVisual style: ${input.style}. Compose the video in a ${input.aspectRatio} aspect ratio.`;
}
export function parseVideoResponse(body: unknown): VideoResult {
  const parsed = z.object({ success: z.literal(true), data: z.object({ result: z.url() }) }).safeParse(body);
  if (!parsed.success) return { success: false, error: 'Anabot could not generate this video. Try again, or switch engines if Sora is unavailable.' };
  const url = new URL(parsed.data.data.result);
  if (url.protocol !== 'https:') return { success: false, error: 'Anabot returned an invalid video link. Please try again.' };
  return { success: true, url: url.href };
}
