# Plan for Backend Documentation

## Intended Wiki Pages
1. /openwiki/architecture/overview.md - Overview of backend architecture.
2. /openwiki/architecture/controllers.md - Description of controllers and their responsibilities.
3. /openwiki/architecture/services.md - Description of services layer and key service files.
4. /openwiki/architecture/api.md - Description of API layer, endpoints, and routing.
5. /openwiki/quickstart.md - Update quickstart.md to include Backend Architecture link and Backlog section.

## Source Evidence
- Controllers: /controllers/*.py files (list of files).
- Services: /services/*.py files.
- API: /api/v1/ directory.
- Configuration: /config/ directory (if relevant).
- Data models: /data/ or /schemas/ (if any).

## Relationships (source -> meaning -> target)
- Controllers -> orchestrate -> Services (controllers call service methods)
- Services -> encapsulate -> Business logic (services implement logic)
- Services -> use -> Data Models (services manipulate data models)
- API -> expose -> Controllers (API routes map to controller methods)
- Data Models -> represent -> Database state (models map to DB tables)
- Backend -> comprises -> Controllers, Services, API (backend is the sum of these layers)

## Remaining Questions
- Need to verify exact API route definitions in /api/v1/.
- Need to determine if there is a separate data model layer or if models are defined inline.
- Need to confirm naming conventions for controllers/services to ensure consistent linking.