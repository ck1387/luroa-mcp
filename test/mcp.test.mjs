import test from 'node:test';
import assert from 'node:assert/strict';
import { advisePlan, buildDualEngineStoryboard, buildFfmpegRecipe, parsePricingMarkdown, TOOL_DEFINITIONS } from '../src/tools.mjs';

test('advisePlan selects expected flat-rate tier', () => {
  const r = advisePlan({ monthlyStills: 300, monthlyClips: 80, parallelSlots: 2, yearly: true });
  assert.equal(r.recommendedPlan, 'Creator');
  assert.equal(r.effectiveMonthlyUsd, 29);
  assert.equal(r.concurrency, 4);
});

test('buildDualEngineStoryboard returns paired still and audio-video shots', () => {
  const sb = buildDualEngineStoryboard({ concept: 'ceramic espresso pour on travertine counter', shots: 3, stillResolution: '4K', clipSeconds: 10 });
  assert.equal(sb.shots.length, 3);
  assert.equal(sb.totalDurationSec, 30);
  assert.match(sb.shots[0].stillEngine, /GPT Image 2\.6 \(4K\)/);
  assert.match(sb.shots[0].videoEngine, /MiniMax H3 \(768p, 10s/);
});

test('buildFfmpegRecipe supports all 4 local browser tool modes', () => {
  assert.match(buildFfmpegRecipe({ mode: 'video-to-mp3', bitrate: 320 }).command, /320k/);
  assert.match(buildFfmpegRecipe({ mode: 'mp4-to-gif', fps: 12, width: 480 }).command, /palettegen/);
  assert.match(buildFfmpegRecipe({ mode: 'trim-video', exact: false }).command, /-c copy/);
  assert.match(buildFfmpegRecipe({ mode: 'extract-frames', format: 'webp', intervalSec: 2 }).command, /fps=1\/2/);
});

test('parsePricingMarkdown extracts 4 subscription plans', () => {
  const sample = [
    '| Starter | $19.90/mo | $15.90/mo | 1x full-speed |',
    '| Creator | $39/mo | $29/mo | 2.5x full-speed |',
    '| Pro | $79/mo | $59/mo | 5x full-speed |',
    '| Studio | $149/mo | $119/mo | 10x full-speed |',
  ].join('\n');
  const parsed = parsePricingMarkdown(sample);
  assert.equal(parsed.plans.length, 4);
  assert.equal(parsed.plans[1].yearlyMonthlyUsd, 29);
});

test('TOOL_DEFINITIONS exposes 5 read-only tools', () => {
  assert.equal(TOOL_DEFINITIONS.length, 5);
  assert.ok(TOOL_DEFINITIONS.every((t) => t.annotations?.readOnlyHint === true));
});
