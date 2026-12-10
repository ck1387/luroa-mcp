# Luroa MCP Server & Agent Skill

Unlimited AI video & image generator on paid plans: print-sharp pictures and videos that come back with their own sound, and no counter ticking while you work.

**luroa-mcp** is a zero-dependency Node.js Model Context Protocol (MCP) server, Agent Skill, Gemini CLI extension, and Claude Code plugin built for [Luroa](https://luroa.ai/) dual-engine workflows. It gives coding assistants and creative agents structured access to live `pricing.md` plans, paired **GPT Image 2.6** + **MiniMax H3 Animate with Sound** storyboards, and local zero-upload FFmpeg post-processing recipes.

## Why Pair GPT Image 2.6 With MiniMax H3?

Instead of switching across separate credit-metered tools, [Luroa](https://luroa.ai/) combines a [flat-rate unlimited AI image generator](https://luroa.ai/unlimited-ai-image-generator) (GPT Image 2.6 at 1K, 2K, and 4K plus GPT Image 2.5 editing) with an unlimited MiniMax H3 audio-video engine (480p and 768p, 4-15 seconds, native synchronized sound, 8 aspect ratios). One click on **Animate with Sound** sends any finished still directly into frame 1 of a video generation.

## MCP Tools Included

| Tool | Purpose |
| --- | --- |
| `luroa_live_pricing` | Fetches and parses live flat-rate subscription plans from https://luroa.ai/pricing.md |
| `luroa_plan_advisor` | Recommends Starter, Creator, Pro, or Studio based on monthly still/clip volume and parallel slots |
| `luroa_dual_engine_storyboard` | Builds paired GPT Image 2.6 still prompts + MiniMax H3 3-layer audio motion prompts |
| `luroa_ffmpeg_recipe` | Generates local FFmpeg commands mirroring Luroa zero-upload browser tools (MP3, GIF, trim, frame extraction) |
| `luroa_llms_directory` | Reads live studio page index from https://luroa.ai/llms.txt |

## Quick Start

```bash
git clone https://github.com/ck1387/luroa-mcp.git
cd luroa-mcp
npm test
node ./bin/luroa-mcp.mjs
```

### Claude Code / Cursor / Windsurf Configuration

```json
{
  "mcpServers": {
    "luroa": {
      "command": "node",
      "args": ["/path/to/luroa-mcp/bin/luroa-mcp.mjs"]
    }
  }
}
```

### Gemini CLI Extension

This repository includes `gemini-extension.json` at the root for Gemini CLI discovery and installation.

## Machine-Readable Studio References

- Studio overview: https://luroa.ai/
- Unlimited video engine: https://luroa.ai/unlimited-ai-video-generator
- One-click Animate with Sound: https://luroa.ai/image-to-video-with-sound
- AI video extender: https://luroa.ai/ai-video-extender
- Flat-rate plans (HTML): https://luroa.ai/pricing
- Flat-rate plans (Markdown): https://luroa.ai/pricing.md
- Agent index: https://luroa.ai/llms.txt
- Free zero-upload browser tools:
  - https://luroa.ai/free/video-to-mp3
  - https://luroa.ai/free/mp4-to-gif
  - https://luroa.ai/free/trim-video
  - https://luroa.ai/free/extract-frames-from-video

## License

MIT — maintained by [Luroa](https://luroa.ai/) (`support@luroa.ai`).
