/*

Script version 1.0, December 19, 2026

Script to make Midjourney images from prompts with the PixVerse API v2 by useapi.net
Uses POST /images/create (Midjourney V8.2 or Niji V7), optionally a variation of the image
(POST /images/create with vary_image_id and variation) and an upscale (POST /images/upscale
with midjourney-subtle or midjourney-creative), and polls GET /images/{image_id}.
For more details visit https://useapi.net/docs/articles/midjourney-api

Installation Instructions:
==========================

You need Node.js v21 or newer installed to run this script. Download and install Node.js from:

- Windows, macOS, Linux: https://nodejs.org/

After installation, verify by running the following command in a terminal:

   node -v

Running the Script:
===================

Usage: node midjourney.mjs <API_TOKEN> <EMAIL> [PROMPTS_FILE]

Replace API_TOKEN with your actual useapi.net API token, see https://useapi.net/docs/start-here/setup-useapi
Replace EMAIL with configured PixVerse email account, see https://useapi.net/docs/start-here/setup-pixverse
If optional PROMPTS_FILE not provided prompts.json will be used.

Example:
--------

node midjourney.mjs user:1234-abcdefhijklmnopqrstuv my@email.com

This command executes the script using API token user:1234-abcdefhijklmnopqrstuv with my@email.com PixVerse account email.

Every image, variation and upscale spends PixVerse credits. Midjourney needs a PixVerse Standard plan or higher.

Changelog:
==========

- December 19, 2026: Initial release.

*/

import fs from 'fs/promises';
import { writeFile } from 'node:fs/promises';

// Constants
const RESULTS_FILE = 'midjourney_results.txt';
const DEFAULT_PROMPTS_FILE = 'prompts.json';
const DEFAULT_MODEL = 'midjourney-v8.2';
const SLEEP_429 = 30 * 1000; // in milliseconds
const SLEEP_POLL = 10 * 1000; // in milliseconds
const MAX_WAIT = 20 * 60 * 1000; // stop waiting for one image after this long, in milliseconds
const MAX_404 = 6; // checks in a row that may answer 404 before the image counts as gone

const urlAccounts = 'https://api.useapi.net/v2/pixverse/accounts';
const urlCreate = 'https://api.useapi.net/v2/pixverse/images/create';
const urlUpscale = 'https://api.useapi.net/v2/pixverse/images/upscale';
const urlImage = 'https://api.useapi.net/v2/pixverse/images/'; // + image_id (poll)

// Parameters accepted by this script for the POST /images/create endpoint, plus the two steps it runs after the image.
// See https://useapi.net/docs/api-pixverse-v2/post-pixverse-images-create for the full parameter set.
const supportedParams = ['model', 'prompt', 'aspect_ratio', 'stylize', 'variety', 'raw', 'create_count', 'variation', 'upscale'];
const midjourneyModels = ['midjourney-v8.2', 'midjourney-niji-v7'];
const variations = ['subtle', 'strong'];
const upscales = ['midjourney-subtle', 'midjourney-creative'];

// Utility to sleep for given milliseconds
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const elapsedTimeSec = (start) => (Date.now() - start) / 1000;

// Function to fetch configured PixVerse API accounts
async function fetchAccounts(apiToken) {
    const response = await fetch(urlAccounts, {
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${apiToken}`
        }
    });

    if (!response.ok) {
        console.error(`⛔ Error fetching accounts (HTTP ${response.status}): ${response.statusText}`);
        process.exit(1);
    }

    return response.json();
}

// POST a JSON body and return the image_ids to poll, or undefined when the call failed.
// Retries on 429 (account busy). Stops the script on 412 (not enough credits, or a plan without Midjourney).
async function submit(apiToken, url, body, label) {
    while (true) {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiToken}`
            },
            body: JSON.stringify(body)
        });

        const text = await response.text();

        if (response.status == 200) {
            const json = JSON.parse(text);
            // POST /images/create lists every image of the request in success_ids, POST /images/upscale answers one image_id.
            const ids = json.success_ids?.length ? json.success_ids : (json.image_id ? [json.image_id] : []);
            if (ids.length) {
                console.log(`✅ ${label} image_id`, ids.join(', '));
                return ids;
            }
            console.log(`❓ No image_id found in HTTP 200 response`, text);
            return undefined;
        }

        switch (response.status) {
            case 429:
                console.log(`🔄️ Account busy / concurrent limit, retry in ${SLEEP_429 / 1000} sec`, text);
                await sleep(SLEEP_429);
                continue;
            case 400:
                console.log(`🛑 Rejected request (validation)`, text);
                return undefined;
            case 412:
                console.log(`🛑 Not enough credits, or the PixVerse plan does not allow this`, text);
                process.exit(1);
            case 422:
                console.log(`🛑 Moderated prompt`, text);
                return undefined;
            default:
                console.log(`❗ FAILED with HTTP ${response.status}`, text);
                return undefined;
        }
    }
}

// Poll GET /images/{image_id} until image_status_final is true. Returns the finished record, or undefined.
// The image is already paid for, so a busy answer (429), a server error (5xx) or a lost connection only means: ask again.
async function poll(apiToken, imageId) {
    const start = Date.now();
    let notFound = 0;

    while (Date.now() - start < MAX_WAIT) {
        const response = await fetch(`${urlImage}${imageId}`, {
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${apiToken}`
            }
        }).catch((error) => ({ status: 0, text: async () => error.message }));

        // 404: PixVerse does not have the image. Ask a few more times, then stop.
        notFound = response.status == 404 ? notFound + 1 : 0;
        if (response.status == 0 || response.status == 429 || response.status >= 500 || (notFound > 0 && notFound < MAX_404)) {
            console.log(`⌛ ${imageId} no answer yet (HTTP ${response.status}), asking again…`, await response.text());
            await sleep(SLEEP_POLL);
            continue;
        }

        if (!response.ok) {
            console.log(`🛑 Poll failed ${imageId} (HTTP ${response.status})`, await response.text());
            return undefined;
        }

        const job = await response.json();

        if (job.error) {
            console.error(`🛑 FAILED ${imageId} (${job.error})`);
            return undefined;
        }

        if (!job.image_status_final) {
            console.log(`⌛ ${imageId} status (${job.image_status_name}), waiting…`);
            await sleep(SLEEP_POLL);
            continue;
        }

        // The status is final: COMPLETED, or MODERATED, FAILED and so on.
        if (job.image_status_name !== 'COMPLETED' || !job.image_url) {
            console.error(`🛑 ${imageId} finished as ${job.image_status_name} with no url`);
            return undefined;
        }

        return job;
    }

    console.error(`🛑 ${imageId} is still not ready after ${MAX_WAIT / 60000} minutes. Read it later with GET ${urlImage}${imageId}`);
    return undefined;
}

// Save the finished image next to the script, for example midjourney_1_vary-strong.jpg
async function save(job, name) {
    const ext = new URL(job.image_url).pathname.split('.').pop().toLowerCase();
    const filename = `${name}.${/^[a-z0-9]{3,4}$/.test(ext) ? ext : 'jpg'}`;

    const response = await fetch(job.image_url);
    if (!response.ok) {
        console.error(`⛔ Unable to download ${job.image_id} (HTTP ${response.status})`, job.image_url);
        return;
    }
    await writeFile(filename, Buffer.from(await response.arrayBuffer()));
    console.log(`💾 ${filename} (${job.output_width} x ${job.output_height})`);
    await fs.appendFile(RESULTS_FILE, `${job.image_id},${filename}\n`);
}

// One prompt: make the image, save it, then make the optional variation and upscale of that first image.
// A variation or an upscaled image can't be varied or upscaled again, so both start from the first image.
async function run(apiToken, email, item, index) {
    const { model = DEFAULT_MODEL, prompt, aspect_ratio, stylize, variety, raw, create_count, variation, upscale } = item;

    console.log(`🚀 ${model} » Prompt #${index} • account ${email} …`);

    const ids = await submit(apiToken, urlCreate, { model, email, prompt, aspect_ratio, stylize, variety, raw, create_count }, 'Image');
    if (!ids) return;

    for (let n = 0; n < ids.length; n++) {
        const tag = ids.length > 1 ? `${index}-${n + 1}` : `${index}`;
        const start = Date.now();

        const image = await poll(apiToken, ids[n]);
        if (!image) continue;
        console.log(`🆗 image (${elapsedTimeSec(start)} sec)`);
        await save(image, `midjourney_${tag}_image`);

        if (variation) {
            // The same model and the image_id of the first image. The new image keeps its shape and settings.
            const varyIds = await submit(apiToken, urlCreate, { model, email, vary_image_id: ids[n], variation }, `Variation (${variation})`);
            for (const varyId of varyIds ?? []) {
                const varied = await poll(apiToken, varyId);
                if (varied) await save(varied, `midjourney_${tag}_vary-${variation}`);
            }
        }

        if (upscale) {
            // Midjourney's upscale doubles each side of the first image.
            const upIds = await submit(apiToken, urlUpscale, { image_id: ids[n], model: upscale }, `Upscale (${upscale})`);
            for (const upId of upIds ?? []) {
                const upscaled = await poll(apiToken, upId);
                if (upscaled) await save(upscaled, `midjourney_${tag}_${upscale}`);
            }
        }
    }
}

// Main function
async function main() {
    const apiToken = process.argv[2];
    const email = process.argv[3];
    const promptFile = process.argv[4] || DEFAULT_PROMPTS_FILE;

    if (!apiToken || !email) {
        console.error('Usage: node midjourney.mjs <API_TOKEN> <EMAIL> [PROMPTS_FILE]');
        process.exit(1);
    }

    console.info('Script v1.0');

    console.info('Node version is: ' + process.version);

    try {
        const start = new Date();
        console.info('START EXECUTION', start);
        await execute(apiToken, email, promptFile);
        console.info('TOTAL ELAPSED', diffInMinutesAndSeconds(start, new Date()));
    } catch (error) {
        console.error('⛔ Error during execution:', error.stack || error);
    }
}

async function execute(apiToken, email, promptFile) {
    const accounts = await fetchAccounts(apiToken);

    console.info(`Configured PixVerse API accounts (${Object.keys(accounts).length}):`, Object.keys(accounts).join(', '));

    if (Object.keys(accounts).length <= 0) {
        console.error(`⛔ No configured PixVerse accounts found. Please refer to https://useapi.net/docs/start-here/setup-pixverse`);
        process.exit(1);
    }

    if (!accounts[email]) {
        console.error(`⛔ Account ${email} not found. Please refer to https://useapi.net/docs/start-here/setup-pixverse`);
        process.exit(1);
    }

    const prompts = JSON.parse(await fs.readFile(promptFile, 'utf8'));
    console.log(`Total number of prompts to process`, prompts.length);

    let warnings = [];

    const invalidKeys = (prompt) => Object.keys(prompt).filter(key => !key.startsWith('__') && !supportedParams.includes(key));

    for (let i = 1; i <= prompts.length; i++) {
        const { model = DEFAULT_MODEL, prompt, variation, upscale } = prompts[i - 1];

        const notSupported = invalidKeys(prompts[i - 1]);
        if (notSupported.length)
            warnings.push(`⚠️  Following params not supported: ${notSupported.join(',')}. Prompt ${i}`);

        if (!midjourneyModels.includes(model))
            warnings.push(`⚠️  model ${model} is not a Midjourney model (${midjourneyModels.join(', ')}). Prompt ${i}`);

        if (!prompt)
            warnings.push(`⚠️  prompt is required. Prompt ${i}`);

        if (variation && !variations.includes(variation))
            warnings.push(`⚠️  variation ${variation} must be one of ${variations.join(', ')}. Prompt ${i}`);

        if (upscale && !upscales.includes(upscale))
            warnings.push(`⚠️  upscale ${upscale} must be one of ${upscales.join(', ')}. Prompt ${i}`);
    }

    if (warnings.length > 0) {
        warnings.forEach(warning => console.warn(warning));
        console.error(`⛔ Execution stopped due to warnings.`);
        process.exit(1);
    }

    // A prompt that breaks, for example on a lost connection, does not stop the ones after it.
    for (let i = 0; i < prompts.length; i++) {
        try {
            await run(apiToken, email, prompts[i], i + 1);
        } catch (error) {
            console.error(`⛔ Prompt #${i + 1} stopped:`, error.message);
        }
    }
}

function diffInMinutesAndSeconds(date1, date2) {
    const diffInSeconds = Math.floor((date2 - date1) / 1000);
    return `${Math.floor(diffInSeconds / 60)} minutes ${diffInSeconds % 60} seconds`;
};

main();
