---
type: Quickstart
title: Quickstart
description: Entry point for new users to understand the OpenWiki documentation structure and navigate to major sections.
resource: /openwiki
tags: [quickstart, overview, navigation]
timestamp: 2026-07-23T14:38:00Z
---
# VisionTale OpenWiki Documentation

Welcome to the VisionTale OpenWiki documentation. This guide provides an overview of the system architecture, key components, and how to navigate the documentation.

## Navigation

- [Backend Architecture Overview](/openwiki/architecture/overview.md)
  - [Controllers Layer](/openwiki/architecture/controllers.md)
  - [Services Layer](/openwiki/architecture/services.md)
  - [API Routing Layer](/openwiki/architecture/api.md)
- [Authentication](#authentication)
- [WebRTC](#webrtc)
- [Configuration](#configuration)
- [UI Components](#ui-components)
- [Media Services](#media-services)
- [Workflow Services](#workflow-services)
- [Connectors](#connectors)
- [Documentation Backlog](#documentation-backlog)

---

## Getting Started

1. **Explore the Backend**:
   - Begin with the [Backend Architecture Overview](/openwiki/architecture/overview.md) to understand the layered layout (Client → API → Controller → Service → Model → DB).
   - Check [Controllers](/openwiki/architecture/controllers.md) to see how HTTP requests are mapped and validated.
   - Read [Services](/openwiki/architecture/services.md) to review core business logic, singletons, and AI utilities.
   - Review [API Routing](/openwiki/architecture/api.md) to understand route prefixes and JWT authentication guards.
2. Review the [Authentication] section to understand how user authentication is handled.
3. Explore the [WebRTC] section for real-time communication features.
4. Check the [Configuration] section for system configuration details.
5. Review the [UI Components] section to understand the Storyboard Process interface.
6. Learn about [Media Services] for image handling and processing.
7. Understand [Workflow Services] for workflow orchestration.
8. Review [Connectors] to see available data sources.

---

## Documentation Backlog

The following documentation improvements are scheduled:
- [ ] Add flowcharts mapping the full rendering pipeline (FFmpeg commands, image generation sequences).
- [ ] Document database schema models (User, Projects, Sessions, etc.) and active migrations.
- [ ] Create detailed walkthroughs for local deployment, env parameters, and Docker setups.
- [ ] Document frontend/client structure (components, layouts, state management).

---

## Support and Updates

For questions or assistance, refer to the [Connectors] section for information on data sources and ingestion processes.