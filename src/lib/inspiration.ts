import mountains from '@/assets/mountains.asset.json';
import space from '@/assets/space.asset.json';
import city from '@/assets/city.asset.json';

export const inspiration = [
  { title: 'Beyond the ordinary', category: 'NATURE', image: mountains.url, tag: 'Cinematic', prompt: 'A sweeping aerial journey through a remote Icelandic mountain valley at blue hour. A silver river winds between dramatic peaks as clouds drift slowly across the landscape. Smooth camera movement, atmospheric mist, and breathtaking scale.' },
  { title: 'A world away', category: 'SCI-FI', image: space.url, tag: 'Dreamlike', prompt: 'A solitary astronaut walks across the rugged surface of an alien planet. An enormous glowing orange planet rises on the horizon. The camera slowly pushes forward, with floating dust, dramatic golden backlight, and an epic sense of discovery.' },
  { title: 'After hours', category: 'URBAN', image: city.url, tag: 'Realistic', prompt: 'A slow tracking shot through a futuristic Tokyo street at night. Cyan and coral neon lights reflect on rain-soaked pavement. Steam rises between buildings, gentle rain falls, and the scene feels like a beautifully composed science fiction film.' },
] as const;
