---
type: Architecture Details
title: Backend Services
description: Detailed description of the service layer, business logic execution, singleton pattern, and key service components.
resource: /openwiki/architecture/services.md
tags: [architecture, backend, services]
---

# Backend Services

The service layer contains the core business logic, integrations with AI endpoints (LLMs, TTS, Image/Video generators), and file orchestration. Controllers delegate requests to these services, which maintain a decoupled and highly reusable code design.

---

## The Singleton Service Pattern

To prevent duplicate API connections, repeated configuration loads, and high memory footprints, most services inherit from the `SingletonService` class defined in [base_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/base_service.py).

### How it Works
- Ensures only **one** instance of a service class exists.
- Automatically handles reading global system configurations via `load_config()`.
- Runs initialization logic (e.g. model loading, network connection pools) exactly once through the custom `_initialize(*args, **kwargs)` hook.

---

## Data Schemas and Validation

Pydantic models are defined in [schemas.py](file:///home/visiontale/dev/VisionTale-fork/server/services/schemas.py). These models validate payloads going into and out of services, including:
- **`TextSpan`**: Defines a segmented block of raw text, its mapped background scene, and visual descriptions.
- **`PromptKontextItem`**: Input schemas for FLUX.1 Kontext edit commands.
- **`SceneExtractionResult`**: Maps scenic labels in Vietnamese to detailed English prompts.

---

## Detailed Service Catalog

Services in [server/services/](file:///home/visiontale/dev/VisionTale-fork/server/services) are categorized into several core domain groups:

### 1. File and Workspace Management
- **[chapter_file_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/chapter_file_service.py)**: Directly reads and writes directory structures for projects and chapters. Handles updates to raw chapter texts (`content.txt`), scene listings (`scenes.json`), and exports zip packages of projects.

### 2. AI Content & Knowledge Generation
- **[llm_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/llm_service.py)**: Manages integrations with large language models (such as GPT-4, Claude, or Gemini) to expand draft text, split outlines, and extract structures.
- **[kg_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/kg_service.py)**: Builds, cleanses, and merges entities and relationships in the project's Knowledge Graph (`kg.json`).
- **[scene_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/scene_service.py)**: Breaks down expanded script content into sequential visual scenes.
- **[sticker_prompt_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/sticker_prompt_service.py)**: Tailors English prompts specifically styled to generate high-quality sticker illustrations.

### 3. Media, Audio & Speech
- **[image_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/image_service.py)**: Interfaces with DALL-E, Midjourney, or local diffusion services to generate images, handles background removals, and resizes/crops canvas assets.
- **[speech_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/speech_service.py)**: Executes Text-to-Speech (TTS) pipelines to synthesize audio voiceovers for chapters.
- **[audio_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/audio_service.py)**: Handles mixing of audio streams, volume balance, and background music overlays.
- **[vad_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/vad_service.py)**: Implements Voice Activity Detection (VAD) to trim silence and split speech segments.

### 4. Video Composition & Render
- **[video_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/video_service.py)** & **[video_generate_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/video_generate_service.py)**: Standardizes video rendering logic, stitching images, rendering subtitle text tracks, syncing TTS voiceovers, and encoding output files with FFmpeg.
- **[veo3_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/veo3_service.py)**: Special video generation module for high-fidelity AI-generated movie sequences.

### 5. Multi-Agent & Orchestration
- **[workflow_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/workflow_service.py)**: Implements procedural workflow steps to guide a raw chapter text through script generation, scene breakdown, image generation, speech generation, and final video compilation.
- **[seradiel_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/seradiel_service.py)**: Controls the context memory, prompts, and tool access for the "Seradiel" AI co-writer agent.
- **[credit_service.py](file:///home/visiontale/dev/VisionTale-fork/server/services/credit_service.py)**: Monitors user balance, estimates transaction fees for model invocations, and updates remaining credits in the database.
