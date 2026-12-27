import { describe, expect, it } from 'vitest';
import { buildVideoPrompt, parseVideoResponse, videoInputSchema } from '@/lib/video';
const input = { prompt: 'A mountain valley at sunrise', model: 'text2video', aspectRatio: '16:9', style: 'Cinematic' } as const;
describe('Video generation requirements', () => {
  it('rejects prompts shorter than 10 trimmed characters', () => {
    expect(videoInputSchema.safeParse({ ...input, prompt: '  short  ' }).success).toBe(false);
    expect(videoInputSchema.safeParse({ ...input, prompt: '1234567890' }).success).toBe(true);
  });
  it('accepts 2000 characters and rejects longer prompts', () => {
    expect(videoInputSchema.safeParse({ ...input, prompt: 'a'.repeat(2000) }).success).toBe(true);
    expect(videoInputSchema.safeParse({ ...input, prompt: 'a'.repeat(2001) }).success).toBe(false);
  });
  it('appends selected style and ratio without changing the scene', () => {
    expect(buildVideoPrompt({ ...input, style: 'Animation', aspectRatio: '9:16' })).toBe('A mountain valley at sunrise\n\nVisual style: Animation. Compose the video in a 9:16 aspect ratio.');
  });
  it('accepts the supplied Anabot success response', () => {
    const url = 'https://anabot.my.id/api/uploads/example.mp4';
    expect(parseVideoResponse({ success: true, data: { result: url } })).toEqual({ success: true, url });
  });
  it('does not report Sora provider failure as success', () => {
    expect(parseVideoResponse({ success: false, error: 'Internal Server Error' }).success).toBe(false);
  });
  it('rejects unsafe returned video URLs', () => {
    expect(parseVideoResponse({ success: true, data: { result: 'javascript:alert(1)' } }).success).toBe(false);
  });
  it('rejects unknown engines and output options', () => {
    expect(videoInputSchema.safeParse({ ...input, model: 'arbitrary-path' }).success).toBe(false);
    expect(videoInputSchema.safeParse({ ...input, aspectRatio: '100:1' }).success).toBe(false);
    expect(videoInputSchema.safeParse({ ...input, style: 'Other' }).success).toBe(false);
  });
});
