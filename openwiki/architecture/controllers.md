---
type: Architecture Details
title: Backend Controllers
description: Detailed description of the controller layer, individual controller files, and how they handle requests.
resource: /openwiki/architecture/controllers.md
tags: [architecture, backend, controllers]
---

# Backend Controllers

Controllers serve as the primary entry point for HTTP requests. They validate input parameters, handle file uploads/downloads, orchestrate workflow tasks, and delegate business logic to backend services. 

All controllers are built using FastAPI's `APIRouter` and are located under the `/server/controllers/` directory.

## Core Responsibilities

1. **Request Deserialization & Validation**: Parse JSON payloads, form data, and query parameters using FastAPI and Pydantic schemas.
2. **Authorization & Session Routing**: Gate administrative routes and check permissions for actions on specific projects.
3. **Response Serialization**: Standardize outgoing response shapes using the `make_response` utility.
4. **Service Delegation**: Instantiate and call domain services (e.g. `LLMService`, `VideoService`, `ChapterFileService`) rather than executing business logic inline.

---

## Directory Source Map

Below is a detailed map of all controller modules in [server/controllers/](file:///home/visiontale/dev/VisionTale-fork/server/controllers):

### 1. Project Management
- **File**: [project_controller.py](file:///home/visiontale/dev/VisionTale-fork/server/controllers/project_controller.py)
- **Prefix**: `/project`
- **Purpose**: Manages the project lifecycle. Handles operations such as project creation (setting up directories and initializing default files like `kg.json` and `scenes.json`), project listing, project info retrieval, and ZIP file export/import.

### 2. Chapter Operations
- **File**: [chapter_controller.py](file:///home/visiontale/dev/VisionTale-fork/server/controllers/chapter_controller.py)
- **Prefix**: `/chapter`
- **Purpose**: Controls individual book chapters. Manages reading and updating raw text content (`content.txt`), triggering AI script-splitting/segmentation, reading/writing card metadata, and generating background prompts.

### 3. Entity & Knowledge Graph
- **File**: [entity_controller.py](file:///home/visiontale/dev/VisionTale-fork/server/controllers/entity_controller.py)
- **Prefix**: `/entity`
- **Purpose**: Manages entities (characters, items, locations) and their relationships. Updates the `kg.json` of a project, supports locking entities to prevent AI regeneration, and updates entity character descriptions.

### 4. Media & Asset Management
- **File**: [media_controller.py](file:///home/visiontale/dev/VisionTale-fork/server/controllers/media_controller.py)
- **Prefix**: `/media`
- **Purpose**: Handles uploads and retrieval of media assets. Manages character avatar images, background scene illustrations, generated speech audio files, and background music overlays.

### 5. Video Synthesis
- **File**: [video_controller.py](file:///home/visiontale/dev/VisionTale-fork/server/controllers/video_controller.py)
- **Prefix**: `/video`
- **Purpose**: Governs the composition and exporting of final videos. Handles merging of scene image cards, synthesized character voiceovers, background audio tracks, and styled subtitle tracks into a final output MP4.

### 6. Veo3 AI Video Generation
- **File**: [veo3_controller.py](file:///home/visiontale/dev/VisionTale-fork/server/controllers/veo3_controller.py)
- **Prefix**: `/veo3`
- **Purpose**: Interacts with the specialized Veo3 AI video generation services to turn prompts directly into high-fidelity AI-generated video clips.

### 7. Agent Assistant (Seradiel)
- **File**: [seradiel_controller.py](file:///home/visiontale/dev/VisionTale-fork/server/controllers/seradiel_controller.py)
- **Prefix**: `/seradiel`
- **Purpose**: Orchestrates the multi-agent chat playground. Manages starting agent sessions, polling running agent status, sending prompts to Seradiel agents, and returning LLM-generated workflow drafts.

### 8. System Administration
- **File**: [admin_controller.py](file:///home/visiontale/dev/VisionTale-fork/server/controllers/admin_controller.py)
- **Prefix**: `/admin`
- **Purpose**: Provides internal dashboard endpoints for monitoring server status, clearing queues/cache folders, viewing resource constraints, and overriding credentials.

### 9. Templates
- **File**: [template_controller.py](file:///home/visiontale/dev/VisionTale-fork/server/controllers/template_controller.py)
- **Prefix**: `/template`
- **Purpose**: Manages video templates (styles, layouts, font setups) that dictate the formatting of generated subtitle/text cards during video composition.

---

## Inter-layer Communication

Controllers communicate exclusively with:
1. **FastAPI Route Registry**: To bind routes.
2. **Services**: For applying business rules and storage/generation queries.
3. **Response Builders**: For wrapping raw exceptions into client-friendly payloads.
