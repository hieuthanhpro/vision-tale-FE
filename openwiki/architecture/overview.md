---
type: Architecture Overview
title: Backend Architecture Overview
description: High-level overview of the backend architecture, showing the relationship between controllers, services, API layer, and data flow.
resource: /openwiki/architecture/overview.md
tags: [architecture, backend, overview]
---
# Backend Architecture Overview

The backend is organized into three main layers:

1. **Controllers** - Handle HTTP requests, validate input, and orchestrate service calls. Defined in `/controllers/*.py`.
2. **Services** - Encapsulate business logic and interact with data models. Defined in `/services/*.py`.
3. **API** - Routes and endpoints exposed via `/api/v1/`, mapping to controller methods.

Data flow: Client → API routes → Controllers → Services → Data Models → Database.

## Key Concepts

- **Controllers** are thin adapters that delegate to services; see `/controllers/*.py` for implementation details.
- **Services** contain the core business logic and are reusable across different controllers; see `/services/*.py`.
- **API** layer defines endpoints and request/response schemas; routes are defined in `/api/v1/`.

## Data Flow

```
Client → API (routes) → Controller → Service → Data Model → DB
```

Each layer has a single responsibility and communicates via well-defined interfaces.

## Related Pages

- [Controllers](/openwiki/architecture/controllers.md)
- [Services](/openwiki/architecture/services.md)
- [API](/openwiki/architecture/api.md)
- [Quickstart](/openwiki/quickstart.md)