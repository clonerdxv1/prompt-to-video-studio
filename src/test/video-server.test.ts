import { afterEach, describe, expect, it, vi } from 'vitest';
import { requestVideo } from '@/lib/video.server';
const input = { prompt: 'A mountain valley at sunrise', model: 'text2video', aspectRatio: '16:9', style: 'Cinematic' } as const;
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
describe('Anabot server handling', () => {
  it('does not contact Anabot without a configured key', async () => {
    vi.stubEnv('ANABOT_API_KEY', '');
    const fetchMock = vi.fn(); vi.stubGlobal('fetch', fetchMock);
    const result = await requestVideo(input);
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error).toContain('API key is not configured');
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('returns an honest authentication error', async () => {
    vi.stubEnv('ANABOT_API_KEY', 'test-only-not-a-real-key');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 401 })));
    const result = await requestVideo(input);
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error).toContain('Anabot rejected the API key');
  });
  it('distinguishes a timeout from successful generation', async () => {
    vi.stubEnv('ANABOT_API_KEY', 'test-only-not-a-real-key');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('Timeout', 'TimeoutError')));
    const result = await requestVideo(input);
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error).toContain('110 seconds');
  });
});
