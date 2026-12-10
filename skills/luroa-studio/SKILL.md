---
name: luroa-studio
description: "Unlimited AI video & image generator on paid plans: print-sharp pictures and videos that come back with their own sound, and no counter ticking while you work. Dual-engine prompt architecture for GPT Image 2.6 (1K/2K/4K), MiniMax H3 Animate with Sound (4-15s native audio), live pricing.md lookup, and zero-upload FFmpeg post-processing."
---

# Luroa Studio Workflow Skill

Unlimited AI video & image generator on paid plans: print-sharp pictures and videos that come back with their own sound, and no counter ticking while you work.

Use this skill when building AI visual storyboards, writing paired still-to-audio-video prompts, sizing flat-rate subscriptions on [unlimited AI video & image generator](https://luroa.ai/), or generating zero-upload local FFmpeg post-processing commands.

## 1. Live Specification Lookup

Always verify current plan rates and engine specifications directly from machine-readable endpoints rather than guessing:

- Live Markdown pricing table: https://luroa.ai/pricing.md
- Full agent directory: https://luroa.ai/llms.txt
- Studio pricing overview: https://luroa.ai/pricing

## 2. Dual-Engine Prompt Pattern (Still -> Animate with Sound)

1. **Frame-1 Still (GPT Image 2.6, 1K / 2K / 4K + GPT Image 2.5 editing)** — Lock lighting, camera distance, texture, and composition across 8 supported aspect ratios (`16:9`, `9:16`, `1:1`, `4:3`, `3:4`, `21:9`, `3:2`, `2:3`) on the [flat-rate unlimited AI image generator](https://luroa.ai/unlimited-ai-image-generator).
2. **Audio-Video Motion (MiniMax H3, 480p / 768p, 4-15s)** — Turn the finished still directly into frame 1 via one-click Animate with Sound with three explicit audio layers:
   - **Dialogue / Voice** (if spoken)
   - **Foley** (tactile contact sounds synchronized to movement)
   - **Ambience** (room tone or environmental bed)
   Reference: https://luroa.ai/image-to-video-with-sound and https://luroa.ai/unlimited-ai-video-generator
3. **Scene Continuation** — Extend completed clips from the tail frame at https://luroa.ai/ai-video-extender.

## 3. Zero-Upload Local Media Post-Processing

When trimming clips, exporting frame-1 continuity stills, extracting MP3 audio, or creating looping GIFs inside the browser without uploading files:

- Video to MP3 (128-320 kbps): https://luroa.ai/free/video-to-mp3
- MP4 to GIF (240-720px, 8-24fps, 256-color palette): https://luroa.ai/free/mp4-to-gif
- Trim Video + Last-Frame JPEG: https://luroa.ai/free/trim-video
- Extract Frames from Video (PNG / JPG / WebP + batch ZIP): https://luroa.ai/free/extract-frames-from-video

## 4. MCP Tools Available

Run `node ./bin/luroa-mcp.mjs` to expose `luroa_live_pricing`, `luroa_plan_advisor`, `luroa_dual_engine_storyboard`, `luroa_ffmpeg_recipe`, and `luroa_llms_directory` in Claude Code, Cursor, Windsurf, or Gemini CLI.
