# Milestone 2 — Backend and Database Foundation

- **Status:** Not Started (Awaiting Explicit User Approval)
- **Objective:** Implement the Node.js + Express 5 + MongoDB/Mongoose backend matching the Website Data Fields schemas and public API endpoints.
- **Scope:** Mongoose schemas/models, public read controllers & routes (`/api/public/*`), visitor submission endpoints (`/api/submissions/enquiries`, `/api/submissions/questions`), input validation, error handling, database indexes, and seed script.
- **Dependencies:** Milestone 1 completed and approved; explicit authorisation to begin Milestone 2.

## Task Checklist

- [ ] Define Mongoose models for all One, Many, and Sent-by-visitors entities
- [ ] Implement public read API endpoints & dynamic medal aggregation
- [ ] Implement validated visitor enquiry & FAQ question submission endpoints
- [ ] Configure database indexes and seed script
- [ ] Add backend API integration tests

## Deliverables & Acceptance Criteria

- Express API serving live MongoDB records to `client/` when `VITE_ENABLE_PUBLIC_API=true`.

## Testing Requirements

- Supertest / API endpoint integration tests and schema validation tests.

## Known Issues

- Not started; gated on user approval after Milestone 1.
