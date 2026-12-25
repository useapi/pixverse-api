# PixVerse API examples: PixVerse V7, Seedance 2.6, Veo 3.1, Midjourney V8.2, music videos (useapi.net)

Runnable Node.js examples for the [PixVerse API](https://useapi.net/docs/api-pixverse-v2?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) by [useapi.net](https://useapi.net/?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), a third-party REST API for [PixVerse](https://pixverse.ai) by AIsphere. It uses your [PixVerse subscription](https://app.pixverse.ai/subscribe): Free (Basic), Standard $10, Pro $30, Premium $60, Ultra $199 or Team Ultra $199 a seat a month (as of December 2026).

The API makes PixVerse V7, V6 and C1 video and runs the models PixVerse hosts, such as Seedance 2.6, Kling 4.5 Preview, Muse Video 2 and Veo 3.1. It also makes images, among them Muse Image 2, Midjourney V8.2 and Nano Banana 3, music, speech and lip-synced music videos. The [table below](#models-and-features) has every model and feature. PixVerse's own developer API bills its own API credits, which are kept apart from PixVerse subscriptions.

[![A dancer with an afro, black sunglasses and a white shirt in a colorful retro set, with a lyric caption: a frame of an AI music video made with the useapi.net PixVerse API](https://media.useapi.net/pixverse/2026-11-10-music-video-article/pixverse-music-video-cant-stop-this-1080p-poster.jpg)](https://www.youtube.com/watch?v=VDKYSzk3JQI)

*A frame of a 2½-minute music video in 1080p, made from one song and one photo. [Watch it on YouTube](https://www.youtube.com/watch?v=VDKYSzk3JQI) or read [how it was made](https://useapi.net/docs/articles/pixverse-music-video-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api).*

## New in December 2026

- December 24: [Muse Image 2](https://useapi.net/blog/261224p?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) by Meta, on Standard and higher plans. It makes 2K pictures with words you can read, for 4 credits each. That is $0.02 a picture on Pro (as of December 2026)
- December 24: [PixVerse V7 Flash and V7 Draft](https://useapi.net/blog/261224?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), on Standard and higher plans. V7 Flash makes videos with sound from 4 credits a second, V7 from 8. V7 Draft shows you a 480p draft, and [videos/create-final](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-final?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) renders the one you like at 720p or 1080p
- December 23: [Kling 4.5 Preview Draft](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), a 480p draft of 3 to 45 seconds. [videos/create-final](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-final?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) renders the one you like in 1080p
- December 22: [Seedance 2.6 Flash](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), videos of 4 to 30 seconds with sound at a quarter of the price of Seedance 2.6 or less
- December 19: [images in 8K](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) with Kling Image 4.0, and [more than 1,300 newer effect templates](https://useapi.net/blog/261219?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api)

[![Wide website banner made with Muse Image 2: a night market on the Moon with lantern-lit stalls, the headline MOON NIGHT MARKET, a button that says Book a table, and the Earth in a dark sky](https://media.useapi.net/blog/2026-12-24-pixverse-muse-image-2/pixverse-muse-image-2-website-banner.jpg)](https://useapi.net/blog/261224p?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api)

*Made with Muse Image 2 from a poster and a prompt, in about 20 seconds. [See all seven pictures with their prompts](https://useapi.net/blog/261224p?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api).*

## Models and features

| Model or feature | What it does | Docs |
|---|---|---|
| Kling 4.5 Preview and Kling 4.5 Preview Draft | Text to video, image to video, first and last frame. 3 to 45 seconds with sound. Try the idea as a 480p draft, then render the same video in 1080p within 14 days | [videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), [create-final](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-final?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Seedance 2.6 and 2.6 Flash | 4 to 30 seconds with sound. Seedance 2.6 goes up to 4K, 2.6 Flash up to 1080p | [videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| PixVerse V7, V7 Flash and V7 Draft | 3 to 60 seconds with sound, with up to 30 reference images. V7 goes from 480p to 1440p. V7 Flash costs less, at 480p and 720p. Try the idea as a 480p V7 Draft, then render it at 720p or 1080p within 14 days | [videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), [create-final](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-final?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| PixVerse V6 and C1 | 1 to 15 seconds up to 1080p, Off-Peak mode for less. V6 also makes multi-shot video | [videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Muse Video 2 | Meta's video model, 4 to 30 seconds in 720p with sound | [videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| HappyWan, Wan 3.0 and HappyHorse 1.0 | Alibaba's video models. HappyWan makes up to 45 seconds and takes up to 50 reference images | [create-fusion](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-fusion?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Seedance 2.5, 2.5 Flash, 2.5 Draft, 2.0, 2.0 Fast and 2.0 Mini | Seedance 2.5 makes up to 30 seconds and up to 4K. A 2.5 Draft can be finished in 1080p or 4K | [videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), [create-final](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-final?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Kling 4.0, O3 and 3.0 | Up to 4K with sound, Kling 4.0 up to 30 seconds | [videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Veo 3.1 Lite, Fast and Standard | Google's video models, 4, 6 or 8 seconds | [videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| MiniMax H3 and H3 Max (Hailuo 3.0), Gemini Omni Flash, FLUX 3, Grok Imagine and Grok Imagine 1.5 | More hosted video models | [model capabilities](https://useapi.net/docs/api-pixverse-v2/model-capabilities?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| First and last frame, references | A video between two pictures, or from reference images, videos and sound files | [create-frames](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-frames-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), [create-fusion](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-fusion?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Edit a video by prompt | Replace a person or change the scene with PixVerse V7 and up to 10 reference images, or with Seedance and Muse Video 2. PixVerse V5.5 edits from a prompt alone | [videos/modify](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-modify?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Motion control, lip-sync, extend | Move a character like the person in a video (PixVerse V5.6), sync lips to a sound file or a text (PixVerse V5), make a video longer | [motion-control](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-motion-control?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), [lipsync](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-lipsync?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), [extend](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-extend-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Effect templates | Send a picture, pick a template, no prompt needed | [effects list](https://useapi.net/docs/api-pixverse-v2/get-pixverse-videos-effects?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| [Muse Image 2](https://useapi.net/blog/261224p?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) | Meta's image model. 2K pictures with readable text, in 12 shapes from 21:9 to 1:2. Takes up to 10 reference images at no extra cost | [images/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Midjourney V8.2 and Niji V7 | Midjourney images, with vary and upscale | [images/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Nano Banana 3, Kling Image 4.0 | Images up to 8K (`4320p`) | [images/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| GPT Image 2.6 Flare and Sunburst | Images up to 4K, animated GIFs | [images/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Krea 3 and 2, Seedream 5.5, 5.0 Pro, 5.0 Lite, 4.5 and 4.0, MiniMax H3 Image, GPT Image 2.5 and 2.0, Nano Banana Pro, 2.1, 2, 2 Lite and Nano Banana, Kling O3 and 3.0 Image, Qwen Image | More image models. Several cost no credits on higher plans | [images/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Music video | A song and a photo become a lip-synced music video (PixVerse's One-Click MV) | [music-video/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-music-video-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| MiniMax Music 3.0 and 2.6, ElevenLabs Music v2, Lyria 3 Pro | Songs with vocals, with your lyrics or without, and instrumentals | [music/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-music-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Eleven v4, v4 Turbo, v3, Turbo v2.5 and Eleven Multilingual v2, MiniMax Speech 2.8 HD and MiniMax Speech 2.8 Turbo | Text to speech in the voice you pick | [speech/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-speech-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Seed Audio 1.5 | Speech, music or sound effects from a description, no voice needed | [speech/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-speech-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| Video and image upscale | PixVerse and Topaz upscalers, with a free price quote | [videos/upscale](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-upscale?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), [images/upscale](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-upscale?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |

## Examples

Each example reads a list of jobs from a JSON file (`prompts.json`, `music-videos.json`), submits them through the useapi.net PixVerse API, polls each task until it is final, and downloads every finished MP4, so you can queue a batch and come back to the winners.

| Example | What it does | Tutorial |
|---|---|---|
| [`video/`](./video) | Batch-generate PixVerse V7, V7 Flash, V6 and C1 video, text-to-video and image-to-video, with sound, multi-shot, and any hosted model (Seedance 2.6, 2.5 and 2.0, Kling 4.5 Preview, 4.0, O3 and 3.0, Muse Video 2, Veo 3.1, MiniMax H3, Grok Imagine, HappyWan, HappyHorse 1.0) selectable per prompt | [How to Generate AI Video with PixVerse V6 via the PixVerse API](https://useapi.net/docs/articles/pixverse-demo?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| [`midjourney/`](./midjourney) | Make Midjourney V8.2 and Niji V7 images from a prompt, save them, and optionally make a variation (subtle or strong) and an upscale (subtle or creative) of each, with the two prompts of the article | [Midjourney API: How to Make Midjourney Images from Code](https://useapi.net/docs/articles/midjourney-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| [`music-video/`](./music-video) | Turn a song and a character photo into a finished, lip-synced music video (PixVerse's One-Click MV): performance, expressive or storytelling, 720p or 1080p, with a free price quote first and every extra file downloaded | [How to Make an AI Music Video from a Song with the PixVerse API](https://useapi.net/docs/articles/pixverse-music-video-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| [`gpt-image-2-6-gif/`](./gpt-image-2-6-gif) | Make looping animated GIFs from a text prompt with GPT Image 2.6 Flare and Sunburst: size, 2 to 16 frames, frame speed and detail level per prompt, free on PixVerse Ultra | [How to Generate Animated GIFs with the GPT Image 2.6 API](https://useapi.net/docs/articles/gpt-image-2-6-gif-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |
| [`n8n/`](./n8n) | An n8n workflow: a Google Sheet queue (plus a form) that makes PixVerse V7 and V6, Seedance 2.6 and 2.5, Kling 4.5 Preview and 4.0, Muse Video 2, Veo 3.1 and MiniMax H3 videos on your PixVerse accounts, writes each video id at once, and optionally saves the results to Google Drive | [PixVerse API](https://useapi.net/docs/api-pixverse-v2?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) |

Swap the person or the product in a video you filmed, or restyle it with a prompt: [How to Swap a Person or Product in Your Own Video with AI](https://useapi.net/docs/articles/swap-person-or-product-in-video-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) runs the same clip through Google Flow, HappyWan, Kling and PixVerse, with the price of an 8-second edit and curl for each. Since December 15, PixVerse V7 also puts a person from your picture into the video: see [POST /videos/modify](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-modify?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api).

The article in other languages: [中文](https://useapi.net/docs/articles/swap-person-or-product-in-video-api-zh?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) · [日本語](https://useapi.net/docs/articles/swap-person-or-product-in-video-api-ja?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) · [Português](https://useapi.net/docs/articles/swap-person-or-product-in-video-api-pt?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) · [Español](https://useapi.net/docs/articles/swap-person-or-product-in-video-api-es?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) · [Tiếng Việt](https://useapi.net/docs/articles/swap-person-or-product-in-video-api-vi?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) · [Bahasa Indonesia](https://useapi.net/docs/articles/swap-person-or-product-in-video-api-id?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) · [ไทย](https://useapi.net/docs/articles/swap-person-or-product-in-video-api-th?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api).

## Quick start

You need [Node.js](https://nodejs.org) v21 or newer (no dependencies to install), a useapi.net [API token](https://useapi.net/docs/start-here/setup-useapi?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), and a connected [PixVerse account](https://useapi.net/docs/start-here/setup-pixverse?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) (one [$15/month subscription](https://useapi.net/docs/subscription?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) covers every useapi.net API):

```bash
git clone https://github.com/useapi/pixverse-api.git
cd pixverse-api/video
node ./pixverse.mjs <API_TOKEN> <EMAIL>
```

`API_TOKEN` is your useapi.net token and `EMAIL` is your connected PixVerse account email — every script looks the account up by email automatically. Edit `prompts.json` in each folder to queue your own prompts. The PixVerse API is served under the `/v2/pixverse/...` base path; every supported parameter is documented on the [POST /videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) endpoint page.

## MCP server

[![PixVerse MCP connector](https://glama.ai/mcp/connectors/net.useapi/pixverse/badges/score.svg)](https://glama.ai/mcp/connectors/net.useapi/pixverse)

useapi.net also runs a hosted [Model Context Protocol](https://modelcontextprotocol.io) server for PixVerse, so an AI assistant such as the Claude app, ChatGPT, Claude Code, Cursor or VS Code Copilot can use it on your PixVerse accounts. It has 40 tools: videos from text, an image, an effect template, first and last frames, keyframes or reference images, with PixVerse's own models and third-party ones such as Seedance 2.6 and 2.5; extend, modify, lip-sync, motion control and upscale; images, including Midjourney, and image upscale; songs, music videos and speech; uploads, your PixVerse history and running jobs; deleting the videos, images, music and speech clips you made. Free price quotes (`quote: true`) for upscales and music videos. Nothing to install or run locally.

- Endpoint: `https://api.useapi.net/v2/pixverse/mcp`
- Transport: Streamable HTTP
- Authorization: your useapi.net API token in the `Authorization: Bearer …` header, and an account connected with the [PixVerse setup](https://useapi.net/docs/start-here/setup-pixverse?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api). The Claude app and ChatGPT sign in with OAuth instead.
- Listed in the official MCP Registry as `net.useapi/pixverse`

Claude Code:

```bash
claude mcp add --transport http useapi-pixverse https://api.useapi.net/v2/pixverse/mcp --header "Authorization: Bearer YOUR_API_TOKEN"
```

Cursor, VS Code, Windsurf, the Claude app, ChatGPT and the full tool list: [PixVerse MCP server docs](https://useapi.net/docs/api-pixverse-v2/mcp?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api). useapi.net is a third-party API, not affiliated with PixVerse.

## Use with Claude Code

This repo is also a Claude Code plugin marketplace. The plugin adds the hosted PixVerse MCP server, and reads your token from the `USEAPI_TOKEN` environment variable, so set it before you start Claude Code:

```bash
export USEAPI_TOKEN=user:12345-...      # your useapi.net API token
```

Then, inside Claude Code:

```
/plugin marketplace add useapi/pixverse-api
/plugin install pixverse@useapi-pixverse
```

On Claude Code 2.1.275 or later, `/plugin install pixverse --marketplace useapi/pixverse-api` does both in one step. Run `/mcp` to check that `useapi-pixverse` is connected.

## Use with Gemini CLI

This repo is also a Gemini CLI extension with the same MCP server:

```bash
gemini extensions install https://github.com/useapi/pixverse-api
```

The install asks for your useapi.net API token and keeps it in the system keychain. Change it later with `gemini extensions config useapi-pixverse`, and check the connection with `gemini mcp list`.

## Common questions

<!-- Mirrors the Questions block on useapi.net/docs/api-pixverse-v2 (2026-10-21, prices re-read 2026-11-15: PixVerse's price page, the subscribe page and BytePlus model pricing in a browser, all unchanged; PixVerse Ultra is now $199 / 30,000 credits, and Ultra takes 50% off Seedance 2.0 and 45% off 2.5 by default through useapi.net (unless the request sends relax_mode false, measured live 2026-11-15), so 5 s at 1080p on Ultra billed yearly ($1,788 / 12 / 30,000 = $0.0049667 a credit) is 225 credits = $1.12 and 468 credits = $2.32). Official: https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0.md (225 credits = USD 1, V6 1080p with sound 23 credits/s = $0.102/s, no Off-Peak rate, read 2026-10-21), https://docs.platform.pixverse.ai/billing-and-usage-2394984m0.md (API credits kept separate from subscriptions), API access "Starting from $100" (Enterprise card on https://app.pixverse.ai/subscribe, read 2026-10-21). Ours: the overview calculator (V6 1080p with sound 20 credits/s; Premium $60 / 15,000 credits = $0.08/s, yearly $0.064/s, Off-Peak $0.04/s). Seedance 2.0 / 2.5 1080p 5 s on Premium yearly = $1.44 / $2.72 against BytePlus $1.87 / $2.84 (docs/articles/seedance-2-api-pricing.md). Free Basic: PixVerse models up to 540p, third-party video needs Pro or higher. The useapi.net subscription is not part of the per-video math. Read again 2026-12-23 on the live page useapi.net/docs/api-pixverse-v2: V6 1080p with sound $0.08 / $0.064 yearly / $0.04 Off-Peak on Premium against $0.102 (as of December 2026); 5 s at 1080p on Ultra: Seedance 2.0 $1.79. Seedance 2.0 on ByteDance's API $1.87: useapi.net/docs/articles/seedance-2-api-pricing, updated 2026-12-23. Seedance 2.5 is dearer than ByteDance on a monthly plan, so no comparison is made for it. More than 1,300 newer effect templates: useapi.net/blog/261219. -->

### Does PixVerse have an API?

Through useapi.net, yes, and it runs on your PixVerse subscription, from video and images to music, speech, upscaling and effects, with hosted models such as Seedance 2.6 and Midjourney V8.2. PixVerse's own [developer API](https://docs.platform.pixverse.ai/billing-and-usage-2394984m0) bills its own API credits, which you buy apart from your subscription. [Setup PixVerse](https://useapi.net/docs/start-here/setup-pixverse?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) connects your account.

### How much does the PixVerse API cost?

Through useapi.net, PixVerse V6 at 1080p with sound costs $0.08 a second on Premium at $60 a month, $0.064 billed yearly and $0.04 in Off-Peak mode, against $0.102 on PixVerse's own [developer API](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0), which lists no Off-Peak price (as of December 2026). Off-Peak is free on Ultra. The [price table](https://useapi.net/docs/api-pixverse-v2?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api#pricing) shows each model on each subscription. The [price calculator](https://useapi.net/prices?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api#calculator) works out the cost of your own request.

### Do I need a PixVerse API key?

Through useapi.net, no PixVerse developer key: you use a useapi.net [API token](https://useapi.net/docs/start-here/setup-useapi?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) and connect your PixVerse account once with its email and password through [Setup PixVerse](https://useapi.net/docs/start-here/setup-pixverse?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api). Sign up for PixVerse with an email address, since Gmail, Apple and Discord sign-in accounts aren't supported. A free Basic account runs the PixVerse models up to 540p, and the third-party video models need Pro or higher.

### Can the PixVerse API run Seedance 2.0 and Veo 3.1?

Through useapi.net, yes, from the same call as PixVerse V6: [POST videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) runs third-party video models, among them Seedance 2.6, 2.6 Flash, 2.5 and 2.0, Kling 4.5 Preview, 4.0 and O3, Muse Video 2, Veo 3.1 and MiniMax H3. They need Pro or a higher PixVerse plan. On Ultra, a 5-second 1080p Seedance 2.0 video costs $1.79 with PixVerse's discount, which applies by default, against $1.87 on ByteDance's own API (as of December 2026).

### How do I turn a Kling 4.5 draft into the final video?

Through useapi.net, make a 480p draft with `kling-4.5-preview-draft`, then send its `video_id` to [POST videos/create-final](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-final?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api). The final is the same video in 1080p, for 75 PixVerse credits a second, or 60 on Ultra and Team Ultra. A draft stays valid for 14 days. The same call finishes Seedance 2.5 drafts in 1080p or 4K. Both need the Pro plan or higher.

### How many PixVerse accounts can I connect?

Through useapi.net, each $15/month subscription covers 3 PixVerse accounts, and each extra $10/month subscription adds 3 more (as of December 2026). A request without `email` goes to one of your accounts with a free slot, within the `maxJobs` limit (1 to 8) you set for each account, so a batch spreads across all of them, and you get `429` when every account is busy.

More answers: [PixVerse API questions](https://useapi.net/docs/api-pixverse-v2?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api#questions) and the [PixVerse V6 tutorial FAQ](https://useapi.net/docs/articles/pixverse-demo?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api#frequently-asked-questions).

## Tutorials and videos

- [PixVerse: Muse Image 2, 2K Pictures with Readable Text for 4 Credits](https://useapi.net/blog/261224p?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): one poster becomes a noodle cup, a tote bag, a menu board, a banner and a Spanish version, with every prompt
- [PixVerse V7 Flash and V7 Draft: Cheaper Videos, and a Draft Before the Final](https://useapi.net/blog/261224?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): six samples with their prompts, credits and times
- [PixVerse V7: One-Minute Videos with Characters, Voices and Dialogue](https://useapi.net/blog/261214?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): a one-minute spy comedy made in one request, first and last frame, and a reference video
- [8K images and new effect templates](https://useapi.net/blog/261219?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): one picture in nine hairstyles, and a fox in 8K, with the prompts
- [How to Swap a Person or Product in Your Own Video with AI](https://useapi.net/docs/articles/swap-person-or-product-in-video-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): one clip edited by four services
- [Midjourney API: How to Make Midjourney Images from Code](https://useapi.net/docs/articles/midjourney-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): Midjourney V8.2 and Niji V7 images from code, with vary and upscale, credit prices per step, and the runnable `midjourney/` script
- [PixVerse: Seedance 2.6, Kling 4.5 Preview, Muse Video 2, Midjourney V8.2, Niji V7, Krea 3, Krea 2, Music 3.0, ElevenLabs Music v2, Eleven v4, Eleven v4 Turbo and Seed Audio 1.5](https://useapi.net/blog/261218?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): the 12 models PixVerse added, with samples and their prompts
- [How to Generate Animated GIFs with the GPT Image 2.6 API](https://useapi.net/docs/articles/gpt-image-2-6-gif-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): looping GPT Image 2.6 GIFs from a prompt, transparent PNG stickers, credit prices per detail level, and the runnable `gpt-image-2-6-gif/` script. Video: [animated GIFs from one prompt](https://youtube.com/shorts/kEW-_EqlZZ8)
- [How to Make an AI Music Video from a Song with the PixVerse API](https://useapi.net/docs/articles/pixverse-music-video-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): a full song and a character photo to a 1080p lip-synced music video, with the song made on Flow Music and the dancer on Nano Banana 2.1, pricing, and the runnable `music-video/` script. Video: [the finished music video, 2½ minutes at 1080p](https://www.youtube.com/watch?v=VDKYSzk3JQI)
- [How to Generate AI Video with PixVerse V6 via the PixVerse API](https://useapi.net/docs/articles/pixverse-demo?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api): the two-call video workflow with copy-paste `curl`, the native and third-party model lineup, sound, multi-shot, effect templates, pricing, and the runnable batch script
- [Seedance 2.0 and 2.5 API Pricing: Every Route, Compared](https://useapi.net/docs/articles/seedance-2-api-pricing?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api)
- [Sora 2 API Alternatives Compared, With Code: Seedance 2.5, Omni Flash, MiniMax H3, Kling v3](https://useapi.net/docs/articles/sora-2-api-alternatives?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api)
- [AI Music APIs Compared: Mureka vs MiniMax vs ElevenLabs vs Lyria 3 Pro](https://useapi.net/docs/articles/ai-music-api-comparison?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api)

Other services on the same API token: [kling-api](https://github.com/useapi/kling-api), [dreamina-api](https://github.com/useapi/dreamina-api), [happywan-api](https://github.com/useapi/happywan-api) and [seedance-2-api](https://github.com/useapi/seedance-2-api).

## About useapi.net

[useapi.net](https://useapi.net/?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) is a third-party REST API for AI services. The PixVerse API runs on your [PixVerse subscription](https://app.pixverse.ai/subscribe), so you spend its credits at website rates instead of metered developer-API pricing. See the models and pricing on the [PixVerse API overview](https://useapi.net/docs/api-pixverse-v2?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api).

Is PixVerse working right now? See the [status page](https://useapi.net/status?api=pixverse&utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api). Yesterday's success rates and job times across all customers are in the [daily stats](https://useapi.net/docs/account-management/get-stats-daily?type=pixverse&utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api).

Visit our [Discord Server](https://discord.gg/w28uK3cnmF) or [Telegram Channel](https://t.me/use_api) for any support questions and concerns.

We regularly post guides and tutorials on the [YouTube Channel](https://www.youtube.com/@useapi-net).

## License

The example code in this repository is released under the [MIT License](./LICENSE). It covers the example scripts only, not the useapi.net service or API.
