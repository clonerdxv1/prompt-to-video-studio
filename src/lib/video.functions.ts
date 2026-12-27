import { createServerFn } from '@tanstack/react-start';
import { videoInputSchema } from './video';
import { requestVideo } from './video.server';

export const generateVideo = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) => videoInputSchema.parse(data))
  .handler(async ({ data }) => requestVideo(data));
