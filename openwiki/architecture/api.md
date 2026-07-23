---
type: Architecture Details
title: Backend API Layer
description: Overview of the API routing (RESTful API v1 and Legacy API) and request/response structure.
resource: /openwiki/architecture/api.md
tags: [architecture, backend, api, routing]
---

# Backend API Layer

The API layer is responsible for defining clean endpoints, implementing route-level middlewares (like CORS and rate limits), validating user requests, and establishing the security context (authentication/authorization).

---

## API Versioning & Routing Base

VisionTale hosts two separate API layers to maintain modern practices while preserving backward compatibility:

1. **Modern RESTful API v1** (Recommended): 
   - **Base URL Prefix**: `/api/v1/`
   - **Implementation**: Located under the [server/api/v1/](file:///home/visiontale/dev/VisionTale-fork/server/api/v1) directory.
   - **Tags**: Strictly organized, resource-driven endpoints that utilize modern JWT tokens and database-backed authentication.

2. **Legacy Controller API** (Deprecated):
   - **Base URL Prefix**: `/vision-tale-api/` (or directly mounted route paths like `/project/`, `/chapter/`).
   - **Implementation**: Bound directly from controllers in `/server/controllers/` inside [app.py](file:///home/visiontale/dev/VisionTale-fork/server/app.py).
   - **Purpose**: Maintained for legacy frontend support.

---

## Authentication & Route Security

Authentication relies on **JWT (JSON Web Tokens)**. Secure endpoints leverage FastAPI's dependency injection system to enforce resource boundaries.

Core auth dependencies are defined in [server/api/v1/auth.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/auth.py):
- `get_current_user`: Parses the HTTP Bearer header to verify the JWT and extract the user's ID/role.
- `require_auth`: Gates routes to logged-in users only.
- `require_admin`: Confirms that the caller's role is `admin` (e.g. for configuration edits or system metrics).

---

## API v1 Endpoint Catalog

The V1 API is modularized into several dedicated routing domains, defined in [server/api/v1/__init__.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/__init__.py):

| Endpoint Subpath | Domain File | Key Features & Endpoints |
| :--- | :--- | :--- |
| `/api/v1/auth` | [auth.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/auth.py) | Registration (`/register`), login (`/login`), profile retrieve/update (`/me`), verification. |
| `/api/v1/projects` | [projects.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/projects.py) | Create/read/update/delete projects, list videos, trigger and monitor full project video renders. |
| `/api/v1/chapters` | [chapters.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/chapters.py) | Content retrieval, storyboard updates, text extraction, visual script segmentation. |
| `/api/v1/media` | [media.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/media.py) | Individual media generation: AI images, voiceover audio, retrieval of scene card media assets. |
| `/api/v1/entities` | [entities.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/entities.py) | Manages actors/objects in `kg.json`, updates avatar details, locks specific entities from AI changes. |
| `/api/v1/videos` | [videos.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/videos.py) | Renders video frames from static templates, checks processing queues, exports files. |
| `/api/v1/seradiel` | [seradiel.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/seradiel.py) | Agent interactions: custom chats, story continuation suggestions, workflow drafts. |
| `/api/v1/admin` | [admin.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/admin.py) | Fetch/update system config parameters, manage art/prompt styling libraries. |
| `/api/v1/tasks` | [tasks.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/tasks.py) | Task status polling and cancellation of running background generation tasks. |
| `/api/v1/templates` | [templates.py](file:///home/visiontale/dev/VisionTale-fork/server/api/v1/templates.py) | Retrieves character templates, scene descriptions, and art styles. |

---

## Response Formatting

All endpoints use a unified, standard JSON response structure for consistency:

```json
{
  "status": "success",
  "msg": "Action completed successfully",
  "data": {
    "key": "value"
  }
}
```

In the event of an error, the backend raises a `FriendlyException` or uses `make_response(status="error", msg="...")` to supply clear, localized error details to the frontend.
