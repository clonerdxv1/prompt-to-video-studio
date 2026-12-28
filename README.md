# Prompt to Video Studio

REQUEST 

async function textToVideo(prompt, apikey) {
  try {
    const response = await fetch('https://anabot.my.id/api/ai/text2video', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ "prompt": prompt, "apikey": apikey })
    });
    return await response.json();
  } catch (error) {
    return error;
  }
}
RESPONSE 

{
  "success": true,
  "data": {
    "result": "https://anabot.my.id/api/uploads/A_vibrant_surreal_landscape_fe_1798389211699.mp4"
  }
}

REQUEST

async function sora(prompt, apikey) {
  try {
    const response = await fetch('https://anabot.my.id/api/ai/sora', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ "prompt": prompt, "apikey": apikey })
    });
    return await response.json();
  } catch (error) {
    return error;
  }
}

RESPONSE 

{
  "success": false,
  "error": "Internal Server Error"
}


ACHY SA BNANA

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/26aef9d1-4233-4d1e-876b-d3bab6e3c7d3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
