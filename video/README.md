# PixVerse V6 video — PixVerse API batch generation (Node.js)

Batch-generate [PixVerse](https://pixverse.ai) V6 video (and `v7`, `v7-flash`, `pixverse-c1`, plus the third-party models PixVerse hosts, such as Seedance 2.6, 2.5 and 2.0, Kling 4.5 Preview, 4.0, O3 and 3.0, Muse Video 2, Veo 3.1, MiniMax H3, Grok Imagine 1.5, HappyWan and HappyHorse 1.0) on your [PixVerse subscription](https://app.pixverse.ai/subscribe) through the [PixVerse API](https://useapi.net/docs/api-pixverse-v2?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) by [useapi.net](https://useapi.net/?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api).

Full walkthrough: [How to Generate AI Video with PixVerse V6 via the PixVerse API](https://useapi.net/docs/articles/pixverse-demo?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api)

`pixverse.mjs` reads prompts from `prompts.json`, uploads any input frame image via [`POST /files`](https://useapi.net/docs/api-pixverse-v2/post-pixverse-files?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), submits each job to [`POST /videos/create`](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) (default model `v6`), polls [`GET /videos/{video_id}`](https://useapi.net/docs/api-pixverse-v2/get-pixverse-videos-video_id?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) until each task is final, and downloads every finished MP4. All requests are served under the `/v2/pixverse/...` base path (for example `https://api.useapi.net/v2/pixverse/videos/create`).

## Prerequisites

- [Node.js](https://nodejs.org) v21 or newer (no dependencies to install — uses built-in `fetch`)
- A useapi.net [API token](https://useapi.net/docs/start-here/setup-useapi?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api)
- A connected [PixVerse account](https://useapi.net/docs/start-here/setup-pixverse?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) email. A free Basic account runs the PixVerse models up to 540p, and the third-party models need Pro or higher

## Usage

```bash
node ./pixverse.mjs <API_TOKEN> <EMAIL> [PROMPTS_FILE]
```

`PROMPTS_FILE` defaults to `prompts.json`. The script looks the account up by email before submitting. While a video is still processing the poll endpoint returns `404`; the script keeps waiting until the task is final, then downloads the MP4.

## Prompts

`prompts.json` is an array of prompt objects. `prompt` is required (unless a `template_id` supplies the generation); for text-to-video `aspect_ratio` is optional (the server defaults to `16:9` when omitted). The default model is `v6` — pick another with the `model` field (`v6`, `v7`, `v7-flash`, `v7-draft`, `pixverse-c1`, or a third-party id such as `seedance-2.6` / `seedance-2.6-flash`, `seedance-2.5` / `seedance-2.5-flash` / `seedance-2.5-draft`, `seedance-2.0` / `seedance-2.0-fast`, `kling-4.5-preview` / `kling-4.5-preview-draft` / `kling-4.0` / `kling-o3` / `kling-v3`, `muse-video-2`, `veo-3.1-lite` / `veo-3.1-standard` / `veo-3.1-fast`, `minimax-h3`, `grok-imagine` / `grok-imagine-1.5`, `happywan`, `wan-3.0`, `happyhorse-1.0`). PixVerse retired V5, V5 Fast, V5.5 and V5.6, and a request that still names one runs on `v6`. `seedance-2.5-draft` makes a 480p preview, kept 14 days, that [POST /videos/create-final](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-final?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) renders at 1080p or 2160p. `kling-4.5-preview-draft` works the same way, and its final is 1080p. So does `v7-draft`, and its final is 720p, or 1080p on the Pro plan and higher. Models with sound generate it by default; set `audio: false` for a silent clip. On `v6`, `multi_shot: true` adds multi-shot storytelling. Native models also accept `off_peak_mode`, `preview_mode`, and `seed`; third-party models reject those flags. Every supported parameter is documented on [POST /videos/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-videos-create-v4?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api).

## Image-to-video

To animate a still, set `first_frame_path` to a local image path (`.png`, `.jpeg`, `.jpg`, `.gif`, `.webp`) — the script uploads it via [POST /files](https://useapi.net/docs/api-pixverse-v2/post-pixverse-files?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) and passes the returned path. For image-to-video the `aspect_ratio` is derived from the image and must not be set. Local image paths in `prompts.json` are inputs you supply — they are not included in this repo.

---

Support: [Discord](https://discord.gg/w28uK3cnmF) · [Telegram](https://t.me/use_api) · [YouTube](https://www.youtube.com/@useapi-net)
