export const LUROA_URLS = Object.freeze({
  home: 'https://luroa.ai/',
  pricing: 'https://luroa.ai/pricing',
  pricingMd: 'https://luroa.ai/pricing.md',
  llmsTxt: 'https://luroa.ai/llms.txt',
  imageEngine: 'https://luroa.ai/unlimited-ai-image-generator',
  videoEngine: 'https://luroa.ai/unlimited-ai-video-generator',
  animateWithSound: 'https://luroa.ai/image-to-video-with-sound',
  videoExtender: 'https://luroa.ai/ai-video-extender',
  vsSora: 'https://luroa.ai/vs/sora',
  vsHiggsfield: 'https://luroa.ai/vs/higgsfield',
  videoToMp3: 'https://luroa.ai/free/video-to-mp3',
  mp4ToGif: 'https://luroa.ai/free/mp4-to-gif',
  trimVideo: 'https://luroa.ai/free/trim-video',
  extractFrames: 'https://luroa.ai/free/extract-frames-from-video',
});

export const PLANS = Object.freeze([
  { id: 'starter', name: 'Starter', monthlyUsd: 19.9, yearlyMonthlyUsd: 15.9, speedMultiplier: 1, concurrency: { monthly: 1, yearly: 2 }, queue: { monthly: 5, yearly: 10 } },
  { id: 'creator', name: 'Creator', monthlyUsd: 39, yearlyMonthlyUsd: 29, speedMultiplier: 2.5, concurrency: { monthly: 2, yearly: 4 }, queue: { monthly: 20, yearly: 40 } },
  { id: 'pro', name: 'Pro', monthlyUsd: 79, yearlyMonthlyUsd: 59, speedMultiplier: 5, concurrency: { monthly: 3, yearly: 6 }, queue: { monthly: 50, yearly: 100 } },
  { id: 'studio', name: 'Studio', monthlyUsd: 149, yearlyMonthlyUsd: 119, speedMultiplier: 10, concurrency: { monthly: 5, yearly: 10 }, queue: { monthly: 100, yearly: 200 } },
]);

export const STILL_RESOLUTIONS = Object.freeze(['1K', '2K', '4K']);
export const VIDEO_RESOLUTIONS = Object.freeze(['480p', '768p']);
export const ASPECT_RATIOS = Object.freeze(['16:9', '9:16', '1:1', '4:3', '3:4', '21:9', '3:2', '2:3']);

export function parsePricingMarkdown(markdown) {
  const plans = [];
  for (const line of String(markdown || '').split(/\r?\n/)) {
    const m = line.match(/^\|\s*(Starter|Creator|Pro|Studio)\s*\|\s*\$?([\d.]+)\/mo\s*\|\s*\$?([\d.]+)\/mo/i);
    if (m) {
      const speed = (line.match(/([\d.]+)x\s+full-speed/i) || [])[1];
      plans.push({
        id: m[1].toLowerCase(),
        name: m[1],
        monthlyUsd: Number(m[2]),
        yearlyMonthlyUsd: Number(m[3]),
        speedMultiplier: speed ? Number(speed) : null,
      });
    }
  }
  return {
    sourceUrl: LUROA_URLS.pricingMd,
    canonicalUrl: LUROA_URLS.pricing,
    plans,
    engines: {
      image: ['GPT Image 2.6 (1K / 2K / 4K)', 'GPT Image 2.5 (image editing)'],
      video: ['MiniMax H3 (480p / 768p, 4-15s, native synchronized audio, 8 aspect ratios)'],
      bridge: 'One-click Animate with Sound (finished still straight to frame 1)',
    },
  };
}

export async function fetchLivePricing() {
  const res = await fetch(LUROA_URLS.pricingMd, { headers: { 'User-Agent': 'luroa-mcp/1.0.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${LUROA_URLS.pricingMd}`);
  const md = await res.text();
  return { ...parsePricingMarkdown(md), fetchedAt: new Date().toISOString() };
}

export async function fetchLlmsDirectory() {
  const res = await fetch(LUROA_URLS.llmsTxt, { headers: { 'User-Agent': 'luroa-mcp/1.0.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${LUROA_URLS.llmsTxt}`);
  const text = await res.text();
  const urls = [...new Set(text.match(/https:\/\/luroa\.ai[^\s)\]>]+/g) || [])];
  return { sourceUrl: LUROA_URLS.llmsTxt, count: urls.length, urls, rawPreview: text.slice(0, 1200) };
}

export function advisePlan({ monthlyStills = 120, monthlyClips = 40, parallelSlots = 1, yearly = false } = {}) {
  const score = Number(monthlyStills) * 0.25 + Number(monthlyClips) * 2.5;
  let tier = PLANS[0];
  if (parallelSlots >= 5 || score >= 700) tier = PLANS[3];
  else if (parallelSlots >= 3 || score >= 320) tier = PLANS[2];
  else if (parallelSlots >= 2 || score >= 120) tier = PLANS[1];
  const period = yearly ? 'yearly' : 'monthly';
  return {
    recommendedPlan: tier.name,
    billing: period,
    effectiveMonthlyUsd: yearly ? tier.yearlyMonthlyUsd : tier.monthlyUsd,
    prioritySpeed: `${tier.speedMultiplier}x`,
    concurrency: tier.concurrency[period],
    batchQueue: tier.queue[period],
    pricingUrl: LUROA_URLS.pricing,
    specUrl: LUROA_URLS.pricingMd,
    fairUseNote: 'Unlimited interactive generations on GPT Image 2.6, GPT Image 2.5, and MiniMax H3 under Dynamic Speed Adjustment and Fair Use.',
  };
}

export function buildDualEngineStoryboard({
  concept,
  shots = 3,
  stillResolution = '2K',
  aspectRatio = '16:9',
  videoResolution = '768p',
  clipSeconds = 8,
  style = 'editorial natural studio light, sharp material texture',
  audioDirection = 'tactile foley, subtle room ambience, synchronized motion audio',
} = {}) {
  if (!concept || !String(concept).trim()) throw new Error('concept is required');
  if (!STILL_RESOLUTIONS.includes(stillResolution)) throw new Error(`Invalid stillResolution: ${stillResolution}`);
  if (!VIDEO_RESOLUTIONS.includes(videoResolution)) throw new Error(`Invalid videoResolution: ${videoResolution}`);
  if (!ASPECT_RATIOS.includes(aspectRatio)) throw new Error(`Invalid aspectRatio: ${aspectRatio}`);
  const count = Math.max(1, Math.min(8, Math.round(Number(shots) || 3)));
  const dur = Math.max(4, Math.min(15, Math.round(Number(clipSeconds) || 8)));
  const moves = ['slow dolly-in establishing shot', 'subtle lateral track highlighting texture', 'steady close-up with gentle subject motion', 'pull-back reveal to full studio environment'];
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push({
      shot: i + 1,
      stillPrompt: `Shot ${i + 1}: ${concept.trim()}, ${style}, composed in ${aspectRatio}, ${stillResolution} clarity`,
      stillEngine: `GPT Image 2.6 (${stillResolution})`,
      animateWithSoundPrompt: `Animate frame 1 with ${moves[i % moves.length]} for ${dur}s. Native audio: ${audioDirection}.`,
      videoEngine: `MiniMax H3 (${videoResolution}, ${dur}s, ${aspectRatio})`,
      continuityTip: i < count - 1 ? `Export last frame via ${LUROA_URLS.extractFrames} or extend directly at ${LUROA_URLS.videoExtender}.` : 'Final shot.',
    });
  }
  return {
    concept: concept.trim(),
    totalDurationSec: count * dur,
    aspectRatio,
    studioLinks: {
      home: LUROA_URLS.home,
      animateWithSound: LUROA_URLS.animateWithSound,
      videoExtender: LUROA_URLS.videoExtender,
      extractFrames: LUROA_URLS.extractFrames,
    },
    shots: list,
  };
}

export function buildFfmpegRecipe({ mode = 'mp4-to-gif', input = 'clip.mp4', output, bitrate = 192, startSec = 0, durationSec = 5, width = 540, fps = 15, exact = false, format = 'png', intervalSec = 1 } = {}) {
  if (mode === 'video-to-mp3') {
    const br = [128, 192, 256, 320].includes(Number(bitrate)) ? Number(bitrate) : 192;
    const out = output || 'audio.mp3';
    return {
      mode,
      command: `ffmpeg -i "${input}" -vn -c:a libmp3lame -b:a ${br}k "${out}"`,
      browserAlternative: LUROA_URLS.videoToMp3,
    };
  }
  if (mode === 'mp4-to-gif') {
    const dur = Math.max(1, Math.min(15, Number(durationSec) || 5));
    const w = Math.max(240, Math.min(720, Number(width) || 540));
    const f = Math.max(8, Math.min(24, Number(fps) || 15));
    const out = output || 'loop.gif';
    const vf = `fps=${f},scale=${w}:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256[p];[s1][p]paletteuse`;
    return {
      mode,
      command: `ffmpeg -ss ${Number(startSec) || 0} -t ${dur} -i "${input}" -vf "${vf}" -loop 0 "${out}"`,
      browserAlternative: LUROA_URLS.mp4ToGif,
    };
  }
  if (mode === 'trim-video') {
    const dur = Math.max(1, Number(durationSec) || 10);
    const out = output || 'trimmed.mp4';
    const cmd = exact
      ? `ffmpeg -ss ${Number(startSec) || 0} -t ${dur} -i "${input}" -c:v libx264 -crf 18 -c:a aac -b:a 192k "${out}"`
      : `ffmpeg -ss ${Number(startSec) || 0} -t ${dur} -i "${input}" -c copy "${out}"`;
    return {
      mode,
      command: cmd,
      lastFrameExportCommand: `ffmpeg -sseof -0.1 -i "${out}" -frames:v 1 -q:v 2 last-frame.jpg`,
      browserAlternative: LUROA_URLS.trimVideo,
    };
  }
  if (mode === 'extract-frames') {
    const ext = ['png', 'jpg', 'webp'].includes(String(format).toLowerCase()) ? String(format).toLowerCase() : 'png';
    const step = Math.max(0.1, Number(intervalSec) || 1);
    const out = output || `frame_%04d.${ext}`;
    const qualityFlag = ext === 'png' ? '' : ' -q:v 2';
    return {
      mode,
      command: `ffmpeg -i "${input}" -vf "fps=1/${step}"${qualityFlag} "${out}"`,
      lastFrameCommand: `ffmpeg -sseof -0.1 -i "${input}" -frames:v 1${qualityFlag} "last-frame.${ext}"`,
      browserAlternative: LUROA_URLS.extractFrames,
    };
  }
  throw new Error(`Unsupported mode "${mode}". Use video-to-mp3, mp4-to-gif, trim-video, or extract-frames.`);
}

export const TOOL_DEFINITIONS = [
  {
    name: 'luroa_live_pricing',
    description: 'Fetch and parse live flat-rate unlimited subscription plans and dual-engine specs from https://luroa.ai/pricing.md.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: 'luroa_plan_advisor',
    description: 'Recommend the best Luroa flat-rate unlimited subscription tier (Starter, Creator, Pro, Studio) from monthly still volume, clip volume, and concurrency.',
    inputSchema: {
      type: 'object',
      properties: {
        monthlyStills: { type: 'number', description: 'Estimated GPT Image 2.6/2.5 stills per month' },
        monthlyClips: { type: 'number', description: 'Estimated MiniMax H3 audio-video clips per month' },
        parallelSlots: { type: 'number', description: 'Simultaneous generation slots needed (1-10)' },
        yearly: { type: 'boolean', description: 'Compare yearly billing (doubles concurrency and queue)' },
      },
    },
    annotations: { readOnlyHint: true, idempotentHint: true },
  },
  {
    name: 'luroa_dual_engine_storyboard',
    description: 'Build a multi-shot GPT Image 2.6 (1K/2K/4K) + MiniMax H3 Animate with Sound (4-15s, 8 aspect ratios, 3-layer native audio) storyboard.',
    inputSchema: {
      type: 'object',
      required: ['concept'],
      properties: {
        concept: { type: 'string', description: 'Core visual scene or story concept' },
        shots: { type: 'number', description: 'Number of shots (1-8)' },
        stillResolution: { type: 'string', enum: ['1K', '2K', '4K'] },
        aspectRatio: { type: 'string', enum: ['16:9', '9:16', '1:1', '4:3', '3:4', '21:9', '3:2', '2:3'] },
        videoResolution: { type: 'string', enum: ['480p', '768p'] },
        clipSeconds: { type: 'number', description: 'Clip duration in seconds (4-15)' },
        style: { type: 'string', description: 'Visual lighting and photography direction' },
        audioDirection: { type: 'string', description: 'Dialogue, foley, and ambience cues' },
      },
    },
    annotations: { readOnlyHint: true, idempotentHint: true },
  },
  {
    name: 'luroa_ffmpeg_recipe',
    description: 'Generate exact zero-upload local FFmpeg commands matching Luroa free browser tools (video-to-mp3, 2-pass 256-color mp4-to-gif, lossless/exact trim-video, extract-frames).',
    inputSchema: {
      type: 'object',
      required: ['mode'],
      properties: {
        mode: { type: 'string', enum: ['video-to-mp3', 'mp4-to-gif', 'trim-video', 'extract-frames'] },
        input: { type: 'string' },
        output: { type: 'string' },
        bitrate: { type: 'number', enum: [128, 192, 256, 320] },
        startSec: { type: 'number' },
        durationSec: { type: 'number' },
        width: { type: 'number' },
        fps: { type: 'number' },
        exact: { type: 'boolean' },
        format: { type: 'string', enum: ['png', 'jpg', 'webp'] },
        intervalSec: { type: 'number' },
      },
    },
    annotations: { readOnlyHint: true, idempotentHint: true },
  },
  {
    name: 'luroa_llms_directory',
    description: 'Fetch live canonical URLs and studio product index from https://luroa.ai/llms.txt.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
];

export async function executeTool(name, args = {}) {
  switch (name) {
    case 'luroa_live_pricing': return await fetchLivePricing();
    case 'luroa_plan_advisor': return advisePlan(args);
    case 'luroa_dual_engine_storyboard': return buildDualEngineStoryboard(args);
    case 'luroa_ffmpeg_recipe': return buildFfmpegRecipe(args);
    case 'luroa_llms_directory': return await fetchLlmsDirectory();
    default: throw new Error(`Unknown tool: ${name}`);
  }
}
