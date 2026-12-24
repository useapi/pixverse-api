# Midjourney API: Midjourney V8.2 and Niji V7 images (Node.js)

Make [Midjourney](https://www.midjourney.com) V8.2 and Niji V7 images from code, with variations and upscales, on your [PixVerse subscription](https://app.pixverse.ai/subscribe) through the [PixVerse API](https://useapi.net/docs/api-pixverse-v2?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) by [useapi.net](https://useapi.net/?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api). You don't need a Midjourney subscription or Discord. Midjourney needs the PixVerse Standard plan or higher.

Full walkthrough: [Midjourney API: How to Make Midjourney Images from Code](https://useapi.net/docs/articles/midjourney-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api)

![Portrait of an elderly fisherman by a window, made with Midjourney V8.2](https://media.useapi.net/pixverse/2026-12-18-midjourney-api-article/midjourney-v8.2-fisherman-portrait.jpg)

`midjourney.mjs` reads prompts from `prompts.json`, submits each one to [`POST /images/create`](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api), polls [`GET /images/{image_id}`](https://useapi.net/docs/api-pixverse-v2/get-pixverse-images-image_id?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) until the image is final and saves it. A prompt can also ask for a variation of its image (`vary_image_id` and `variation`) and for an upscale through [`POST /images/upscale`](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-upscale?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api). All requests are served under the `/v2/pixverse/...` base path (for example `https://api.useapi.net/v2/pixverse/images/create`).

## Prerequisites

- [Node.js](https://nodejs.org) v21 or newer (no dependencies to install, it uses the built-in `fetch`)
- A useapi.net [API token](https://useapi.net/docs/start-here/setup-useapi?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api)
- A connected [PixVerse account](https://useapi.net/docs/start-here/setup-pixverse?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api) email on the Standard plan or higher

## Usage

```bash
node ./midjourney.mjs <API_TOKEN> <EMAIL> [PROMPTS_FILE]
```

`PROMPTS_FILE` defaults to `prompts.json`. The script looks the account up by email before submitting, then runs the prompts one after another. It asks about every 10 seconds how far an image is, and saves each finished picture next to the script, for example `midjourney_1_image.jpg`, `midjourney_1_vary-strong.jpg` and `midjourney_1_midjourney-subtle.jpg`. The image ids are added to `midjourney_results.txt`. Every image, variation and upscale spends credits of your PixVerse plan, so start with a short list.

## Prompts

`prompts.json` is an array of prompt objects. The two in this folder are the prompts of the article.

| Field | What it does |
|---|---|
| `prompt` | Required. Up to 1,024 characters |
| `model` | `midjourney-v8.2` (default) or `midjourney-niji-v7`, for anime and illustration |
| `aspect_ratio` | For example `4:5` or `16:9`. Left out, `1:1` |
| `stylize`, `variety`, `raw` | Work like Midjourney's own settings of the same names. `stylize` is 0 to 1000, `variety` is 0 to 100 |
| `create_count` | 1 to 4 separate images from one prompt. You pay for each |
| `variation` | `subtle` or `strong`: also make a variation of the image |
| `upscale` | `midjourney-subtle` or `midjourney-creative`: also upscale the image. It doubles each side |

Every field is documented on [POST /images/create](https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-create?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api). A variation and an upscale both start from the first image, because an upscaled picture can't be varied or upscaled again with Midjourney. Vary and upscale need an image you made with a Midjourney model on your own PixVerse account.

![Floating monastery above the clouds, made with Midjourney V8.2](https://media.useapi.net/pixverse/2026-12-18-midjourney-api-article/midjourney-v8.2-floating-monastery.jpg)

## Credits

One image costs 30 PixVerse credits, a variation 44, a subtle upscale 44 and a creative upscale 59. [Prices](https://useapi.net/prices?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api#services=pixverse&tab=image) shows every plan, and the [article](https://useapi.net/docs/articles/midjourney-api?utm_source=github.com&utm_medium=referral&utm_campaign=pixverse-api#what-it-costs) turns the credits into dollars.

The old Midjourney API of useapi.net, which worked through your own Discord account, ended on June 24, 2026. This one replaces it. useapi.net is a third-party API, not affiliated with Midjourney or PixVerse.

---

Support: [Discord](https://discord.gg/w28uK3cnmF) · [Telegram](https://t.me/use_api) · [YouTube](https://www.youtube.com/@useapi-net)
