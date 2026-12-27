import { buildVideoPrompt, parseVideoResponse, type VideoInput, type VideoResult } from './video';

export async function requestVideo(input: VideoInput): Promise<VideoResult> {
  const key = process.env['ANABOT_API_KEY'];
  if (!key) return { success: false, error: 'API key is not configured. Add ANABOT_API_KEY in Project Settings → Secrets to enable video generation.' };
  try {
    const response = await fetch(`https://anabot.my.id/api/ai/${input.model}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: buildVideoPrompt(input), apikey: key }),
      signal: AbortSignal.timeout(110_000),
    });
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) return { success: false, error: 'Anabot rejected the API key. Check that your key is valid and has access to this engine.' };
      if (response.status === 429) return { success: false, error: 'Anabot is receiving too many requests. Please try again later.' };
      return { success: false, error: `Anabot could not complete the request (HTTP ${response.status}). ${input.model === 'sora' ? 'Try the Text to Video engine instead.' : 'Please try again later.'}` };
    }
    const body: unknown = await response.json();
    return parseVideoResponse(body);
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'name' in error && (error.name === 'TimeoutError' || error.name === 'AbortError')) return { success: false, error: 'Generation timed out after 110 seconds. Anabot may still be processing your request; wait before trying again.' };
    return { success: false, error: 'Unable to reach Anabot or read its response. Please try again later.' };
  }
}
